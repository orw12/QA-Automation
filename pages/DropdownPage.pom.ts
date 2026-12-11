
import { Page, Locator } from '@playwright/test';

export class DropdownPage {

  readonly page: Page;
  readonly dropdown: Locator;
  readonly selectedOption: Locator;
  readonly defaultOption: Locator;
  readonly option1: Locator;
  readonly option2: Locator;
  readonly options: Locator;
 

  

  constructor(page: Page) {
    this.page = page;
    this.dropdown = page.locator('#dropdown');
    this.selectedOption = this.dropdown.locator('option:checked');
    this.defaultOption = this.dropdown.locator('option').nth(0);
    this.option1 = this.dropdown.locator('option').nth(1);
    this.option2 = this.dropdown.locator('option').nth(2);
    this.options = this.dropdown.locator('option');
  }

  async navigate() {
    await this.page.goto('https://the-internet.herokuapp.com/dropdown');
  }

  async selectOption1() {
    await this.dropdown.selectOption('1');
  }

  async selectByLabel(label: string) {
    await this.dropdown.selectOption({ label: label });
  }

  getOptionByIndex(index: number): Locator {
  return this.dropdown.locator('option').nth(index);
}

getOptionByValue(value: string): Locator {
  return this.dropdown.locator(`option[value="${value}"]`);
}

}


