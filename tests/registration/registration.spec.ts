import {test, expect} from '@playwright/test'

test('login', async({page},testinfo) =>{
    await page.goto('http://127.0.0.1:5500/registration/register.html')
    const name ='Julian'
    const lastname ='Gomez'
    const age ='10'
    const country ='Colombia'
    const email ='correo@correo.com'
    const sex ='M'

    await page.locator("id=name").fill(name)
    await page.locator("id=last-name").fill(lastname)
    await page.locator("xpath=//label[contains(.,'Edad')]/following-sibling::input").fill(age)
    await page.locator("id=country").selectOption(country)
    await page.locator(`input[value='${sex}']`).click()
    await page.locator("id=email").fill(email)
    await page.locator("id=monday").click()
    /*Seleccionar archivos*/
    await page.locator("id=picture").setInputFiles('Images/flor.jpg')
   /* await testinfo.attach('register1',{
        body: await page.screenshot(),
        contentType:'image/png'

    })*/
    /*await page. screenshot({path:'screenshots/register1.png',fullPage: true})*/
    
    const [summaryPage] = await Promise.all(
        [
            page.waitForEvent('popup'),
            await page.locator("id=save-btn").click()

        ]


    )    
    
  await summaryPage.waitForLoadState()
  await expect(summaryPage).toHaveTitle('Summary')
  const currentName = await summaryPage.locator("//strong[contains(.,'Nombre')]/ancestor::p")
  const currentLastname = await summaryPage.locator("//strong[contains(.,'Apellido')]/ancestor::p")
  const currentage = await summaryPage.locator("//strong[contains(.,'Edad')]/ancestor::p")
  
  /* await testinfo.attach('register2'{
        body: await summaryPage.screenshot(),
        contentType:'image/png'

    })*/
  /*await summaryPage. screenshot({path:'screenshots/register2.png',fullPage: true})*/

  expect(currentName).toContainText(name)
  expect(currentLastname).toContainText(lastname)
   expect(currentage).toContainText(age)


    /*await page.pause()*/

})