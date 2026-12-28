
import {LoginPage} from './LoginPage';
import { DashboardPage } from './DashboardPage';
import {CartPage} from './CartPage';
import { OrderReviewPage } from './OrderReviewPage';
import { OrderAndOrderHistoryPage } from '../pageobjects/OrderAndOrderHistoryPage';

import {Page} from '@playwright/test';

export class POManager
{

    loginPage:LoginPage;
    dashboardPage : DashboardPage;
    cartPage : CartPage;
    orderReviewPage :  OrderReviewPage;
    orderAndOrderHistoryPage :  OrderAndOrderHistoryPage;
    page : Page;

    constructor(page:Page)   //(page:any)
    {
        this.page = page;
        this.loginPage = new LoginPage(this.page);
        this.dashboardPage = new DashboardPage(this.page);
        this.cartPage = new CartPage(this.page);
        this.orderReviewPage = new OrderReviewPage(this.page);
        this.orderAndOrderHistoryPage = new OrderAndOrderHistoryPage(this.page);
    }

    getLoginPage()
    {
        return this.loginPage;
    }

    getDashboardPage()
    {
        return this.dashboardPage;
    }

    getCartPage()
    {
        return this.cartPage;
    }

    getOrderReviewPage()
    {
        return this.orderReviewPage;
    }

    getOrderAndOrderHistoryPage()
    {
        return this.orderAndOrderHistoryPage;
    }
}



module.exports = {POManager};