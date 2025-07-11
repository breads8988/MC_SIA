Feature: Dashboard Function
    Background:

    @smoke  @regression
    Scenario: Verify dropdown attribute option
        Given I login as "bo"
        When I open the dropdown menu
        Then I verify dropdown option
            | Option           |
            | Select a keyword |
            | Bag Tag No.      |
            | WorldTracer No.  |
            | AI Treatment     |
            | AI Status        |
            | V Treatment      |
            | V Status         |

    @dashboard
    Scenario: I select dropdown option
        Given I login as "bo"
        #When I open the dropdown menu
        And I select dropdown "Bag Tag No." option