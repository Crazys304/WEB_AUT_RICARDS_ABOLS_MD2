import { BasePage } from "../pageObjects/basePage";

export class LoginPage extends BasePage {
    static get url() {
        return "/#/login";
    }
    static get nameField() {
        return cy.get("#txt-username");
    }
    static get passField() {
        return cy.get("#txt-password");
    }
    static get butLog() {
        return cy.get("#btn-login");
    }
}