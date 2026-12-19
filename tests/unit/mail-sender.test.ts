import { expect, test, vi } from 'vitest'

const { sendMail } = vi.hoisted(() => ({ sendMail: vi.fn() }))
vi.mock('nodemailer', () => ({ createTransport: () => ({ sendMail }) }))

import { mailer, senderField } from '../../src/lib/mailer'

test('sender falls back to the bare address without a display name', () => {
  expect(senderField('news@example.com')).toBe('news@example.com')
  expect(senderField('news@example.com', null)).toBe('news@example.com')
  expect(senderField('news@example.com', '   ')).toBe('news@example.com')
})

test('sender includes a trimmed display name when configured', () => {
  expect(senderField('news@example.com', ' Deltropy 编辑部 ')).toEqual({
    name: 'Deltropy 编辑部',
    address: 'news@example.com',
  })
})

test('mailer sends the rendered HTML and plain-text fallback with the sender name', async () => {
  sendMail.mockReset()
  const client = {
    findGlobal: async () => ({
      enabled: true,
      host: 'smtp.example.com',
      port: 587,
      secure: false,
      username: '',
      credential: '',
      sender: 'news@example.com',
      senderName: ' Deltropy 编辑部 ',
    }),
  }
  const send = await mailer(client as never)
  expect(send).toBeTypeOf('function')
  await send!('reader@example.com', { subject: 'Hello', text: 'Plain body', html: '<p>Hello</p>' })
  expect(sendMail).toHaveBeenCalledWith(expect.objectContaining({
    from: { name: 'Deltropy 编辑部', address: 'news@example.com' },
    to: 'reader@example.com',
    subject: 'Hello',
    text: 'Plain body',
    html: '<p>Hello</p>',
  }))
})
