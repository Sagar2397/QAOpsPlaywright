const base = require('@playwright/test');


exports.customtest = base.test.extend(
    {
    testDataForOrder : 
    {
    username : "sagar.las@gmail.com",
    password : "Sagar@2301",
    productName : "ZARA COAT 3"
    }
})

