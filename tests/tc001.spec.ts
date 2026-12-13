import { test } from '@playwright/test';
import { general } from '../lib/general';
import { global } from '../lib/global';

test('TC001: Login and Logout Test', async ({ page }) => {
    let  obj  = new general(page);
   await obj.open_application()
    console.log("executed")
   await obj.login(obj.username, obj.password, obj.test_box_username, obj.text_box_password, obj.login_button_locator)
   await obj.logout(obj.link_logout)
})
