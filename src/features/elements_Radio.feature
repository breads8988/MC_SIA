Feature: Elements Radio Function

    Background:
        Given I am on the dashboard page
        When I select the "Elements" card

    @smoke  @regression @radio
    Scenario: Verify Radio button on 'Elements' page by default
        When I select the "Radio Button" option
        Then I verify radio button
            | Field Name            | Value      | Status    |
            | Do you like the site? | Yes        | unchecked |
            | Do you like the site? | Impressive | unchecked |
            | Do you like the site? | No         | disabled  |

    @radio1
    Scenario: Verify confirmation message when user selects a radio option
        When I select the "Radio Button" option
        When I choose the "<option>" option under the "Do you like the site?" radio button
        Then I should see "<message>" as the confirmation message
        Examples:
            | option     | message                      |
            | Yes        | You have selected Yes        |
            | Impressive | You have selected Impressive |