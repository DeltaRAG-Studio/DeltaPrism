'use client'

import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { Download, X } from 'lucide-react'
import type { VaultAsset } from '@/lib/content/posts'
import {
  fileTypeLabel,
  fileNameFromUrl,
  formatFileSize,
  previewKind,
  type PreviewKind,
} from '@/lib/content/vault-files'
import { useSite } from '../theme-provider'
import './vault-file.css'

const MAX_PREVIEW_BYTES = 256 * 1024
const MAX_PREVIEW_CHARS = 120000

type TextState =
  | { status: 'loading' }
  | { status: 'ready'; text: string }
  | { status: 'fallback'; reason: 'too-large' | 'binary' | 'failed' }

function fallbackText(reason: 'too-large' | 'binary' | 'failed' | 'unsupported', zh: boolean) {
  if (zh) {
    if (reason === 'too-large') return '文件较大，暂不支持在线预览，请下载后查看。'
    if (reason === 'binary') return '文件内容无法解析为文本，请下载后查看。'
    if (reason === 'failed') return '无法加载文件内容，请下载后查看。'
    return '该文件类型暂不支持在线预览，请下载后查看。'
  }
  if (reason === 'too-large') return 'This file is too large to preview here. Download it to view it.'
  if (reason === 'binary') return 'The file content could not be read as text. Download it to view it.'
  if (reason === 'failed') return 'The preview could not be loaded. Download the file to view it.'
  return "This file type can't be previewed here. Download it to view it."
}

function PreviewDialog({ asset, name, kind, onClose }: {
  asset: VaultAsset
  name: string
  kind: PreviewKind
  onClose: () => void
}) {
  const { locale } = useSite()
  const zh = locale.startsWith('zh')
  const dialog = useRef<HTMLDialogElement>(null)
  const [textState, setTextState] = useState<TextState>({ status: 'loading' })
  const type = fileTypeLabel(asset.mime, asset.filename || name)
  const meta = [type, formatFileSize(asset.size)].filter(Boolean).join(' · ')

  useEffect(() => {
    const el = dialog.current
    if (!el) return
    if (!el.open) el.showModal()
    return () => { if (el.open) el.close() }
  }, [])

  useEffect(() => {
    if (kind !== 'text') return
    let active = true
    const controller = new AbortController()
    if (asset.size && asset.size > MAX_PREVIEW_BYTES) {
      setTextState({ status: 'fallback', reason: 'too-large' })
      return
    }
    fetch(asset.url, { signal: controller.signal })
      .then(async response => {
        if (!response.ok) throw new Error('HTTP ' + response.status)
        const length = Number(response.headers.get('content-length'))
        if (Number.isFinite(length) && length > MAX_PREVIEW_BYTES) {
          await response.body?.cancel().catch(() => {})
          if (active) setTextState({ status: 'fallback', reason: 'too-large' })
          return
        }
        const buffer = await response.arrayBuffer()
        if (buffer.byteLength > MAX_PREVIEW_BYTES) {
          if (active) setTextState({ status: 'fallback', reason: 'too-large' })
          return
        }
        const bytes = new Uint8Array(buffer)
        if (bytes.subarray(0, 8192).includes(0)) {
          if (active) setTextState({ status: 'fallback', reason: 'binary' })
          return
        }
        const text = new TextDecoder('utf-8').decode(bytes)
        if (active) setTextState({ status: 'ready', text })
      })
      .catch(error => {
        if (active && (error as Error).name !== 'AbortError') {
          setTextState({ status: 'fallback', reason: 'failed' })
        }
      })
    return () => { active = false; controller.abort() }
  }, [asset.url, asset.size, kind])

  const body = kind === 'pdf' ? <>
      <iframe className="vault-preview-frame" title={name} src={asset.url} />
      <p className="vault-preview-note">
        {zh ? '如果预览无法显示，请下载文件后查看。' : 'If the preview does not appear, download the file to view it.'}
      </p>
    </>
    : kind === 'image' ? <img className="vault-preview-image" src={asset.url} alt={name} />
    : kind === 'audio' ? <audio className="vault-preview-audio" controls src={asset.url} />
    : kind === 'video' ? <video className="vault-preview-video" controls src={asset.url} />
    : kind === 'text' ? (
      textState.status === 'loading'
        ? <p className="vault-preview-hint">{zh ? '正在加载预览…' : 'Loading preview…'}</p>
        : textState.status === 'ready'
          ? <pre className="vault-preview-text">{textState.text.slice(0, MAX_PREVIEW_CHARS)}</pre>
          : <p className="vault-preview-hint" role="status">{fallbackText(textState.reason, zh)}</p>
    )
    : <p className="vault-preview-hint" role="status">{fallbackText('unsupported', zh)}</p>

  return <dialog
    ref={dialog}
    className="vault-preview-dialog"
    aria-label={(zh ? '预览 ' : 'Preview ') + name}
    onCancel={event => { event.preventDefault(); onClose() }}
    onClick={event => { if (event.target === event.currentTarget) onClose() }}
  >
    <div className="vault-preview-panel">
      <header className="vault-preview-head">
        <span className="vault-file-badge" aria-hidden="true">{type}</span>
        <div className="vault-preview-title">
          <strong>{name}</strong>
          {!!meta && <span>{meta}</span>}
        </div>
        <button type="button" className="vault-preview-close" aria-label={zh ? '关闭预览' : 'Close preview'} onClick={onClose}>
          <X size={18} aria-hidden="true" />
        </button>
      </header>
      <div className="vault-preview-body">{body}</div>
      <footer className="vault-preview-foot">
        <a className="vault-preview-download" href={asset.url} download={name}>
          <Download size={16} aria-hidden="true" />
          {zh ? '下载文件' : 'Download'}
        </a>
      </footer>
    </div>
  </dialog>
}

export function FileCard({ asset, label }: { asset: VaultAsset; label?: string }) {
  const { locale } = useSite()
  const zh = locale.startsWith('zh')
  const [open, setOpen] = useState(false)
  const name = asset.filename || label || asset.alt || fileNameFromUrl(asset.url) || 'file'
  const kind = previewKind(asset.mime, asset.filename || name)
  const type = fileTypeLabel(asset.mime, asset.filename || name)
  const meta = [type, formatFileSize(asset.size)].filter(Boolean).join(' · ')
  return <span className="vault-file" data-kind={kind}>
    <button
      type="button"
      className="vault-file-open"
      aria-label={(zh ? '预览 ' : 'Preview ') + name}
      onClick={() => setOpen(true)}
    >
      <span className="vault-file-badge" aria-hidden="true">{type}</span>
      <span className="vault-file-text">
        <span className="vault-file-name">{name}</span>
        <span className="vault-file-meta">
          {label && label !== name ? label + ' · ' : ''}{meta}
        </span>
      </span>
      <span className="vault-file-cta">{zh ? '预览' : 'Preview'}</span>
    </button>
    <a
      className="vault-file-download"
      href={asset.url}
      download={name}
      aria-label={(zh ? '下载 ' : 'Download ') + name}
      title={zh ? '下载' : 'Download'}
    >
      <Download size={16} aria-hidden="true" />
    </a>
    {open && createPortal(
      <PreviewDialog asset={asset} name={name} kind={kind} onClose={() => setOpen(false)} />,
      document.body,
    )}
  </span>
}
