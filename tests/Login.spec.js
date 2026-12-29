import {test,expect} from '@playwright/test'
import {LoginPage1} from '../Pages/Login.js'
import testData from '../Utils/TestData.json' with {type:'json'}

test('Login to the application valid credentials',async ({page})=>{
const username=testData.validusername
const password=testData.validpassword
const lo=new LoginPage1(page)

await lo.navigateToApplication()
await lo.loginToApplication(username,password)
await lo.applicationLogin()
})

test(' Login with invalid username & valid password',async ({page})=>{

const username=testData.invalidusername
const password=testData.validpassword
const lo=new LoginPage1(page)

await lo.navigateToApplication()
await lo.loginToApplication(username,password)
await lo.applicationLogin()
})

test('Login with valid username & invalid password',async ({page})=>{
const username=testData.validusername
const password=testData.invalidpassword
const lo=new LoginPage1(page)

await lo.navigateToApplication()
await lo.loginToApplication(username,password)
await lo.applicationLogin()
})

test('Login with invalid username & invalid password',async ({page})=>{
const username=testData.invalidusername
const password=testData.invalidpassword
const lo=new LoginPage1(page)

await lo.navigateToApplication()
await lo.loginToApplication(username,password)
await lo.applicationLogin()
})