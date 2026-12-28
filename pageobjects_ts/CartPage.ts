
import {test , Locator ,expect,Page } from '@playwright/test';

export class CartPage
{

    cartProducts : Locator;
    productText : Locator;
    cart : Locator;
    orders : Locator;
    checkout : Locator;
    page : Page;
    

    constructor(page : Page)
    {
        this.page = page;
        this.cartProducts =this.page.locator("div li").first();
        this.productText = page.locator('.card-body b');
        this.cart = page.locator("[routerlink*='cart']");
        this.orders = page.locator("button[routerlink*='myorders']");
        this.checkout = page.locator("text=Checkout");
        
    }   

   async VerifyProductInCart(productName:String)
   {
    
    await this.cartProducts.waitFor(); // waited to load the cart page and then checked the product is present in the cart or not
    const bool =await this.getProductLocator(productName).isVisible() // is visible autowaits is not supported in playwright thsts why we write above line 
    expect(bool).toBeTruthy();
   }

   async Checkout ()
   {
        await this.checkout.click();
   }

    getProductLocator(productName:String)
    {
        return this.page.locator(`h3:has-text('${productName}')`);
    }

}

module.exports = {CartPage};