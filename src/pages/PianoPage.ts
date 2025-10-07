import { Page } from "@playwright/test";
//import { playNote } from '../utils/playNote';

export class PianoPage {
  constructor(private page: Page) {}

  async open() {
    await this.page.goto("https://www.musicca.com/piano");
    await this.page.waitForLoadState("networkidle");
  }




  
}
