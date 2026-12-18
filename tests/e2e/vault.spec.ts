import { expect,test } from '@playwright/test'

test('research navigation uses the short Chinese label',async({page})=>{
  await page.addInitScript(()=>localStorage.setItem('delta.language','zh-CN'))
  await page.goto('/')
  await page.locator('header nav').getByRole('button',{name:'研究',exact:true}).hover()
  await expect(page.locator('#nav-research a[href="/experiments"]')).toHaveText('研究中心')
})

test('anonymous sessions cannot inspect, import or export a vault',async({request})=>{
  for (const action of ['preview','apply','asset','export']) {
    const response=await request.post('/api/vault?action='+action,{headers:{'X-Vault-Request':'1'},data:'zip'})
    expect(response.status()).toBe(401)
  }
})
