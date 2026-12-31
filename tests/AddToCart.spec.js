import {test,expect} from '@playwright/test'
import {LoginPage1} from '../pages/Login.js'
import {cart} from '../Pages/AddToCart1.js'
import testdata1 from '../Utils/TestData.json' with {type:'json'}
test('Adding a product to the cart',async ({page})=>{


const username=testdata1.validusername
const password=testdata1.validpassword
const lo=new LoginPage1(page)
const addcart=new cart(page)
await lo.navigateToApplication()
await lo.loginToApplication(username,password)
await lo.applicationLogin()
await addcart.selectedItem()
await addcart.addToCart()   
})
