import { APIError } from 'payload'
import { admin, isStaffUser, listedOrStaff } from '../lib/access'
import type { CollectionConfig } from 'payload'

const accountIdOf = (value: unknown): number | null => {
  if (typeof value === 'number') return value
  if (typeof value === 'string' && /^\d+$/.test(value)) return Number(value)
  if (value && typeof value === 'object' && 'id' in value) {
    const id = (value as { id?: unknown }).id
    return typeof id === 'number' ? id : null
  }
  return null
}

export const Members: CollectionConfig = {
  slug: 'members',
  labels: { singular: '成员', plural: '成员' },
  admin: {
    group: '组织',
    useAsTitle: 'name',
    defaultColumns: ['name', 'position', 'account', 'listed', 'priority'],
    description: '每位成员都必须绑定一个后台账号，一个账号只能对应一位成员。',
  },
  access: { read: listedOrStaff, create: admin, update: admin, delete: admin },
  hooks: {
    beforeValidate: [async ({ data, req, operation }) => {
      if (operation !== 'create' || !data || data.name) return data
      const accountId = accountIdOf(data.account)
      if (!accountId) return data
      try {
        const user = await req.payload.findByID({ collection: 'users', id: accountId, depth: 0, overrideAccess: true, req })
        if (typeof user.name === 'string' && user.name.trim()) data.name = user.name.trim()
        else if (typeof user.email === 'string') data.name = user.email.split('@')[0]
      } catch {
        // The beforeChange hook reports a missing account with a validation error.
      }
      return data
    }],
    beforeChange: [async ({ data, req, operation, originalDoc }) => {
      if (!data?.account) return data
      const accountId = accountIdOf(data.account)
      if (!accountId) throw new APIError('请选择已存在的后台账号。', 400)
      try {
        await req.payload.findByID({ collection: 'users', id: accountId, depth: 0, overrideAccess: true, req })
      } catch {
        throw new APIError('请选择已存在的后台账号。', 400)
      }
      const duplicate = await req.payload.find({
        collection: 'members',
        depth: 0,
        limit: 1,
        overrideAccess: true,
        req,
        where: originalDoc?.id
          ? { and: [{ account: { equals: accountId } }, { id: { not_equals: originalDoc.id } }] }
          : { account: { equals: accountId } },
      })
      if (duplicate.totalDocs > 0) {
        throw new APIError('该账号已绑定成员资料，一个账号只能对应一位成员。', 400)
      }
      return data
    }],
  },
  fields: [
    { name: 'account', type: 'relationship', relationTo: 'users', required: true, unique: true, index: true,
      label: '关联账号', access: { read: ({ req }) => isStaffUser(req.user) },
      admin: { description: '选择后台已有账号；一个账号只能绑定一位成员。' } },
    { name: 'name', type: 'text', label: '姓名或署名', required: true },
    { name: 'position', type: 'text', label: '职务或研究方向' },
    { name: 'avatar', type: 'upload', relationTo: 'media', filterOptions: { mimeType: { like: 'image/' } }, label: '头像' },
    { name: 'bio', type: 'textarea', label: '个人简介' },
    { name: 'website', type: 'text', label: '个人主页', validate: (value: string | null | undefined) =>
      !value || /^https?:\/\/[^\s]+$/.test(value) || '请输入 HTTP 或 HTTPS 地址' },
    { name: 'listed', type: 'checkbox', label: '在成员页展示', defaultValue: true,
      admin: { description: '所有资料均为公开信息。取消展示后仍可作为文章作者署名。' } },
    { name: 'priority', type: 'number', label: '排序（小数值在前）', defaultValue: 0 },
  ],
}
