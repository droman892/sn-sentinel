import { gs } from '@servicenow/glide'
import { RESTMessageV2 } from '@servicenow/glide/sn_ws'
import { buildChatRequest, parseChatResponse } from './llm.ts'

/** Rewrites the summary with an OpenAI-compatible endpoint when configured. Returns the input text otherwise. */
export function maybeRewriteSummary(ruleBasedSummary: string): string {
    const endpoint = gs.getProperty('x_2362746_sentinel.ai.endpoint', '')
    if (!endpoint) return ruleBasedSummary
    try {
        const rm = new RESTMessageV2()
        rm.setEndpoint(endpoint)
        rm.setHttpMethod('post')
        rm.setRequestHeader('Content-Type', 'application/json')
        const key = gs.getProperty('x_2362746_sentinel.ai.api_key', '')
        if (key) rm.setRequestHeader('Authorization', 'Bearer ' + key)
        rm.setHttpTimeout(8000)
        rm.setRequestBody(JSON.stringify(buildChatRequest(gs.getProperty('x_2362746_sentinel.ai.model', ''), ruleBasedSummary)))
        const res = rm.execute()
        if (res.getStatusCode() !== 200) return ruleBasedSummary
        return parseChatResponse(res.getBody()) || ruleBasedSummary
    } catch (e) {
        gs.warn('SN Sentinel AI summary failed; keeping the rule-based summary: ' + e)
        return ruleBasedSummary
    }
}
