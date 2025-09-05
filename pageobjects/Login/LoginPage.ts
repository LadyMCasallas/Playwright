import { Locator, Page } from "@playwright/test"

export class LoginPage {
    private readonly usarnameTextbox: Locator
    private readonly passwordTextbox: Locator
    private readonly Loginbutton: Locator

    constructor(page: Page) {
        this.usarnameTextbox = page.locator('input#username')
        this.passwordTextbox = page.locator('input#password')
        this.Loginbutton = page.locator('//button[@type=\'submit\']')
    }

    private async fillUsername(username: string) {
        await this.usarnameTextbox.fill(username)
    }

    private async fillpassword(password: string) {
        await this.passwordTextbox.fill(password)
    }
    async clickOnLoginButton() {
        await this.Loginbutton.click()
    }

    async doLogin(username: string, password: string) {
        await this.fillUsername(username)
        await this.fillpassword(password)
        await this.clickOnLoginButton()
    }
}
