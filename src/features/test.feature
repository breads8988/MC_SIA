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
    Scenario: Verify API response with dynamic payload
        Given I build "claim" payload
        When I create a new "claim" without auth
        Then I should get Unauthorized error
        Then The response status error should be '401'

    @api
    Scenario: Verify API response with default payload
        When I create a new "claim" without auth
        Then I should get Unauthorized error
        Then The response status error should be '401'

    @api
    Scenario Outline: Verify API response with data table payload
        Given I build "claim" payload with:
            | bag_tags     | <bag_tags>     |
            | world_tracer | <world_tracer> |
        When I create a new "claim" without auth
        Then I should get Unauthorized error
        Then The response status error should be '401'
        Examples:
            | bag_tags | world_tracer |
            | QA160501 | QAQAQ12345   |
            | QA160501 | QAQAQ54321   |

    @api1
    Scenario: Verify API response
        Given I create a new "claim" successfully
        Then The response status should be '200'
        Then The response field "cases[0].bag_tag" should be "QA180700"
        Then The response should contain:
            | cases[0].bag_tag           | QA180700   |
            | cases[0].world_tracer      | QAQAQ18070 |
            | cases[0].world_tracer_date | 2025-03-28 |

    @api
    Scenario: Verify API response with dynamic payload
        Given I build "claim" payload
        When I create a new "claim" without auth
        Then I should get Unauthorized error
        Then The response status error should be '401'