
import type { Page, Locator } from '@playwright/test';

export class DropdownPage {
  readonly page: Page;
  readonly dropdown: Locator;
  readonly selectedOption: Locator;
  readonly options: Locator;


  constructor(page: Page) {
    this.page = page;
    this.dropdown = page.locator('#dropdown');
    this.selectedOption = this.dropdown.locator('option:checked');
    this.options = this.dropdown.locator('option');
  }

  async navigate() {
    await this.page.goto('/dropdown');
  }

  async selectByValue(value: string): Promise<void> {
    await this.dropdown.selectOption({ value });
  }

  async selectByLabel(label: string) {
    await this.dropdown.selectOption({ label: label });
  }

  getOptionByIndex(index: number): Locator {
    return this.options.nth(index);
  }

  getOptionByValue(value: string): Locator {
    return this.dropdown.locator(`option[value="${value}"]`);
  }

}


