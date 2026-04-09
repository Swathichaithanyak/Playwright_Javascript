import { readFileSync } from "fs"; //to read any file and to read data from external file its like import..
import { test, expect } from "@playwright/test";

// Reads the JSON file and saves it
let objects = readFileSync("./tests/Test_Data/Web_Order_Login.Draft.json");
const users = JSON.parse(objects);

for (const record of users) {
  test(`WebOrder: ${record.test_case}`, async ({ page }) => {
    //console.log(record.name, record.password, record.exp_result);

    await page.goto("https://demowebshop.tricentis.com/");
    await page.locator("//a[@class='ico-login']").click();
    await page.getByPlaceholder("Username").fill(record.name);
    await page.getByPlaceholder("Password").fill(record.password);
    await page.getByRole("button", { name: "Login" }).click();
    let msg;
    if ('Logout' == record.exp_result) {
      
      msg = page.locator("//h6[text()='Logout']");
      await expect(msg).toHaveText(record.exp_result);
      //logout
      await page.locator("//a[@class='ico-logout']").click();
      await page.getByRole("menuitem", { name: "Logout" }).click();
      await page.waitForLoadState();

    }
    else if('Required' == record.exp_result)
      {
        //msg = page.locator("//span[text()='Required']");
        msg = page.getByText('Required')
        await expect(msg).toHaveText(record.exp_result);

      }
     else
      {
      
      msg = await page.getByText('Invalid credentials')
      await expect(msg).toHaveText(record.exp_result);
    }
     //console.log(msg)
  });
}