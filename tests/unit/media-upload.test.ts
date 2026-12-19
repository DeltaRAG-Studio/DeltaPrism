import { expect, test } from 'vitest'
import { mediaTitle, uploadError } from '../../src/lib/media-upload'

test('media titles preserve descriptive names and never strip a hidden filename entirely', () => {
  expect(mediaTitle('夏天_海边-01.final.png')).toBe('夏天 海边 01.final')
  expect(mediaTitle('.photo')).toBe('.photo')
  expect(mediaTitle('report')).toBe('report')
})

test('upload errors handle proxy responses and Payload validation', () => {
  expect(uploadError(413)).toContain('大小限制')
  expect(uploadError(403)).toContain('权限')
  expect(uploadError(400, { errors: [{ message: '文件格式不支持' }] })).toBe('文件格式不支持')
  expect(uploadError(400, {
    errors: [{
      message: 'The following field is invalid: file',
      data: { errors: [{ message: 'File type text/markdown (from extension md) is not allowed.' }] },
    }],
  })).toContain('File type text/markdown')
})

test('storage failures caused by an unwritable media directory are explained', () => {
  const storage = uploadError(400, {
    errors: [{ message: 'There was a problem while uploading the file.' }],
  })
  expect(storage).toContain('写入权限')
  expect(storage).toContain('剩余空间')
  expect(uploadError(500)).toContain('写入权限')
})
