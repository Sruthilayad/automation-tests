import{test,expect} from '@playwright/test';

test.describe('Saucedemo login', () => {
    test.beforeEach(async({page}) => {
        console.log('Before tests');
        await page.goto('https://www.saucedemo.com/');
    });

    test.afterEach(async () => {
        console.log('Test Finished');
    });

    test('Valid user reaches products', async({page}) => {
        await test.step('enter credentials',async() => {
           await page.getByPlaceholder('Username').fill('standard_user');
           await page.getByPlaceholder('Password').fill('secret_sauce');
        });

        await test.step('submit login',async() => {
        await page.getByRole('button',{name:'Login'}).click();
        });
        await expect(page).toHaveURL(/inventory/); 
    });
     test('locked Out user sees an error',async({page}) => {
        await page.getByPlaceholder('Username').fill('locked_out_user');
        await page.getByPlaceholder('Password').fill('secret_sauce');
        await page.getByRole('button',{name:'Login'}).click();

        await expect(page.locator('.error-message-container')).toContainText('locked out');
    });
});

test.describe('Inventory details',() => {
    test.beforeEach(async({page}) => {
        await page.goto('https://www.saucedemo.com/');
        await page.getByPlaceholder('Username').fill('standard_user');
        await page.getByPlaceholder('Password').fill('secret_sauce');
        await page.getByRole('button',{name:'Login'}).click();
    });

     test('page has 6 products', async({page}) => {
       await expect(page.locator('.inventory_item')).toHaveCount(6);
    });

    test('sort dropdown is visible', async({page}) => {
        await test.step('look at the page header',async() => {
        await expect(page.locator('.product_sort_container')).toBeVisible();
    });
});
});

    

