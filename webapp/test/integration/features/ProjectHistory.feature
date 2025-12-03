Feature: Retrofit Project History (change tracking) feature

    @CALMBUILDPRODUCTBACKLOG-87109
    Scenario: History: check table columns, table content, and filter
        Given I open the application        
        When I click the line with title 'CN Test project 1' and target system 'I19.100' from list table in the project list page
        Then I should see the project detail page
        When I click history button
        Then I should see the history table with columns
            | Change Type |
            | Changed On  |
            | Changed By  |
            | Entity      |
            | ID          |
            | Field       |
            | New Value   |
            | Old Value   |
        Then I should see the history table with data
            | modificationText | createdBy    | targetEntityText  | targetIdentifier | attributeText                        | valueChangedTo       | valueChangedFrom |
            | Edit             | test@sap.com | Default Transport |                  | Default Target Customizing Transport | MW5K925512           | MW5K925511       |
            | Edit             | test@sap.com | Default Transport |                  | Default Target Workbench Transport   | MW5K925514           | MW5K925513       |
            | Edit             | test@sap.com | Default Feature   |                  | Default Target Feature               | 9-788                | 9-789            |
            | Edit             | test@sap.com | Retrofit Item     | SRC0000024       | Target Transport                     | MW5K925512           | MW5K925511       |
            | Edit             | test@sap.com | Retrofit Item     | SRC0000024       | Status                               | Manually Retrofitted | Open             |
        And I click adapt filters button
        Then I could see '2' columns from button adapt filters
                 