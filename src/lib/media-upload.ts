export const mediaTypes = ['image/*', 'video/*', 'audio/*', 'application/pdf', 'text/plain', 'text/csv', 'application/zip']

export function mediaTitle(name: string) {
  return name.replace(/\.[^.]+$/, '').replace(/[_-]+/g, ' ').trim() || name
}

export function uploadError(status: number, body?: { errors?: {message?:string}[] }) {
  if (status === 413) return '文件超过服务器大小限制，请压缩后重试'
  if (status === 401) return '登录已过期，请重新登录'
  if (status === 403) return '当前账号没有上传权限'
  if (status >= 500) return '服务器保存失败，请检查媒体目录写入权限和剩余空间'
  return body?.errors?.[0]?.message || '无法上传，请检查文件类型和内容'
}
