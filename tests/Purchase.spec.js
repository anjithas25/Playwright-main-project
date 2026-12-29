import {test,expect} from '@playwright/test'
import { Purchase } from '../Pages/Purchase'
import { LoginPage1 } from '../Pages/Login'
import { cart } from '../Pages/AddToCart1'
import testdata from '../Utils/TestData.json' with {type:'json'}

test('Purchasing a  product',async ({page})=>{
 
const username=testdata.validusername
const password=testdata.validpassword
const lo=new LoginPage1(page)
const addcart=new cart(page)
const p1=new Purchase(page)

await lo.navigateToApplication()
await lo.loginToApplication(username,password)
await lo.applicationLogin()
await addcart.selectedItem()
await addcart.addToCart()
await p1.clickCart()
await p1.clickPlaceOrder()
await p1.personalDeatails()
await p1.purchasedItem()
})
