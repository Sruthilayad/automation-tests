import{test,expect} from '@playwright/test';
import{ InventoryPage} from '../Pages/InventoryPage.js';
import{CartPage} from '../Pages/CartPage.js';
import { CheckoutPage } from '../Pages/CheckoutPage.js';

test('Complete a purchase using page objects', async({page}) => {
    await page.goto('https://www.saucedemo.com/');
    await page.getByPlaceholder('Username').fill('standard_user');
    await page.getByPlaceholder('Password').fill('secret_sauce');
    await page.getByRole('button',{name:'Login'}).click();

    const inventory = new InventoryPage(page);
    const cart = new CartPage(page);
    const checkout = new CheckoutPage(page);

    await inventory.addToCart('Sauce Labs Backpack');
    await inventory.addToCart('Sauce Labs Bike Light');
    await expect(page.locator('.shopping_cart_badge')).toHaveText('2');

    await inventory.openCart();
    await expect(cart.items).toHaveCount(2);
    await cart.checkout();

    await checkout.fillShipping('sruthi','Test','560075');
    await checkout.finish();

    await expect(page.getByRole('heading',{name:'Thank you for your order!'})).toBeVisible();



});