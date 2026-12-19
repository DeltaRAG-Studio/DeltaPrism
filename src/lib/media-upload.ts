export function mediaTitle(name: string) {
  return name.replace(/\.[^.]+$/, '').replace(/[_-]+/g, ' ').trim() || name
}

type UploadErrorBody = {
  message?: string
  errors?: {
    message?: string
    data?: { errors?: { message?: string }[] }
  }[]
}

const STORAGE_ERROR = '服务器无法保存文件，请检查媒体目录写入权限和剩余空间'

export function uploadError(status: number, body?: UploadErrorBody) {
  if (status === 413) return '文件超过服务器大小限制，请压缩后重试'
  if (status === 401) return '登录已过期，请重新登录'
  if (status === 403) return '当前账号没有上传权限'
  if (status >= 500) return '服务器保存失败，请检查媒体目录写入权限和剩余空间'
  const message = body?.errors?.[0]?.data?.errors?.[0]?.message
    || body?.errors?.[0]?.message
    || body?.message
    || ''
  if (/problem while (uploading|retrieving)/i.test(message)) return STORAGE_ERROR
  if (/not allowed|invalid mime type|restricted/i.test(message)) return `不支持该文件类型（${message}）`
  return message || '无法上传，请检查文件类型和内容'
}
