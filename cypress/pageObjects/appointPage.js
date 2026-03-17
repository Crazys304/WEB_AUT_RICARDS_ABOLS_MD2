import { BasePage } from "../pageObjects/basePage";

export class AppointPage extends BasePage {
    static get url() {
        return "/#/appointment";
    }
    static get faculty() {
        return cy.get("#combo_facility");
    }
    static get readmiss() {
        return cy.get("#chk_hospotal_readmission");
    }
    static get medicb() {
        return cy.get("#radio_program_medicaid");
    }
    static get calendar() {
        return cy.get("#txt_visit_date");
    }
    static get date() {
        return cy.get(".datepicker");
    }
    static get comment() {
        return cy.get("#txt_comment");
    }
    static get book() {
        return cy.get("#btn-book-appointment");
    }
    static get menu() {
        return cy.get("#menu-toggle");
    }
    static get menuCheck() {
        return cy.get("#sidebar-wrapper");
    }
}