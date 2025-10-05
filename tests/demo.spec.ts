import { test, expect } from '@playwright/test';
import {LoginPage} from '../tests/views/login'
import {Locators_txt} from '../tests/Functionalities/Locators'
import { log } from 'console';



test('Pirmer query con TS', async ({ page }) => {
    
    const loct = new Locators_txt();

    await page.goto(loct.usl);
    
    //var text = await page.locator("//div[@class='login_credentials']").textContent();

    //console.log(text);
    
    const usuariosTexto = await page.locator('//div[@class="login_credentials"]/*[not(name()="h4")]').innerText();

if (usuariosTexto) {
  const usuariosArray = usuariosTexto.split('\n').map(u => u.trim());
  //usuariosArray.shift();
  //usuariosArray.pop();
  console.log(usuariosArray);
  console.log(usuariosArray.length);

}




});
    //const lagin = new LoginPage(page);
    //Ingresar credenciales
    //lagin.creentialsLogin(loct.userName,loct.password)