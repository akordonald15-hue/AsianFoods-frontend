import {test,expect,Page} from '@playwright/test';
import path from 'path';

const output=(name:string)=>path.resolve('../screenshots',name);
async function shot(page:Page,name:string){await page.screenshot({path:output(name),fullPage:true});}
async function login(page:Page,email:string){
  await page.goto('/');
  await page.evaluate(async({email})=>{const response=await fetch('http://127.0.0.1:8000/api/auth/login/',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({email,password:'DemoPass123!'})});if(!response.ok)throw new Error('Evidence login failed');const tokens=await response.json();localStorage.setItem('access',tokens.access);localStorage.setItem('refresh',tokens.refresh);},{email});
  await page.goto(email.startsWith('customer')?'/customer-dashboard':'/dashboard');
}

test('capture final API-backed desktop evidence',async({page})=>{
  test.setTimeout(600000);
  await page.goto('/'); await shot(page,'01-landing-page.png');
  await page.goto('/register'); await shot(page,'02-registration.png');
  await page.goto('/login'); await shot(page,'03-login.png');

  await login(page,'customer@veloura.demo'); await shot(page,'04-customer-dashboard.png');
  await page.goto('/menu'); await expect(page.getByText('Ember Jollof')).toBeVisible(); await shot(page,'05-menu.png');
  await page.getByRole('button',{name:'Add to cart'}).first().click();
  await page.goto('/cart'); await expect(page.getByRole('link',{name:'Proceed to checkout'})).toBeVisible(); await shot(page,'06-cart.png');
  await page.goto('/checkout'); await expect(page.getByRole('heading',{name:'Confirm delivery details'})).toBeVisible(); await shot(page,'07-checkout.png');
  await page.locator('#coupon').fill('WELCOME10'); await page.getByRole('button',{name:'Apply coupon'}).click(); await expect(page.getByText(/Discount/)).toBeVisible(); await shot(page,'08-valid-coupon.png');
  await page.locator('#coupon').fill('NOTVALID'); await page.getByRole('button',{name:'Apply coupon'}).click(); await expect(page.locator('p[role="alert"]')).toBeVisible(); await shot(page,'09-invalid-coupon.png');
  await page.goto('/payment'); await shot(page,'10-demo-card-payment.png');
  await page.getByText('Demo Bank Transfer').click(); await shot(page,'11-demo-bank-payment.png');
  await page.getByText('Cash On Delivery').click(); await shot(page,'12-cash-on-delivery.png');
  await page.goto('/orders'); await expect(page.getByRole('heading',{name:'Order history'})).toBeVisible(); await shot(page,'13-order-history.png');
  const orderId=await page.evaluate(async()=>{const access=localStorage.getItem('access');const response=await fetch('http://127.0.0.1:8000/api/orders/',{headers:{Authorization:`Bearer ${access}`}});const data=await response.json();return data.results?.[0]?.id;});
  if(orderId){await page.goto(`/tracking?id=${encodeURIComponent(orderId)}`); await expect(page.getByText('Chronological status history')).toBeVisible(); await shot(page,'14-order-tracking.png');}

  await login(page,'manager@veloura.demo'); await shot(page,'15-manager-dashboard.png');
  await page.goto('/dashboard/orders'); await shot(page,'16-order-processing.png');
  await page.goto('/dashboard/inventory'); await shot(page,'17-inventory-management.png');
  await page.goto('/dashboard/coupons'); await shot(page,'18-coupon-management.png');
  await page.goto('/dashboard/menu'); await shot(page,'19-menu-management.png');
  await page.goto('/dashboard/reports'); await shot(page,'20-sales-analytics.png');
  await page.goto('/dashboard/audits'); await shot(page,'21-audit-logs.png');
});

test('capture responsive customer evidence',async({page})=>{
  test.setTimeout(300000);
  await login(page,'customer@veloura.demo');
  await page.setViewportSize({width:390,height:844});
  await page.goto('/menu'); await expect(page.getByText('Ember Jollof')).toBeVisible(); await shot(page,'22-mobile-menu.png');
  await page.goto('/cart'); await shot(page,'23-mobile-cart.png');
  await page.goto('/checkout'); await shot(page,'24-mobile-checkout.png');
  await page.goto('/orders'); await shot(page,'25-mobile-order-history.png');
});
