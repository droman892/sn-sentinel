/**
 * OPTIONAL AI rewrite of the incident summary. OFF by default (this project uses no paid AI).
 *
 * The rule-based summary (correlation/rules.ts buildSummary) is always created first. If the property
 * x_2362746_sentinel.ai.endpoint is set, the summary facts are sent to an OpenAI-compatible
 * /chat/completions endpoint and the answer replaces the text. Any error keeps the rule-based text.
 *
 * Trade-offs are in the README ("AI: what could be added, and the trade-offs").
 * Pure parts (prompt building, response parsing) are unit tested.
 */

export const SYSTEM_PROMPT =
    'You are a physical security operations analyst. Rewrite the incident facts as 3 short sentences: ' +
    'what happened, why it matters, and the next step for the operator. Do not add facts. Use plain English.'

export interface ChatRequest { model: string; messages: { role: string; content: string }[]; temperature: number; max_tokens: number }

export function buildChatRequest(model: string, facts: string): ChatRequest {
    return {
        model: model || 'default',
        messages: [{ role: 'system', content: SYSTEM_PROMPT }, { role: 'user', content: facts }],
        temperature: 0.2,
        max_tokens: 220,
    }
}

/** Returns the model text, or '' when the response is not usable (caller keeps the rule-based summary). */
export function parseChatResponse(body: string): string {
    try {
        const j = JSON.parse(body)
        const text = j && j.choices && j.choices[0] && j.choices[0].message ? String(j.choices[0].message.content || '') : ''
        const clean = text.trim()
        return clean.length >= 20 && clean.length <= 2000 ? clean : ''
    } catch (e) {
        return ''
    }
}
