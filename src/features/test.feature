Feature: Test Common Function

    # @smoke00  @regression
    # Scenario: Verify common function
    #     Given I test Utils

    @session
    Scenario: Verify admin role
        #Given I login as "admin"
        Given I login as "bo"
        #Given I login as "staff"

    @api
    Scenario: Verify API response
        Given I create a new claim without auth
        Then I should get Unauthorized error
        Then The response status error should be 401

    @api
    Scenario: Verify API response
        Given I create a new claim successfully
        Then The response status should be 200
