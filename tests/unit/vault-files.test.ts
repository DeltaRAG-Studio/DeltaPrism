import { expect,test } from 'vitest'
import {
  assetKey,fileNameFromUrl,fileTypeLabel,findAsset,formatFileSize,isNonMediaFile,previewKind,
} from '../../src/lib/content/vault-files'

test('preview kinds cover pdf, text, media and unsupported binaries',()=>{
  expect(previewKind('application/pdf','Report.PDF')).toBe('pdf')
  expect(previewKind(undefined,'guide.pdf')).toBe('pdf')
  expect(previewKind('text/plain','notes.txt')).toBe('text')
  expect(previewKind('text/markdown','readme')).toBe('text')
  expect(previewKind(undefined,'data.csv')).toBe('text')
  expect(previewKind('application/json','config')).toBe('text')
  expect(previewKind(undefined,'archive.zip')).toBe('unsupported')
  expect(previewKind('application/octet-stream','blob.bin')).toBe('unsupported')
  expect(previewKind('image/png','photo')).toBe('image')
  expect(previewKind(undefined,'photo.webp')).toBe('image')
  expect(previewKind(undefined,'clip.mp4')).toBe('video')
  expect(previewKind('audio/mpeg',undefined)).toBe('audio')
})

test('only non-media files become file cards',()=>{
  expect(isNonMediaFile('application/pdf','report.pdf')).toBe(true)
  expect(isNonMediaFile('text/plain','notes.txt')).toBe(true)
  expect(isNonMediaFile('application/zip','bundle.zip')).toBe(true)
  expect(isNonMediaFile('image/png','photo.png')).toBe(false)
  expect(isNonMediaFile(undefined,'clip.mov')).toBe(false)
  expect(isNonMediaFile('audio/mpeg','voice.mp3')).toBe(false)
})

test('file sizes and type labels are compact',()=>{
  expect(formatFileSize(0)).toBe('0 B')
  expect(formatFileSize(1023)).toBe('1023 B')
  expect(formatFileSize(1024)).toBe('1.0 KB')
  expect(formatFileSize(1536)).toBe('1.5 KB')
  expect(formatFileSize(10240)).toBe('10 KB')
  expect(formatFileSize(1048576)).toBe('1.0 MB')
  expect(formatFileSize(undefined)).toBe('')
  expect(fileTypeLabel('application/pdf','Report.PDF')).toBe('PDF')
  expect(fileTypeLabel('application/json',undefined)).toBe('JSON')
  expect(fileTypeLabel(undefined,undefined)).toBe('FILE')
})

test('assets match by URL regardless of origin or encoding',()=>{
  expect(assetKey('/api/media/file/a%20b.pdf')).toBe('api/media/file/a b.pdf')
  expect(assetKey('https://example.com/api/media/file/a.pdf?v=1')).toBe('api/media/file/a.pdf')
  expect(fileNameFromUrl('/api/media/file/%E6%8A%A5%E5%91%8A.pdf')).toBe('报告.pdf')
  const assets = [{url:'/api/media/file/a%20b.pdf',mime:'application/pdf',filename:'a b.pdf',size:2048}]
  expect(findAsset('https://example.com/api/media/file/a%20b.pdf',assets)).toEqual(assets[0])
  expect(findAsset('/api/media/file/a b.pdf',assets)).toEqual(assets[0])
  expect(findAsset('/api/media/file/report.pdf',undefined)).toEqual({url:'/api/media/file/report.pdf',filename:'report.pdf'})
  expect(findAsset('/api/media/file/photo.png',undefined)).toBeUndefined()
  expect(findAsset('/news/guide',assets)).toBeUndefined()
  expect(findAsset('https://other.example.com/report.pdf',assets)).toBeUndefined()
})
