import {test,expect} from '@playwright/test'
import {LoginPage1} from '../pages/Login.js'
import {LogoutPage} from '../Pages/Logout.js'
import testdata from '../Utils/TestData.json'with {type:'json'}

test('LOGOUT' ,async ({page})=>{
 const username=testdata.validusername
 const password=testdata.validpassword
 const lo=new LoginPage1(page)
 const logout=new LogoutPage(page)

await lo.navigateToApplication()
await lo.loginToApplication(username,password)
await lo.applicationLogin()

await logout.logout()
})