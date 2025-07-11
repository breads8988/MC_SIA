Feature: Dashboard Function
    Background:
        Given Given I login as "bo"
        
    @smoke00  @regression @dashboard
    Scenario: Verify status card on dashboard page by default
        Given I am on the dashboard page
        Then I verify the status card
            | Card Name               | Status  |
            | Elements                | visible |
            | Forms                   | visible |
            | Alerts, Frame & Windows | visible |
            | Widgets                 | visible |
            | Interactions            | visible |
            | Book Store Application  | visible |