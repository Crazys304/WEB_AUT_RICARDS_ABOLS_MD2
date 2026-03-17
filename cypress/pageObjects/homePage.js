import { BasePage } from "./basePage";

export class HomePage extends BasePage {
  static get url() {
    return "https://katalon-demo-cura.herokuapp.com/";
  }
}