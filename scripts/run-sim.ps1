<#
.SYNOPSIS
  Runs the SN Sentinel simulator with a Windows credential dialog (no password typing in the console).

.EXAMPLE
  .\scripts\run-sim.ps1              # demo scenario
  .\scripts\run-sim.ps1 health       # device outage scenario
  .\scripts\run-sim.ps1 -TestLogin   # only checks that the login works
#>
param(
    [string]$Scenario = 'demo',
    [string]$Instance = 'https://dev530340.service-now.com',
    [string]$User = 'sentinel.integration',
    [switch]$TestLogin
)

$cred = Get-Credential -UserName $User -Message "ServiceNow password for $User"
if (-not $cred) { Write-Host 'Cancelled.' -ForegroundColor Yellow; exit 1 }

if ($TestLogin) {
    # An empty heartbeat batch: 400 = login OK (body rejected), 401 = login failed.
    $pair = "{0}:{1}" -f $cred.UserName, $cred.GetNetworkCredential().Password
    $auth = 'Basic ' + [Convert]::ToBase64String([Text.Encoding]::UTF8.GetBytes($pair))
    try {
        Invoke-RestMethod -Method Post -Uri "$Instance/api/x_2362746_sentinel/v1/sentinel/heartbeats" `
            -Headers @{ Authorization = $auth; Accept = 'application/json' } -ContentType 'application/json' -Body '[]' | Out-Null
        Write-Host 'Login OK.' -ForegroundColor Green
    } catch {
        $code = [int]$_.Exception.Response.StatusCode
        if ($code -eq 400) { Write-Host 'Login OK (API answered 400 for the empty test batch, as expected).' -ForegroundColor Green }
        elseif ($code -eq 401) { Write-Host 'Login FAILED (401). The user name or password is wrong, or Basic auth is blocked for this user.' -ForegroundColor Red }
        elseif ($code -eq 403) { Write-Host 'Login OK, but the user does not have the x_2362746_sentinel.integration role (403).' -ForegroundColor Yellow }
        else { Write-Host "Unexpected HTTP $code" -ForegroundColor Red }
    }
    exit 0
}

$env:SN_INSTANCE = $Instance
$env:SN_USER = $cred.UserName
$env:SN_PASSWORD = $cred.GetNetworkCredential().Password
try {
    node "$PSScriptRoot\simulator.mjs" $Scenario
} finally {
    Remove-Item Env:SN_PASSWORD -ErrorAction SilentlyContinue
}
