//import { expect } from "@playwright/test"

export class NewUser{
constructor(page){
this.page=page
this.signupbutton=page.locator('#signin2')
this.username=page.locator('#sign-username')
this.password=page.locator('#sign-password')
this.signup=page.locator("//button[text()='Sign up']")
this.close=page.locator('#signInModal button.close')
}
async navigateToApplication(){
await this.page.goto('https://www.demoblaze.com/')
}
async applicationSignupInput(username,password){
await this.signupbutton.click()
await this.username.fill(username)
await this.password.fill(password)
} 
async signinToTheApplcation(){
this.page.once('dialog',async dialog=>{
console.log('Alert Message:',dialog.message())
expect(dialog.message()).toBe('Sign up successful.')
await dialog.accept()   
} )
await this.signup.click()
} 
async closeThePopup(){
await this.close.click()
}
}


