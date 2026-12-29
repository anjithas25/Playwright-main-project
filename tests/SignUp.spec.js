import {test,expect} from '@playwright/test'
import { NewUser } from '../Pages/SignUp.js'
import testData from '../Utils/TestData.json' with {type:'json'}
 
test.only('Signup to demoblaze',async ({page})=>{
const username=testData.validusername
const password=testData.validpassword
const signin=new NewUser(page)

await signin.navigateToApplication()
await signin.applicationSignupInput(username,password)
await signin.signinToTheApplcation()
})

test('Close for the application',async ({page})=>{

const username=testData.validusername
const password=testData.validpassword
const close=new NewUser(page)

await close.navigateToApplication()
await close.applicationSignupInput(username,password)
await close.closeThePopup()

})