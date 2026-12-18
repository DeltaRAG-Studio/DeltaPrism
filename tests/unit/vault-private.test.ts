import { afterEach,expect,test,vi } from 'vitest'
import { download,seal,unseal } from '../../src/lib/vault/git'
import { gitArchive } from '../../src/lib/vault/archive'
import { compare } from '../../src/lib/vault/sync'
afterEach(()=>{vi.unstubAllEnvs();vi.unstubAllGlobals()})

test('saved credentials are scoped to owner and repository',()=>{
  vi.stubEnv('PAYLOAD_SECRET','test-only-secret-for-local-unit-tests-123')
  const box=seal('sample-key',1,'repo')
  expect(box).not.toContain('sample-key')
  expect(unseal(box,1,'repo')).toBe('sample-key')
  expect(()=>unseal(box,2,'repo')).toThrow()
  expect(()=>unseal(box,1,'other')).toThrow()
})

test('private GitHub archive authorizes the API but never the redirected download',async()=>{
  const mock=vi.fn().mockResolvedValueOnce(Response.redirect('https://codeload.github.com/org/name/zip/x',302))
    .mockResolvedValueOnce(new Response('archive'))
  vi.stubGlobal('fetch',mock)
  await download(gitArchive('https://github.com/org/name.git','main'),'example')
  expect(mock.mock.calls[0][0]).toBe('https://api.github.com/repos/org/name/zipball/main')
  expect(mock.mock.calls[0][1].headers.Authorization).toBe('Bearer example')
  expect(mock.mock.calls[1][1].headers).toBeUndefined()
})

test('reject other redirect hosts and authenticate GitLab directly',async()=>{
  const mock=vi.fn().mockResolvedValueOnce(Response.redirect('https://example.test/other',302))
    .mockResolvedValueOnce(new Response('archive'))
  vi.stubGlobal('fetch',mock)
  await expect(download(gitArchive('https://github.com/org/name',''),'example')).rejects.toThrow()
  await download(gitArchive('https://gitlab.com/org/name',''),'sample')
  expect(mock).toHaveBeenCalledTimes(2)
  expect(mock.mock.calls[1][1].headers).toEqual({'PRIVATE-TOKEN':'sample'})
})

test('manual decisions survive only the exact resolved pair',()=>{
  expect(compare('merged|incoming','merged','incoming')).toBe('same')
  expect(compare('merged|incoming','merged','incoming2')).toBe('conflict')
  expect(compare('merged|incoming','edited','incoming')).toBe('conflict')
})
