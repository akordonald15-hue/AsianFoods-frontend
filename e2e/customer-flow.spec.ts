import {test,expect,Page} from '@playwright/test';

async function login(page:Page,email:string){
  await page.goto('/login');
  await page.getByLabel('Email').fill(email);
  await page.getByLabel('Password').fill('DemoPass123!');
  await page.getByRole('button',{name:'Sign in securely'}).click();
  await expect(page).not.toHaveURL(/\/login$/);
}

test('customer uses the live API for login, menu, cart and order history',async({page})=>{
  await login(page,'customer@veloura.demo');
  await expect(page.getByRole('heading',{name:'Your dining dashboard'})).toBeVisible();
  await page.goto('/menu');
  await expect(page.getByRole('heading',{name:'Crafted with intention'})).toBeVisible();
  await expect(page.getByText('Ember Jollof')).toBeVisible();
  await page.getByRole('button',{name:'Add to cart'}).first().click();
  await page.goto('/cart');
  await expect(page.getByRole('heading',{name:'Your cart'})).toBeVisible();
  await expect(page.getByRole('link',{name:'Proceed to checkout'})).toBeVisible();
  await page.goto('/orders');
  await expect(page.getByRole('heading',{name:'Order history'})).toBeVisible();
});

test('manager sees only the assigned restaurant management surface',async({page})=>{
  await login(page,'manager@veloura.demo');
  await expect(page.getByRole('heading',{name:'Veloura Dining'})).toBeVisible();
  await page.goto('/dashboard/inventory');
  await expect(page.getByRole('heading',{name:'Inventory management'})).toBeVisible();
  await expect(page.getByText('Stock transaction history')).toBeVisible();
  await page.goto('/dashboard/reports');
  await expect(page.getByRole('heading',{name:'Sales analytics'})).toBeVisible();
});

test('customer is redirected away from restaurant management',async({page})=>{
  await login(page,'customer@veloura.demo');
  await page.goto('/dashboard');
  await expect(page).toHaveURL(/\/customer-dashboard$/);
});

test('invalid login is rejected by the live authentication endpoint',async({page})=>{
  await page.goto('/login');
  await page.getByLabel('Email').fill('customer@veloura.demo');
  await page.getByLabel('Password').fill('wrong-password');
  await page.getByRole('button',{name:'Sign in securely'}).click();
  await expect(page.locator('p[role="alert"]')).toHaveText('Email or password is incorrect.');
});
