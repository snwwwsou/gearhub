import {test,expect} from '@playwright/test';
test('главная страница, навигация, каталог и товар',async ({page})=>{
  await page.goto('/');
  await expect(page.getByRole('heading',{name:/GEAR UP/i})).toBeVisible();
  await page.getByRole('navigation',{name:'Главное меню'}).getByRole('link',{name:'Каталог'}).click();
  await expect(page.getByRole('heading',{name:/ТВОЁ ОБОРУДОВАНИЕ/i})).toBeVisible();
  await page.getByRole('link',{name:'Открыть AURA 75 PRO'}).click();
  await expect(page.getByRole('heading',{name:'AURA 75 PRO'})).toBeVisible();
});
test('товар можно добавить в корзину',async ({page})=>{
  await page.goto('/product/aura-75-pro');
  await page.getByRole('button',{name:/Добавить в корзину/}).click();
  await page.getByRole('link',{name:/Корзина/}).click();
  await expect(page.getByText('AURA 75 PRO')).toBeVisible();
  await expect(page.getByRole('link',{name:/Оформить заказ/})).toBeVisible();
});
