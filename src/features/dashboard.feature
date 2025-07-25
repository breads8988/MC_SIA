Feature: Dashboard Function
    Background:
        Given I login as "bo"

    @smoke  @regression @dashboard
    Scenario: Verify dropdown attribute option
        When I open the "Filter Attribute" dropdown
        Then I verify option list in the "Filter Attribute" dropdown
            | Option           |
            | Select a keyword |
            | Bag Tag No.      |
            | WorldTracer No.  |
            | AI Treatment     |
            | AI Status        |
            | V Treatment      |
            | V Status         |

    @dashboard5
    Scenario: I select dropdown option
        Given I login as "bo"
        #When I open the dropdown menu
        And I select "Bag Tag No." option in the "Filter Attribute" dropdown
