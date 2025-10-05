export class Locators_txt{
    protected readonly link:string = 'https://www.saucedemo.com/'
    protected readonly user:string = 'standard_user'
    protected readonly psw:string = 'secret_sauce'


    get usl():string{
        return this.link
    }

    get userName():string{
        return this.user
    }
    get password():string{
        return this.psw
    }


}