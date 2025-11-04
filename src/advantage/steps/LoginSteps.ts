import test, { Page } from "@playwright/test";
import UIActions from "@uiActions/UIActions";
import Assert from "@asserts/Assert";
import CommonConstants from "@uiConstants/CommonConstants";
import HomePageConstants from "@uiConstants/HomePageConstants";
import HomePage from "@pages/HomePage";

export default class LoginSteps {    
    private ui: UIActions;

    constructor(private page: Page) {
        this.ui = new UIActions(page);
    }
    /**
     * Launch the Application
     */
    public async launchApplication() {
        await test.step(`Launching the application`, async () => {
            //await this.ui.goto('https://practicetestautomation.com/practice-test-login/');
            await this.ui.goto('https://practicetestautomation.com/practice-test-login/', 'login page')
        });
    }
    /**
     * Log into the application
     * @param userName 
     * @param password 
     */
    public async login(userName: string, password: string) {
        await test.step(`Login to application credentials as ${userName} & ${password}`, async () => {
            //await this.ui.element(HomePage.USER_ICON, HomePageConstants.USER_ICON).click();
            await this.enterLoginDetails(userName, password);
        });        
    }
    /**
     * Enter login details
     * @param userName 
     * @param password 
     */
    public async enterLoginDetails(userName: string, password: string) {
        await test.step(`Enter login credentials as ${userName} & ${password}`, async () => {
            await this.page.getByRole('textbox', { name: 'Username' }).click();
            await this.page.getByRole('textbox', { name: 'Username' }).fill(userName);
            await this.page.getByRole('textbox', { name: 'Password' }).click();
            await this.page.getByRole('textbox', { name: 'Password' }).fill(password);
            await this.page.getByRole('button', { name: 'Submit' }).click();
        });
    }
    
    /**
     * Validate invalid login
     * @param errorMessage 
     */
    public async validateInvalidLogin(errorMessage: string) {
        await test.step(`Verify that error message ${errorMessage}`, async () => {
            const user = await this.ui.element(HomePage.SIGN_IN_ERROR_MESSAGE, HomePageConstants.SIGN_IN_ERROR_MESSAGE)
                .getTextContent();
            await Assert.assertEquals(user, errorMessage, HomePageConstants.SIGN_IN_ERROR_MESSAGE);
        });
    }
   
}
