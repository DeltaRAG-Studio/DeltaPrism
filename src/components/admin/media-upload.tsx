'use client'

import { TextField, useLocale } from '@payloadcms/ui'
import { UploadCloud } from 'lucide-react'
import { useRouter } from 'next/navigation'
import { useRef, useState, type ComponentProps } from 'react'
import { mediaTypes, uploadError } from '@/lib/media-upload'
import './media-upload.css'

export function MediaAlt(props: ComponentProps<typeof TextField>) {
  return <TextField {...props} field={{ ...props.field, required: false }} />
}

type Row = { file: File; state: '等待' | '上传中' | '完成' | '失败'; error?: string; id?: number }

export function MediaUpload() {
  const { code } = useLocale()
  const router = useRouter()
  const input = useRef<HTMLInputElement>(null)
  const [rows, setRows] = useState<Row[]>([])
  const [drag, setDrag] = useState(false)
  const [busy, setBusy] = useState(false)

  async function run(batch: Row[]) {
    if (busy || !batch.length) return
    setBusy(true)
    const next = [...batch]
    setRows([...next])
    let changed = false
    // Serialize writes so same-name files use Payload's collision handling.
    for (const [i, row] of batch.entries()) {
      if (row.state !== '等待') continue
      const file = row.file
      next[i] = { file, state: '上传中' }
      setRows([...next])
      try {
        if (!file.size) throw Error('空文件或文件夹，请选择有内容的文件')
        const body = new FormData()
        body.set('file', file)
        body.set('_payload', '{}')
        const res = await fetch('/api/media?locale=' + encodeURIComponent(code), { method: 'POST', body })
        const result = await res.json().catch(() => null)
        if (!res.ok || !result?.doc?.id) throw Error(uploadError(res.status, result))
        next[i] = { file, state: '完成', id: result.doc.id }
        changed = true
      } catch (e) {
        next[i] = { file, state: '失败', error: e instanceof TypeError ? '网络异常，请检查连接' : (e as Error).message }
      }
      setRows([...next])
    }
    setBusy(false)
    if (changed) router.refresh()
  }

  function add(files: FileList | null) {
    if (!files?.length) return
    void run([...rows.filter(r => r.state === '失败'), ...Array.from(files, file => ({ file, state: '等待' as const }))])
  }

  return <section className="dp-media" aria-label="媒体上传">
    <input hidden ref={input} type="file" multiple accept={mediaTypes.join(',')}
      onChange={event => { add(event.target.files); event.target.value = '' }}/>
    <button type="button" className="dp-drop" data-drag={drag} aria-disabled={busy}
      onClick={() => { if (!busy) input.current?.click() }}
      onDragOver={e => { e.preventDefault(); e.dataTransfer.dropEffect = busy ? 'none' : 'copy'; setDrag(!busy) }}
      onDragLeave={() => setDrag(false)}
      onDrop={e => { e.preventDefault(); e.stopPropagation(); setDrag(false); add(e.dataTransfer.files) }}>
      <UploadCloud size={24}/>
      <strong>{busy ? '正在上传…' : '拖入文件，或点击选择多个文件'}</strong>
      <small>图片、音视频、PDF、TXT、CSV、ZIP · 上传后公开可访问</small>
    </button>
    {!!rows.length && <>
      <div className="dp-queue">
        <span role="status">已完成 {rows.filter(r => r.id).length} / {rows.length}</span>
        {!busy && <button type="button" onClick={() => setRows([])}>清空列表</button>}
      </div>
      <ul>{rows.map((row, i) => <li key={i}>
        <span>{row.file.name}</span>
        {row.id ? <a href={'/admin/collections/media/' + row.id + '?locale=' + code}>编辑</a> : row.error || row.state}
        {row.state === '失败' && !busy && <button type="button"
          onClick={() => run(rows.map(r => r === row ? { file: r.file, state: '等待' } : r))}>重试</button>}
      </li>)}</ul>
    </>}
  </section>
}
