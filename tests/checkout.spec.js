import{test,expect} from '@playwright/test';

test('Complete a purchase of 2 items', async({page}) => {
     await test.step('log in', async() => {
     await page.goto('https://www.saucedemo.com/');
        await page.getByPlaceholder('Username').fill('standard_user');
        await page.getByPlaceholder('Password').fill('secret_sauce');
        await page.getByRole('button',{name:'Login'}).click();
        await expect(page).toHaveURL(/inventory/);
        });

        await test.step('add 2 items', async() => { 
        await page.locator('.inventory_item').filter({hasText: 'Sauce Labs Backpack'})
         .getByRole('button',{name :'Add to cart'}).click();

         await page.locator('.inventory_item').filter({hasText: 'Sauce Labs Bike Light'})
         .getByRole('button',{name :'Add to cart'}).click();

         await expect(page.locator('.shopping_cart_badge')).toHaveText('2');
      });

         await test.step('Open Cart and Checkout', async() => { 
         await page.locator('.shopping_cart_link').click();
         await expect(page.locator('.cart_item')).toHaveCount(2);
         await page.getByRole('button',{name : 'Checkout'}).click();

         });

         await test.step('fill the checkout details', async() => {
            await page.getByPlaceholder('First Name').fill('Sruthi');
            await page.getByPlaceholder('Last Name').fill('Laya');
            await page.getByPlaceholder('Zip/Postal Code').fill('560075');
            await page.getByRole('button',{name : 'Continue'}).click();
         });

         await test.step('checkout overview to finish', async() => {
            await expect(page.locator('.summary_info')).toBeVisible();
            await page.getByRole('button',{name : 'Finish'}).click();
            await expect(page.getByRole('heading',{name:'Thank you for your order!'})).toBeVisible();
            await page.getByRole('button',{name:'Generate PDF order'}).click();
         
         });
});