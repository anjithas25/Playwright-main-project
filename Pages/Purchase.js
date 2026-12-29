export class Purchase{
    constructor(page){
        this.page=page
        this.cart=page.locator('#cartur')
        this.placeorder=page.locator("//button[text()='Place Order']")
        this.namefield=page.locator('#name')
        this.countryfileld=page.locator('#country')
        this.cityfield=page.locator('#city')
        this.cardfield=page.locator('#card')
        this.monthfield=page.locator('#month')
        this.yearfield=page.locator('#year')
        this.purchasebutton=page.locator("//button[text()='Purchase']")
        //this.okbutton=("//button[text()='OK']")
    }

async clickCart(){
await this.cart.click()
}
async clickPlaceOrder(){
await this.placeorder.click()
}
async personalDeatails(){
await this.namefield.fill("Anjitha.S")
await this.countryfileld.fill("India")
await this.cityfield.fill('Alappuzha')
await this.cardfield.fill('12345')
await this.monthfield.fill('4')
await this.yearfield.fill('2028')
}
async purchasedItem(){
this.page.once('dialog',async dialog=>{
expect(dialog.message()).toBe('Thank you for your purchase!')
await dialog.accept()
}) 
await this.purchasebutton.click() 
}
}
