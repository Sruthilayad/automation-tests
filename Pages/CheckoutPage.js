export class CheckoutPage {
    constructor (page) {
        this.page = page;
        
    }

    async fillShipping(firstName,lastName,zip){
        await this.page.getByPlaceholder('First Name').fill(firstName);
        await this.page.getByPlaceholder('Last Name').fill(lastName);
        await this.page.getByPlaceholder('Zip/Postal Code').fill(zip);
        await this.page.getByRole('button',{name : 'Continue'}).click();
    }

    async finish(){
        await this.page.getByRole('button',{name : 'Finish'}).click();
        await this.page.getByRole('button',{name:'Generate PDF order'}).click();
    }


}