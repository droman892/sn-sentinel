<#
.SYNOPSIS
  Runs the SN Sentinel simulator with a Windows credential dialog (no secret typing in the console).

.EXAMPLE
  .\scripts\run-sim.ps1                     # demo scenario, Basic auth (sentinel.integration)
  .\scripts\run-sim.ps1 health              # device outage scenario
  .\scripts\run-sim.ps1 -OAuth              # OAuth 2.0 client credentials: user name = client ID, password = client secret
  .\scripts\run-sim.ps1 -TestLogin          # only checks that the login works
  .\scripts\run-sim.ps1 -TestLogin -OAuth   # only checks the OAuth token + API call
#>
param(
    [string]$Scenario = 'demo',
    [string]$Instance = 'https://dev530340.service-now.com',
    [string]$User = 'sentinel.integration',
    [switch]$OAuth,
    [switch]$TestLogin
)

if ($OAuth) {
    $cred = Get-Credential -Message 'SN Sentinel OAuth client: user name = Client ID, password = Client Secret (System OAuth > Application Registry > SN Sentinel Integration)'
} else {
    $cred = Get-Credential -UserName $User -Message "ServiceNow password for $User"
}
if (-not $cred) { Write-Host 'Cancelled.' -ForegroundColor Yellow; exit 1 }

function Get-AuthHeader {
    if ($OAuth) {
        $body = @{ grant_type = 'client_credentials'; client_id = $cred.UserName; client_secret = $cred.GetNetworkCredential().Password }
        try {
            $tok = Invoke-RestMethod -Method Post -Uri "$Instance/oauth_token.do" -Body $body -ContentType 'application/x-www-form-urlencoded'
        } catch {
            Write-Host "OAuth token request FAILED (HTTP $([int]$_.Exception.Response.StatusCode)). Check the client ID and secret, and docs/OAUTH.md." -ForegroundColor Red
            exit 1
        }
        Write-Host "OAuth token OK (expires in $($tok.expires_in) s)." -ForegroundColor Green
        return 'Bearer ' + $tok.access_token
    }
    $pair = "{0}:{1}" -f $cred.UserName, $cred.GetNetworkCredential().Password
    return 'Basic ' + [Convert]::ToBase64String([Text.Encoding]::UTF8.GetBytes($pair))
}

if ($TestLogin) {
    # An empty heartbeat batch: 400 = login OK (body rejected), 401 = login failed.
    $auth = Get-AuthHeader
    try {
        Invoke-RestMethod -Method Post -Uri "$Instance/api/x_2362746_sentinel/v1/sentinel/heartbeats" `
            -Headers @{ Authorization = $auth; Accept = 'application/json' } -ContentType 'application/json' -Body '[]' | Out-Null
        Write-Host 'Login OK.' -ForegroundColor Green
    } catch {
        $code = [int]$_.Exception.Response.StatusCode
        if ($code -eq 400) { Write-Host 'Login OK (API answered 400 for the empty test batch, as expected).' -ForegroundColor Green }
        elseif ($code -eq 401) { Write-Host 'Login FAILED (401). The credentials are wrong, or Basic auth is blocked for this user.' -ForegroundColor Red }
        elseif ($code -eq 403) { Write-Host 'Login OK, but the user does not have the x_2362746_sentinel.integration role (403).' -ForegroundColor Yellow }
        else { Write-Host "Unexpected HTTP $code" -ForegroundColor Red }
    }
    exit 0
}

$env:SN_INSTANCE = $Instance
if ($OAuth) {
    $env:SN_CLIENT_ID = $cred.UserName
    $env:SN_CLIENT_SECRET = $cred.GetNetworkCredential().Password
} else {
    $env:SN_USER = $cred.UserName
    $env:SN_PASSWORD = $cred.GetNetworkCredential().Password
}
try {
    node "$PSScriptRoot\simulator.mjs" $Scenario
} finally {
    Remove-Item Env:SN_PASSWORD, Env:SN_CLIENT_SECRET, Env:SN_CLIENT_ID -ErrorAction SilentlyContinue
}
