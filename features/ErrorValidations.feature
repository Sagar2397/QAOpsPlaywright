Feature: Ecommerce validations
    @Validation
    Scenario Outline: Placing the order
        Given a login to Ecommerce2 application with "<username>" and "<password>"
        Then Verify Error message is displayed

        Examples:
            | username             | password   |
            | sagar.las@gmail.com  | Sagar@2301 |
            | hello@123            | Iam@123    |



    