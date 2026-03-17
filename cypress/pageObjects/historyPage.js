import { BasePage } from "../pageObjects/basePage";

export class HistoryPage extends BasePage {
    static get url() {
        return "/#/history";
    }
    static get check() {
        return cy.get("#history");
    }
}