import{test,expect} from '@playwright/test';

test('login works @smoke',async({page}) => {
        await page.goto('https://www.saucedemo.com/');
        await page.getByPlaceholder('Username').fill('standard_user');
        await page.getByPlaceholder('Password').fill('secret_sauce');
        await page.getByRole('button',{name:'Login'}).click();
        await expect(page).toHaveURL(/inventory/); 
});

test('Sort by name @regression',async({page}) => {
        await page.goto('https://www.saucedemo.com/');
        await page.getByPlaceholder('Username').fill('standard_user');
        await page.getByPlaceholder('Password').fill('secret_sauce');
        await page.getByRole('button',{name:'Login'}).click();
        await page.locator('.product_sort_container').selectOption('az');
        await expect(page.locator('.inventory_item_name').first()).toHaveText('Sauce Labs Backpack');
});

test.skip('feature not release yet', async({page}) => {
    await page.goto('https://www.saucedemo.com/');
});

test.fixme('known bug: checkout total is wrong', async({page}) => {
    await page.goto('https://www.saucedemo.com/');
});