export class InventoryPage{
    constructor(page){
        this.page = page;
        this.items = page.locator('.inventory_item');
        this.cartBadge = page.locator('.shopping_cart_badge');
        this.cartLink =  page.locator('.shopping_cart_link');
    }
    
    async addToCart(productName){
        await this.items.filter({hasText: productName})
         .getByRole('button',{name :'Add to cart'}).click();
    }

    async openCart(){
        await this.cartLink.click();
    }
}