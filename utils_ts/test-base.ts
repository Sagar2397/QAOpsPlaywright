
import {test as baseTest} from '@playwright/test'

interface TestDataForOrder 
{
    username : string;
    password : string;
    productName : string;
}

export const customTest = baseTest.extend<{testDataForOrder :TestDataForOrder }>(
{
    testDataForOrder : 
    {
    username : "sagar.las@gmail.com",
    password : "Sagar@2301",
    productName : "ZARA COAT 3"
    }
})

