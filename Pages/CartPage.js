export class CartPage{
    constructor(page){
        this.page = page;
        this.items = this.page.locator('.cart_item');
    }

    async checkout(){
        await this.page.getByRole('button',{name : 'Checkout'}).click();

    }
}