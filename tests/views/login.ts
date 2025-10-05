import { Page,Locator } from "playwright";

export  class LoginPage{
    private readonly useTextbox: Locator
    private readonly passwordTextbox: Locator
    private readonly login_btn: Locator


    constructor(page:Page){
        this.useTextbox = page.getByRole('textbox',{name: 'Username'})
        this.passwordTextbox = page.locator('xpath=//input[@id="password"]');
        this.login_btn = page.getByRole('button',{name: 'Login'})
    }

    async creentialsLogin(username:string, password:string){
        await this.useTextbox.fill(username)
        await this.passwordTextbox.fill(password)
        await this.login_btn.click()
    }

    //Contar usuarios para tener acceso  //div[@id='login_credentials']//br

    async countUN(page:Page){


        
    }

}