import { APIError, type Access, type CollectionConfig } from 'payload'
import { admin, isAdminUser, isStaffUser, staff } from '../lib/access'

const createUser: Access = async ({ req }) => {
  if (isAdminUser(req.user)) return true
  const { totalDocs } = await req.payload.count({ collection: 'users', overrideAccess: true })
  return totalDocs === 0
}

export const Users: CollectionConfig = {
  slug: 'users',
  auth: { useAPIKey: true },
  admin: {
    useAsTitle: 'email',
    defaultColumns: ['email', 'name', 'role', 'approvalStatus'],
    description: '开启“管理员审批注册请求”后，新注册成员会以“待审批”状态出现；将审批状态改为“已通过”即可允许登录。需要连接 MCP 服务时，在管理员账号的编辑页生成 API Key（仅管理员角色的 Key 可通过 MCP 鉴权）。',
  },
  access: {
    admin: ({ req }) => isStaffUser(req.user),
    read: staff,
    create: createUser,
    update: ({ req, id }) => Boolean(admin({ req }) || (req.user && String(req.user.id) === String(id))),
    delete: admin,
  },
  hooks: {
    beforeLogin: [({ user }) => {
      if (user.approvalStatus === 'pending') {
        throw new APIError('账户正在等待管理员审批，通过后才能登录。 / Your account is pending administrator approval.', 403)
      }
      if (user.approvalStatus === 'rejected') {
        throw new APIError('注册申请未通过管理员审批。 / Your registration was not approved.', 403)
      }
      return user
    }],
    beforeChange: [async ({ data, req, operation }) => {
      if (operation !== 'create' || isAdminUser(req.user)) return data
      const { totalDocs } = await req.payload.count({ collection: 'users', overrideAccess: true })
      // A fresh installation can start at a sequence value other than 1.
      if (totalDocs === 0 && data.role !== 'member') return { ...data, role: 'admin' }
      return { ...data, role: 'member' }
    }],
    afterChange: [async ({ doc, req }) => {
      if (doc.role !== 'member') return doc
      if (doc.approvalStatus === 'pending' || doc.approvalStatus === 'rejected') return doc
      const existing = await req.payload.find({
        collection: 'members',
        depth: 0,
        limit: 1,
        overrideAccess: true,
        req,
        where: { account: { equals: doc.id } },
      })
      if (existing.totalDocs === 0) {
        const fallback = typeof doc.email === 'string' ? doc.email.split('@')[0] : 'Member'
        await req.payload.create({
          collection: 'members',
          overrideAccess: true,
          req,
          data: {
            account: doc.id,
            name: typeof doc.name === 'string' && doc.name.trim() ? doc.name.trim() : fallback,
            listed: true,
          },
        })
      }
      return doc
    }],
  },
  fields: [
    {
      name: 'name',
      type: 'text',
    },
    {
      name: 'role',
      type: 'select',
      defaultValue: 'editor',
      access: { update: ({ req }) => isAdminUser(req.user) },
      options: [
        { label: 'Admin', value: 'admin' },
        { label: 'Editor', value: 'editor' },
        { label: 'Member', value: 'member' },
      ],
    },
    {
      name: 'approvalStatus',
      type: 'select',
      label: '注册审批状态',
      defaultValue: 'approved',
      access: { update: ({ req }) => isAdminUser(req.user) },
      options: [
        { label: '待审批', value: 'pending' },
        { label: '已通过', value: 'approved' },
        { label: '已拒绝', value: 'rejected' },
      ],
      admin: {
        position: 'sidebar',
        description: '仅“已通过”的账号可以登录；待审批账号不会生成公开成员资料。',
      },
    },
  ],
}
