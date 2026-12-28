
import { expect, type Locator, type Page } from '@playwright/test';

function add (a:number,b:number):number
{
    return a+b;
}

//add(5,"6"); // this will give error because we are trying to add number and string.

add(5,6); // this will work because we are adding two numbers.


let user : {name:string,age:number} = {name : "Bob" ,age :34};
//user.location = "PUNE" // this will give error where in JS it will work
 

//Classes
class CartPage

{
    page:Page;
    cartProducts:Locator;
    constructor(page:any)
    {
        this.page = page;
        this.cartProducts =this.page.locator("div li").first();
        this.productText = page.locator('.card-body b');
        this.cart = page.locator("[routerlink*='cart']");
        this.orders = page
        this.checkout = page.locator("text=Checkout");
        
    }  
}

