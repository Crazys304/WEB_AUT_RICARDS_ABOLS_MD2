import { AppointPage } from "../pageObjects/appointPage";
import { HistoryPage } from "../pageObjects/historyPage";
import { HomePage } from "../pageObjects/homePage";
import { LoginPage } from "../pageObjects/loginpage";

describe('MD2', () => {
  context("Make appointment", () => {
    beforeEach(() => {
      HomePage.visit();
    });

    it("Make an Appointment", () => {
      cy.get("#btn-make-appointment").click();
      LoginPage.nameField.type("John Doe");
      LoginPage.passField.type("ThisIsNotAPassword");
      LoginPage.butLog.click();
      AppointPage.faculty.select("Seoul CURA Healthcare Center");
      AppointPage.readmiss.check();
      AppointPage.medicb.check();
      AppointPage.calendar.click();
      AppointPage.date.contains("30").click();
      AppointPage.comment.type("CURA Healthcare Service");
      AppointPage.book.click();
      cy.get("#facility").should("have.text", "Seoul CURA Healthcare Center");
      cy.get("#hospital_readmission").should("have.text", "Yes");
      cy.get("#program").should("have.text", "Medicaid");
      cy.get("#visit_date").should("contain", "30");
      cy.get("#comment").should("have.text", "CURA Healthcare Service");
    });

    it.only("Appointment history", () => {
      cy.get("#btn-make-appointment").click();
      LoginPage.nameField.type("John Doe");
      LoginPage.passField.type("ThisIsNotAPassword");
      LoginPage.butLog.click();
      AppointPage.menu.click();
      AppointPage.menuCheck.should("have.class", "active");
      AppointPage.menuCheck.contains("History").click();
      HistoryPage.check.should("contain", "No appointment.");
    });
  });
});