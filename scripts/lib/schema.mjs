/**
 * A very small JSON Schema subset validator (type, required, properties, items, enum, minimum).
 * No dependencies, so the contract tests and the post-deploy smoke test share it.
 * Returns a list of problems; empty = valid.
 */
export function validate(schema, value, path = '$') {
    const errors = []
    const types = Array.isArray(schema.type) ? schema.type : schema.type ? [schema.type] : []
    if (types.length && !types.some((t) => is(t, value))) {
        errors.push(`${path}: expected ${types.join(' | ')}, got ${kind(value)}`)
        return errors
    }
    if (schema.enum && !schema.enum.includes(value)) errors.push(`${path}: ${JSON.stringify(value)} is not one of ${JSON.stringify(schema.enum)}`)
    if (typeof schema.minimum === 'number' && typeof value === 'number' && value < schema.minimum) errors.push(`${path}: ${value} < ${schema.minimum}`)
    if (schema.pattern && typeof value === 'string' && !new RegExp(schema.pattern).test(value)) errors.push(`${path}: "${value}" does not match ${schema.pattern}`)
    if (value && typeof value === 'object' && !Array.isArray(value)) {
        for (const k of schema.required || []) if (!(k in value) || value[k] === undefined) errors.push(`${path}: missing required "${k}"`)
        for (const [k, sub] of Object.entries(schema.properties || {})) if (k in value && value[k] !== undefined) errors.push(...validate(sub, value[k], `${path}.${k}`))
    }
    if (Array.isArray(value) && schema.items) value.forEach((v, i) => errors.push(...validate(schema.items, v, `${path}[${i}]`)))
    return errors
}

function kind(v) { return v === null ? 'null' : Array.isArray(v) ? 'array' : typeof v }
function is(t, v) {
    if (t === 'integer') return Number.isInteger(v)
    if (t === 'null') return v === null
    return kind(v) === t
}
