Feature: Ecommerce validations
    @Regression  
    Scenario: Placing the order
        Given a login to Ecommerce application with "sagar.las@gmail.com" and "Sagar@2301"
        When Add "ZARA COAT 3" to Cart
        Then Verify "ZARA COAT 3" is displayed in the Cart
        When Enter valid details and Place the order 
        Then Verify order is present in OrderHistory


         @Validation
    Scenario Outline: Placing the order
        Given a login to Ecommerce2 application with "<username>" and "<password>"
        Then Verify Error message is displayed

        Examples:
            | username             | password   |
            | sagar.las@gmail.com  | Sagar@2301 |
            | hello@123            | Iam@123    |




    