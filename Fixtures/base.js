import{test as base} from '@playwright/test';
import{ InventoryPage} from '../Pages/InventoryPage.js';
import{CartPage} from '../Pages/CartPage.js';
import { CheckoutPage } from '../Pages/CheckoutPage.js';
import { SauceDemoLoginPage } from '../Pages/SauceDemoLoginPage.js';

export const test = base.extend({
    loggedInPage : async({page},use) =>{
        const login = new SauceDemoLoginPage(page);
         await page.goto('https://www.saucedemo.com/');
         await login.login('standard_user','secret_sauce');
         await use(page);
         },
          
         inventory : async({page},use) => {
            await use(new InventoryPage(page));
         },
        cart : async({page},use) => {
            await use(new CartPage(page));

         },
         checkout :  async({page},use) => {
            await use (new CheckoutPage(page));
         
         },
});

export {expect} from '@playwright/test';