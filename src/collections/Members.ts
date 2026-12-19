import type { Access, CollectionConfig } from 'payload'

const manage: Access = ({ req }) => req.user?.role === 'admin' || req.user?.id === 1

export const Members: CollectionConfig = {
  slug: 'members',
  labels: { singular: '成员', plural: '成员' },
  admin: { group: '组织', useAsTitle: 'name', defaultColumns: ['name','position','listed','priority'] },
  access: { read: () => true, create: manage, update: manage, delete: manage },
  fields: [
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
