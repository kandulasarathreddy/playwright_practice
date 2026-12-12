// we have to created reusable methods are functions reletated to whole application
import {global} from './global'

export class general extends global {
    //user defined methods 
    async open_application(){
        await this.page.goto(this.url)
        console.log("application is opened")
    }
    async login(username : string, password : string, username_locator : string, password_locator : string, login_button_locator : string){
        await this.page.locator(this.test_box_username).fill(this.username)
        await this.page.locator(this.text_box_password).fill(this.password)
        await this.page.locator(this.login_button_locator).click()
        console.log("login is successfull")
    }
    async logout(logout_locator : string){
        await this.page.locator(this.link_logout).click()
    }
}