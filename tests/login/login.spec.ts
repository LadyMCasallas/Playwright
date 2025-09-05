import {test, expect} from '@playwright/test'
import { LoginPage } from '../../pageobjects/Login/LoginPage';
import { AddTransactionsPage } from '../../pageobjects/AddTransactions/AddTransactionsPage';
import {faker} from '@faker-js/faker'

const transactionDate = ('2023-12-31')
const transactionAmount = faker.number.int({min: 500, max: 5000}).toString()
const transactionDescription = faker.food.description()

test('login', async({page}) =>{
    await page.goto('http://127.0.0.1:5500/login/login.html')

    const loginPage = new LoginPage(page)
    await loginPage.doLogin('user','pass')
    
    const addTransactionpage = new AddTransactionsPage(page)
    await addTransactionpage.addTransaction(transactionDate, transactionAmount , transactionDescription)

   /*await page.pause()*/

   const actualDate =  await page.locator("//tbody[@id='transactions-list']//tr[1]//td[1]").textContent()
   const actualAmount =  await page.locator("//tbody[@id='transactions-list']//tr[1]//td[2]").textContent()
   const actualDescription =  await page.locator("//tbody[@id='transactions-list']//tr[1]//td[3]").textContent()

   expect(actualDate).toEqual(transactionDate)
   expect(actualAmount).toEqual(transactionAmount)
   expect(actualDescription).toEqual(transactionDescription)

    
});