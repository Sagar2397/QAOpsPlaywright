
import {test , Locator ,expect,Page } from '@playwright/test';

export class OrderAndOrderHistoryPage
{

    page : Page;

    myOrdersButton: Locator;
    OrderTable : Locator;
    rows : Locator;
    orderIdDetails : Locator;

    constructor(page: Page)   
    {
        this.page = page;
        this.myOrdersButton = page.locator("button[routerlink*='myorders']");
        this.OrderTable = page.locator("tbody");
        this.rows = page.locator("tbody tr");
        this.orderIdDetails = page.locator(".col-text");

    }

    async navigateToMyOrders() 
    {
        await this.myOrdersButton.click();
        await this.OrderTable.waitFor();
    }


    async searchOrderAndClick(orderId : any)
    {
            await this.OrderTable.waitFor();
         //   const rowsCount = await this.rows.count();
        for(let i=0; i<await this.rows.count(); ++i)
    {
        const rowOrderID = await this.rows.nth(i).locator("th").textContent();
        if(orderId.includes(rowOrderID))
        {
            await this.rows.nth(i).locator("button").first().click();
            break;
        }
    }
    }

    async getOrderID()
    {
        return await this.orderIdDetails.textContent();
    }
}

module.exports = {OrderAndOrderHistoryPage};