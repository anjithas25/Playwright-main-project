export class cart{
constructor(page){
this.page=page
/*this.usernamefiled=page.locator("//input[@id='loginusername']")
this.passwordfield=page.locator("//input[@id='loginpassword'")
this.loginbutton=page.locator("//button[text()='Log in']")
*/
this.item1=page.locator('.Phones')
this.phone=page.locator('.hrefch').filter({hasText: 'Samsung galaxy s6'})
this.addtocart=page.locator("//a[@onclick='addToCart(1)']")
}


async productLists(){
await this.item1.click()
}
async selectedItem(){
await this.phone.click()
}
async addToCart(){
this.page.once('dialog',async dialog=>{
expect(dialog.message()).toBe('Product added')
await dialog.accept()
})
await this.addtocart.click()
}

} 