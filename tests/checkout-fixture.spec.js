import {test,expect} from '../Fixtures/base.js';

test('Complete a purchase with fixtures',async({loggedInPage,inventory,cart,checkout}) => {
    await inventory.addToCart('Sauce Labs Backpack');
    await inventory.addToCart('Sauce Labs Bike Light');
    await expect(inventory.cartBadge).toHaveText('2');
    
    await inventory.openCart();
    await expect(cart.items).toHaveCount(2);
    await cart.checkout();

    await checkout.fillShipping('sruthi','Test','560075');
    await checkout.finish();

    await expect(loggedInPage.getByRole('heading',{name:'Thank you for your order!'})).toBeVisible();
});