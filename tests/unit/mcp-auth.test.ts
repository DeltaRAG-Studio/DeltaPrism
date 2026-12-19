import { expect, test } from 'vitest'
import { extractApiKey } from '../../src/lib/mcp/auth'

test('MCP API keys are read from Bearer, X-API-Key and Payload headers', () => {
  const request = (headers?: Record<string, string>) => new Request('http://localhost/api/mcp', { headers })
  expect(extractApiKey(request({ Authorization: 'Bearer abc123' }))).toBe('abc123')
  expect(extractApiKey(request({ 'X-API-Key': '  xyz  ' }))).toBe('xyz')
  expect(extractApiKey(request({ Authorization: 'users API-Key key-1' }))).toBe('key-1')
  expect(extractApiKey(request())).toBe('')
  expect(extractApiKey(request({ Authorization: 'Basic dXNlcjpwYXNz' }))).toBe('')
})
