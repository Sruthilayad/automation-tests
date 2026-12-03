import{test,expect} from '@playwright/test';

test ('type text inside the editor iframe', async({page}) => {
    await page.goto('https://the-internet.herokuapp.com/iframe');
     //await page.pause();

   const editor = page.frameLocator('#mce_0_ifr');
   await editor.locator('#tinymce').fill('Hello from Playwright');
   //await frame.locator('input.form-control').fill('test@email.com');
   await expect(editor.locator('#tinymce')).toHaveText('Hello from Playwright');

});