import{test,expect} from '@playwright/test';

test.beforeEach(async({page}) =>{
    await page.goto('https://saucedemo.com');
    await page.getByPlaceholder('Username').fill('standard_user');
    await page.getByPlaceholder('Password').fill('secret_sauce');
    await page.getByRole('button',{name:'Login'}).click();
});

test('products page shows six items',async({page}) => {
    await expect(page.locator('.inventory_item')).toHaveCount(6);

});

test('add Bike Light to cart,badge shows 1',async({page}) => {
    await page.locator('.inventory_item').filter({hasText:'Sauce Labs Backpack'})
    .getByRole('button',{name : 'Add to cart'}).click();

    await page.locator('.inventory_item').filter({hasText:'Sauce Labs Bike Light'})
    .getByRole('button',{name : 'Add to cart'}).click();

    await expect(page.locator('.shopping_cart_badge')).toHaveText('2');

});