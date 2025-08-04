Feature: Test Common Function
    @mcs  @regression
    Scenario: Verify Feature Access Status
        Given I login as "MCS_Admin"
        When I open the dropdown menu
        And I click the "Insurer" menu option
        And I open the "<insurer_name>" insurer details
        And I select "Feature Access"  option in left sidebar
        Then The settings for "<insurer_name>" should match expected state
        Examples:
            | insurer_name       |
            | QA UAT NEW         |
            | QA Test Automation |
