import { test, expect } from '@playwright/test'

test('login screen lists role options', async ({ page }) => {
  await page.goto('/login')
  await expect(page.getByRole('heading', { name: 'Radar Operations' })).toBeVisible()
  await expect(page.getByText('Portal.DevOps')).toBeVisible()
})

test('demoRole lands DevOps on production servers', async ({ page }) => {
  await page.goto('/?demoRole=devops')
  await expect(page.getByRole('heading', { name: 'Production servers' })).toBeVisible({ timeout: 15_000 })
})

test('Sales lands on the sales pipeline', async ({ page }) => {
  await page.goto('/?demoRole=sales')
  await expect(page.getByRole('heading', { name: 'Sales pipeline' })).toBeVisible({ timeout: 15_000 })
})
