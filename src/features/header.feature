Feature: Header or top navigation page

    @smoke  @regression @header
    Scenario Outline: Verify user menu based on role
        Given I login as "<role>"
        When I open the user dropdown menu
        Then I verify user menu option
            | Option              | Status               |
            | User Activity Logs  | <activity>           |
            | User Security Logs  | <security>           |
            | AI Integration Logs | <ai-logs>            |
            | User Management     | <user-management>    |
            | Station Management  | <station-management> |
            | Log Out             | <logout>             |
        Examples:
            | role  | activity  | security  | ai-logs   | user-management | station-management | logout  |
            | admin | visible   | visible   | visible   | visible         | visible            | visible |
            | bo    | visible   | visible   | invisible | visible         | invisible          | visible |
            | staff | invisible | invisible | invisible | invisible       | invisible          | visible |