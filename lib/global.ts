// provide test data and reusable objects for the whole application

import {Page} from '@playwright/test'

export class global {
    // page refference for whole prtoject
    constructor (public page : Page) {

    }
    // related to test cases data and objects 
    public url : string = "https://sureshitacademy.in/hrms/login.php"
    public username : string = "sureshit"
    public password : string = "sureshit"
    // objects related to the application
    public test_box_username : string = '//input[@name="txtUserName"]'
    public text_box_password : string = '//input[@name="txtPassword"]'
    public login_button_locator : string = "//input[@name='Submit']"
    public link_logout : string = "//a[text()='Logout']"

}