
import { Page, Locator } from "playwright";


//Do click in Login page
export class Fill_fields_Fn{
    private readonly fill_fields: Locator

    constructor(page:Page){
        this.fill_fields = page.locator('')
    }


}