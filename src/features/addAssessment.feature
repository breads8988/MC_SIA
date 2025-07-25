Feature: Add assessment

    @assessment
    Scenario Outline: Clarify AI tab 
        Given I login as "<role>"
        When I go to claimnumber "QAQAQ21070"
        And Clarify AI tab is "AI" and status is "<AI status>"
        When I click "Add assessment part"
        When Add Damage 
        |Damage Area          |Damage Issue|Confidence|Treatment        |
        |Body                 |Crack       |60        |Unrepairable     |
        # |Combi lock           |Dented      |70        |Repairable       |   
        # |Retractable handle.  |Fixed handle|80        |Wear and tear    |
        Examples:
            | role  | AI status |
            | admin | visible   |
            # | bo    | visible   |
            # | staff | visible   |