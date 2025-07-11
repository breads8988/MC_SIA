Feature: Test Login Logout Function

    Scenario Outline: Verify login with invalid credentials
        Given I am on the dashboard page
        When I enter "<email>" into the "Email Address" field
        And I enter "<password>" into the "Password" field
        And I click the "Log in" button
        Then The alert "The E-mail or password you entered is incorrect." message is "visible"
    Examples:
        | email                | password |
        |                      |          |
        | hunghq8988@gmail.com |          |
        |                      | abc      |
        | hunghq8988@gmail.com | abc      |

    @login
    Scenario Outline: Verify login with valid credentials
        Given I login as "<role>"
    Examples:
        | role  |
        | admin |
        | bo    |
        | staff |