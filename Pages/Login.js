export class LoginPage1{
constructor(page){
    this.page=page
    this.login=page.locator('#login2')
    this.loginusername=page.locator("//input[@id='loginusername']")
    this.loginpassword=page.locator("//input[@id='loginpassword']")
    this.loginbutton1=page.locator("//button[text()='Log in']")
}

async navigateToApplication(){
await this.page.goto('https://www.demoblaze.com/')
}

async loginToApplication(username,password){
await this.login.click()
await this.loginusername.fill(username)
await this.loginpassword.fill(password)
}
async applicationLogin(){
await this.loginbutton1.click()
}
}