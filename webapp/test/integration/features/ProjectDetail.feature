Feature: Retrofit Project Detail feature

    @CALMBUILDPRODUCTBACKLOG-87724
    @CALMBUILDPRODUCTBACKLOG-83122
    Scenario: Navigate from Project List then normal check
        Given I open the application
        Then I should see the project list page with the table contents
            | projectName                             | targetTenant | openRetrofitCount |
            | CN Test project 1                       | O13.100      | 10                |
            | CN Test project 1                       | I19.100      | 5                 |
            | CN Test project 2                       | I19.200      | 100               |
            | Start Retrofit Test Source Project      | II20.300     | 9                 |
            | Regenerate Retrofit Test Source Project | O11.300      | 8                 |
            | Test Edit not allowed Project           | I18.101      | 6                 |
        When I click the line with title 'CN Test project 1' and target system 'O13.100' from list table in the project list page
        Then I should see the project detail page
        Then I should see the project detail page with header data
            | pageTitle            | sourceProjectName | targetProjectName        | targetTenant |
            | Retrofit per Project | CN Test project 1 | CN Test Target project 1 | O13.100      |
        Then I should see the Default Retrofit Targets Section with data
            | targetFeatureTitle               | workbenchTransport | customizingTransport | targetFeatureStatusText | targetFeatureStatusState | workbenchTransportStatusText | workbenchTransportStatusState | customizingTransportStatusText | customizingTransportStatusState |
            | CN Test Default Target Feature 1 | TEST000001         | TEST00000A           | In Implementation       | Information              | Modifiable                   | Information                   | Modifiable                     | Information                     |
        Then I should see the Items table with data
            | sourceTransportId | sourceTransportFeatureTitle    | targetTransportId | targetTransportFeatureTitle    | category | sequenceDependency | status                     |
            | SRC0000001        | source tr feature test title 1 | TAR000001         | target tr feature test title 1 | Manual   |                    | Waiting for Categorization |
            | SRC0000002        | source tr feature test title 2 | TAR000002         | target tr feature test title 2 | Manual   |                    | Waiting for Categorization |
            | SRC0000003        | source tr feature test title 3 | TAR000003         | target tr feature test title 3 | Manual   |                    | Waiting for Categorization |
        Then I should see the Items table contents with Type
            | sourceTransportId | targetTransportId | sourceTransportIdType | sourceTransportFeatureTitle | targetTransportIdType               | targetTransportFeatureTitle | category   | sequenceDependency | status             | categoryState | statusState |
            | SRC0000001        | TAR000001         | sap.m.VBox            | sap.m.Link                  | sap.fe.macros.controls.FieldWrapper | sap.m.VBox                  | sap.m.HBox |                    | sap.m.ObjectStatus | Error         | None        |
            | SRC0000002        | TAR000002         | sap.m.VBox            | sap.m.Link                  | sap.fe.macros.controls.FieldWrapper | sap.m.VBox                  | sap.m.HBox |                    | sap.m.ObjectStatus | Error         | None        |
            | SRC0000003        | TAR000003         | sap.m.VBox            | sap.m.Link                  | sap.fe.macros.controls.FieldWrapper | sap.m.VBox                  | sap.m.HBox |                    | sap.m.ObjectStatus | Error         | None        |

    @CALMBUILDPRODUCTBACKLOG-87724
    @CALMBUILDPRODUCTBACKLOG-83122
    Scenario: Check the error message when default target feature is deployed or transport is released
        Given I open the application
        Then I should see the project list page with the table contents
            | projectName                             | targetTenant | openRetrofitCount |
            | CN Test project 1                       | O13.100      | 10                |
            | CN Test project 1                       | I19.100      | 5                 |
            | CN Test project 2                       | I19.200      | 100               |
            | Start Retrofit Test Source Project      | II20.300     | 9                 |
            | Regenerate Retrofit Test Source Project | O11.300      | 8                 |
            | Test Edit not allowed Project           | I18.101      | 6                 |
        When I click the line with title 'CN Test project 1' and target system 'I19.100' from list table in the project list page
        Then I should see the project detail page
        Then I should see the Default Retrofit Targets Section with data
            | targetFeatureTitle               | workbenchTransport | customizingTransport | targetFeatureStatusText | targetFeatureStatusState | workbenchTransportStatusText | workbenchTransportStatusState | customizingTransportStatusText | customizingTransportStatusState |
            | CN Test Default Target Feature 1 | TEST000003         | TEST000004           | In Implementation       | Information              | Released                     | Error                         | Modifiable                     | Information                     |
        Then I should see the message strip with error message 'You cannot use released transports or deployed features for retrofits.'

    @CALMBUILDPRODUCTBACKLOG-89411
    @CALMBUILDPRODUCTBACKLOG-87034
    Scenario: Check the information message when default target feature/transport is not maintained
        Given I open the application
        Then I should see the project list page with the table contents
            | projectName                             | targetTenant | openRetrofitCount |
            | CN Test project 1                       | O13.100      | 10                |
            | CN Test project 1                       | I19.100      | 5                 |
            | CN Test project 2                       | I19.200      | 100               |
            | Start Retrofit Test Source Project      | II20.300     | 9                 |
            | Regenerate Retrofit Test Source Project | O11.300      | 8                 |
            | Test Edit not allowed Project           | I18.101      | 6                 |
        When I click the line with title 'Start Retrofit Test Source Project' and target system 'II20.300' from list table in the project list page
        Then I should see the message strip with error message 'Select a default feature and transports to fill out the retrofit targets automatically.'

    @CALMBUILDPRODUCTBACKLOG-89411
    @CALMBUILDPRODUCTBACKLOG-87034
    Scenario: Check the edit mode: the elements editable or not in Project Detail page
        Given I open the application
        When I click the line with title 'Start Retrofit Test Source Project' and target system 'II20.300' from list table in the project list page
        Given I press Edit button in project detail page
        Then I should see the Default Retrofit feature with edit mode and I check the value help dialog for Default Feature
        Then I should see the Default workbench transport with edit mode and I check the value help dialog for Default Workbench Transport
        Then I should see the Default customizing transport with edit mode and I check the value help dialog for Default Customizing Transport
        Then I should see the target transport for source transport 'SRC0000027' in header is with edit mode
        Then I should see the target transport for source transport 'SRC0000027' in header is editable with value help icon
        Then I should see the target transport for source transport 'SRC0000028' in header is with edit mode
        Then I should see the target transport for source transport 'SRC0000028' in header is editable with value help icon
        Then I should see the target transport for source transport 'SRC0000031' in header is with display mode
        Given I press Save button in project detail page
        Then I should see the target transport for source transport 'SRC0000027' in header is with display mode
        Then I should see the target transport for source transport 'SRC0000028' in header is with display mode
        Then I should see the target transport for source transport 'SRC0000031' in header is with display mode


    @CALMBUILDPRODUCTBACKLOG-89411
    @CALMBUILDPRODUCTBACKLOG-87034
    @CALMBUILDPRODUCTBACKLOG-83661
    Scenario: Check the edit mode: the correct value is set in value help list in Project Detail page
        Given I open the application
        When I click the line with title 'Start Retrofit Test Source Project' and target system 'II20.300' from list table in the project list page
        Given I press Edit button in project detail page
        Then I set valid value 'CT0001' for the Default customizing transport
        Then I check Default customizing transport state 'None'
        Given I press Save button in project detail page
        Then I should see the popup with title 'Information'
        And I click the OK button in popup
        Then I check Default customizing transport value 'CT0001'
        Then I click the Button 'Finished (0)'

    @CALMBUILDPRODUCTBACKLOG-83661
    Scenario: Check Save button in different scenarios in Project Detail page
        Given I open the application
        When I click the line with title 'Start Retrofit Test Source Project' and target system 'II20.300' from list table in the project list page
        Given I press Edit button in project detail page
        Then I set valid value 'CT0002' for the Default customizing transport
        And I press Save button in project detail page
        Then I should see the popup with title 'Information'
        And I click the OK button in popup
        Then I check Default customizing transport value 'CT0002'
        Given I press Edit button in project detail page
        And I set valid value 'CT0003' for the Default customizing transport
        And I press Save button in project detail page
        Then I should see the popup with title 'Information'
        And I click the OK button in popup
        Then I check Default customizing transport value 'CT0003'
        Given I press Edit button in project detail page
        And I set valid value '' for the Default customizing transport
        And I press Save button in project detail page
        Then I check Default customizing transport value ''

    @CALMBUILDPRODUCTBACKLOG-89411
    @CALMBUILDPRODUCTBACKLOG-87034
    Scenario: Check the edit mode: the non-existing value (not in scope of value help) is set with Error State in Project Detail page
        Given I open the application
        When I click the line with title 'Start Retrofit Test Source Project' and target system 'II20.300' from list table in the project list page
        Given I press Edit button in project detail page
        When I set not existing value 'NoExistCT999' for the Default customizing transport
        Then I check Default customizing transport state 'Error'
        Given I press Cancel button in project detail page


    @CALMBUILDPRODUCTBACKLOG-87724
    @CALMBUILDPRODUCTBACKLOG-83122
    Scenario: Check the columns hidden by default and display the hidden columns after clicking the column setting
        Given I open the application
        Then I should see the project list page with the table contents
            | projectName                             | targetTenant | openRetrofitCount |
            | CN Test project 1                       | O13.100      | 10                |
            | CN Test project 1                       | I19.100      | 5                 |
            | CN Test project 2                       | I19.200      | 100               |
            | Start Retrofit Test Source Project      | II20.300     | 9                 |
            | Regenerate Retrofit Test Source Project | O11.300      | 8                 |
            | Test Edit not allowed Project           | I18.101      | 6                 |
        When I click the line with title 'CN Test project 1' and target system 'O13.100' from list table in the project list page
        Then I should see the project detail page
        When I reset columns settings
        Then I should see the Items table with columns
            | Source Transport / Type |
            | Source Feature          |
            | Target Transport        |
            | Target Feature          |
            | Category                |
            | Sequence Dependency     |
            | Status                  |
        When I add the columns
            | Source Description |
            | Source System      |
            | Target Description |
        Then I should see the Items table with columns
            | Source Transport / Type |
            | Source Feature          |
            | Target Transport        |
            | Target Feature          |
            | Category                |
            | Sequence Dependency     |
            | Status                  |
            | Source Description      |
            | Source System           |
            | Target Description      |
        Then I remove the columns
            | Source Description |
            | Source System      |
            | Target Description |

    @CALMBUILDPRODUCTBACKLOG-87724
    @CALMBUILDPRODUCTBACKLOG-83122
    Scenario: Check search in items table
        Given I open the application
        Then I should see the project list page with the table contents
            | projectName                             | targetTenant | openRetrofitCount |
            | CN Test project 1                       | O13.100      | 10                |
            | CN Test project 1                       | I19.100      | 5                 |
            | CN Test project 2                       | I19.200      | 100               |
            | Start Retrofit Test Source Project      | II20.300     | 9                 |
            | Regenerate Retrofit Test Source Project | O11.300      | 8                 |
            | Test Edit not allowed Project           | I18.101      | 6                 |
        When I click the line with title 'CN Test project 1' and target system 'O13.100' from list table in the project list page
        Then I should see the project detail page
        When I search 'Workbench' in the Items table
        Then I should see the Items table with data
            | sourceTransportId | sourceTransportFeatureTitle    | targetTransportId | targetTransportFeatureTitle    | category | sequenceDependency | status                     |
            | SRC0000001        | source tr feature test title 1 | TAR000001         | target tr feature test title 1 | Manual   |                    | Waiting for Categorization |
            | SRC0000003        | source tr feature test title 3 | TAR000003         | target tr feature test title 3 | Manual   |                    | Waiting for Categorization |

        When I search 'TAR000002' in the Items table
        Then I should see the Items table with data
            | sourceTransportId | sourceTransportFeatureTitle    | targetTransportId | targetTransportFeatureTitle    | category | sequenceDependency | status                     |
            | SRC0000002        | source tr feature test title 2 | TAR000002         | target tr feature test title 2 | Manual   |                    | Waiting for Categorization |
        When I search 'TAR000004' in the Items table
        Then I should see the Items table with '0' lines

    @CALMBUILDPRODUCTBACKLOG-87724
    @CALMBUILDPRODUCTBACKLOG-83122
    Scenario: Check Items table with more entries
        Given I open the application
        Then I should see the project list page with the table contents
            | projectName                             | targetTenant | openRetrofitCount |
            | CN Test project 1                       | O13.100      | 10                |
            | CN Test project 1                       | I19.100      | 5                 |
            | CN Test project 2                       | I19.200      | 100               |
            | Start Retrofit Test Source Project      | II20.300     | 9                 |
            | Regenerate Retrofit Test Source Project | O11.300      | 8                 |
            | Test Edit not allowed Project           | I18.101      | 6                 |
        When I click the line '3' from list table in the project list page
        Then I should see the project detail page
        Then I should see the Items table with '20' lines

    @CALMBUILDPRODUCTBACKLOG-83415
    @CALMBUILDPRODUCTBACKLOG-83425
    Scenario: Create feature and create transport
        Given I open the application
        Then I should see the project list page with the table contents
            | projectName                             | targetTenant | openRetrofitCount |
            | CN Test project 1                       | O13.100      | 10                |
            | CN Test project 1                       | I19.100      | 5                 |
            | CN Test project 2                       | I19.200      | 100               |
            | Start Retrofit Test Source Project      | II20.300     | 9                 |
            | Regenerate Retrofit Test Source Project | O11.300      | 8                 |
            | Test Edit not allowed Project           | I18.101      | 6                 |
        When I click the line with title 'CN Test project 1' and target system 'O13.100' from list table in the project list page
        Then I should see the project detail page
        When I click create button
        And Select 'Feature' to do creation
        Then I should see the popup with title 'Feature'
        Then I click 'Cancel' button and close the feature popup
        When I click create button
        And Select 'Feature' to do creation
        Then I should see the popup with title 'Feature'
        When I click 'OK' button and close the feature popup
        When I click create button
        And Select 'Transport' to do creation
        Then I should see the popup with title 'Transport'
        Then I click 'Cancel' button and close the transport popup
        When I click create button
        And Select 'Transport' to do creation
        Then I should see the popup with title 'Transport'
        When I click 'OK' button and close the transport popup

    # @CALMBUILDPRODUCTBACKLOG-83425
    # Scenario: Check create transport
    #     Given I open the application
    #     Then I should see the project list page with the table contents
    #         | projectName                             | targetTenant | openRetrofitCount |
    #         | CN Test project 1                       | O13.100      | 10                |
    #         | CN Test project 1                       | I19.100      | 5                 |
    #         | CN Test project 2                       | I19.200      | 100               |
    #         | Start Retrofit Test Source Project      | II20.300     | 9                 |
    #         | Regenerate Retrofit Test Source Project | O11.300      | 8                 |
    #         | Test Edit not allowed Project           | I18.101      | 6                 |
    #     When I click the line with title 'CN Test project 1' and target system 'O13.100' from list table in the project list page
    #     Then I should see the project detail page
    #     When I click create button
    #     And Select 'Transport' to do creation
    #     Then I should see the popup with title 'Transport'
    #     Then I click 'Cancel' button and close the transport popup
    #     When I click create button
    #     And Select 'Transport' to do creation
    #     Then I should see the popup with title 'Transport'
    #     When I click 'OK' button and close the transport popup

    @CALMBUILDPRODUCTBACKLOG-88987
    Scenario: Check create transport when createPending status exists
        Given I open the application
        Then I should see the project list page with the table contents
            | projectName                             | targetTenant | openRetrofitCount |
            | CN Test project 1                       | O13.100      | 10                |
            | CN Test project 1                       | I19.100      | 5                 |
            | CN Test project 2                       | I19.200      | 100               |
            | Start Retrofit Test Source Project      | II20.300     | 9                 |
            | Regenerate Retrofit Test Source Project | O11.300      | 8                 |
            | Test Edit not allowed Project           | I18.101      | 6                 |
        And I click the line '3' from list table in the project list page
        Then I should see the project detail page
        When I click create button
        And Select 'Transport' to do creation
        Then I should see the popup with title 'Information'

    @CALMBUILDPRODUCTBACKLOG-83641
    Scenario: Check start retrofit action
        Given I open the application
        Then I should see the project list page with the table contents
            | projectName                             | targetTenant | openRetrofitCount |
            | CN Test project 1                       | O13.100      | 10                |
            | CN Test project 1                       | I19.100      | 5                 |
            | CN Test project 2                       | I19.200      | 100               |
            | Start Retrofit Test Source Project      | II20.300     | 9                 |
            | Regenerate Retrofit Test Source Project | O11.300      | 8                 |
            | Test Edit not allowed Project           | I18.101      | 6                 |
        When I click the line with title 'Start Retrofit Test Source Project' and target system 'II20.300' from list table in the project list page
        Then I should see the project detail page
        When I select the line '1' from Items table in the project detail page
        Then I see the action 'Start Retrofit' is enabled
        When I unselect the line '1' from Items table in the project detail page
        And I select the line '2' from Items table in the project detail page
        Then I see the action 'Start Retrofit' is enabled
        When I unselect the line '2' from Items table in the project detail page
        And I select the line '3' from Items table in the project detail page
        Then I see the action 'Start Retrofit' is disabled
        When I unselect the line '3' from Items table in the project detail page
        And I select the line '4' from Items table in the project detail page
        Then I see the action 'Start Retrofit' is disabled
        When I unselect the line '4' from Items table in the project detail page
        And I select the line '5' from Items table in the project detail page
        Then I see the action 'Start Retrofit' is disabled
        When I unselect the line '5' from Items table in the project detail page
        And I select the line '6' from Items table in the project detail page
        Then I see the action 'Start Retrofit' is disabled
        When I unselect the line '6' from Items table in the project detail page
        And I select the line '7' from Items table in the project detail page
        Then I see the action 'Start Retrofit' is disabled
        When I unselect the line '7' from Items table in the project detail page
        And I select the line '8' from Items table in the project detail page
        Then I see the action 'Start Retrofit' is enabled

    @CALMBUILDPRODUCTBACKLOG-88997
    Scenario: Regenerate Retrofit Data
        Given I open the application
        Then I should see the project list page with the table contents
            | projectName                             | targetTenant | openRetrofitCount |
            | CN Test project 1                       | O13.100      | 10                |
            | CN Test project 1                       | I19.100      | 5                 |
            | CN Test project 2                       | I19.200      | 100               |
            | Start Retrofit Test Source Project      | II20.300     | 9                 |
            | Regenerate Retrofit Test Source Project | O11.300      | 8                 |
            | Test Edit not allowed Project           | I18.101      | 6                 |
        When I click the line with title 'Regenerate Retrofit Test Source Project' and target system 'O11.300' from list table in the project list page
        Then I should see the project detail page
        When I select the line '1' from Items table in the project detail page
        Then I see the action 'Regenerate Retrofit' is disabled
        When I unselect the line '1' from Items table in the project detail page
        And I select the line '2' from Items table in the project detail page
        Then I see the action 'Regenerate Retrofit' is disabled
        When I unselect the line '2' from Items table in the project detail page
        And I select the line '3' from Items table in the project detail page
        Then I see the action 'Regenerate Retrofit' is enabled
        When I unselect the line '3' from Items table in the project detail page
        And I select the line '4' from Items table in the project detail page
        Then I see the action 'Regenerate Retrofit' is disabled
        When I unselect the line '4' from Items table in the project detail page
        And I select the line '5' from Items table in the project detail page
        Then I see the action 'Regenerate Retrofit' is enabled
        When I unselect the line '5' from Items table in the project detail page
        And I select the line '6' from Items table in the project detail page
        Then I see the action 'Regenerate Retrofit' is disabled
        When I unselect the line '6' from Items table in the project detail page
        And I select the line '7' from Items table in the project detail page
        Then I see the action 'Regenerate Retrofit' is disabled
        When I unselect the line '7' from Items table in the project detail page
        And I select the line '8' from Items table in the project detail page
        Then I see the action 'Regenerate Retrofit' is disabled

    @CALMBUILDPRODUCTBACKLOG-90622
    Scenario: Navigate to Retrofit with Project with single Tenant
        Given I navigate to retrofit with project with single tenant
        Then I should see the project detail page

    @CALMBUILDPRODUCTBACKLOG-87109
    Scenario: History : check filter
        Given I open the application
        Then I should see the project list page with the table contents
            | projectName                             | targetTenant | openRetrofitCount |
            | CN Test project 1                       | O13.100      | 10                |
            | CN Test project 1                       | I19.100      | 5                 |
            | CN Test project 2                       | I19.200      | 100               |
            | Start Retrofit Test Source Project      | II20.300     | 9                 |
            | Regenerate Retrofit Test Source Project | O11.300      | 8                 |
            | Test Edit not allowed Project           | I18.101      | 6                 |
        When I click the line with title 'CN Test project 1' and target system 'I19.100' from list table in the project list page
        Then I should see the project detail page
        When I click history button
        And I click adapt filters button
        Then I could see '2' columns from button adapt filters

    @CALMBUILDPRODUCTBACKLOG-87109
    Scenario: History : check table columns
        Given I open the application
        Then I should see the project list page with the table contents
            | projectName                             | targetTenant | openRetrofitCount |
            | CN Test project 1                       | O13.100      | 10                |
            | CN Test project 1                       | I19.100      | 5                 |
            | CN Test project 2                       | I19.200      | 100               |
            | Start Retrofit Test Source Project      | II20.300     | 9                 |
            | Regenerate Retrofit Test Source Project | O11.300      | 8                 |
            | Test Edit not allowed Project           | I18.101      | 6                 |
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

    @CALMBUILDPRODUCTBACKLOG-87109
    Scenario: History : check table content
        Given I open the application
        Then I should see the project list page with the table contents
            | projectName                             | targetTenant | openRetrofitCount |
            | CN Test project 1                       | O13.100      | 10                |
            | CN Test project 1                       | I19.100      | 5                 |
            | CN Test project 2                       | I19.200      | 100               |
            | Start Retrofit Test Source Project      | II20.300     | 9                 |
            | Regenerate Retrofit Test Source Project | O11.300      | 8                 |
            | Test Edit not allowed Project           | I18.101      | 6                 |
        When I click the line with title 'CN Test project 1' and target system 'I19.100' from list table in the project list page
        Then I should see the project detail page
        When I click history button
        Then I should see the history table with data
            | modificationText | createdBy    | targetEntityText  | targetIdentifier | attributeText                        | valueChangedTo       | valueChangedFrom |
            | Edit             | test@sap.com | Default Transport |                  | Default Target Customizing Transport | MW5K925512           | MW5K925511       |
            | Edit             | test@sap.com | Default Transport |                  | Default Target Workbench Transport   | MW5K925514           | MW5K925513       |
            | Edit             | test@sap.com | Default Feature   |                  | Default Target Feature               | 9-788                | 9-789            |
            | Edit             | test@sap.com | Retrofit Item     | SRC0000024       | Target Transport                     | MW5K925512           | MW5K925511       |
            | Edit             | test@sap.com | Retrofit Item     | SRC0000024       | Status                               | Manually Retrofitted | Open             |
        Then I close the history popup

    @CALMBUILDPRODUCTBACKLOG-83661
    Scenario: Check content switch and filter of retrofit head data
        Given I open the application
        Then I should see the project list page with the table contents
            | projectName                             | targetTenant | openRetrofitCount |
            | CN Test project 1                       | O13.100      | 10                |
            | CN Test project 1                       | I19.100      | 5                 |
            | CN Test project 2                       | I19.200      | 100               |
            | Start Retrofit Test Source Project      | II20.300     | 9                 |
            | Regenerate Retrofit Test Source Project | O11.300      | 8                 |
            | Test Edit not allowed Project           | I18.101      | 6                 |
        When I click the line with title 'CN Test project 1' and target system 'I19.100' from list table in the project list page
        Then I should see the project detail page
        Then I should see three Segmented Buttons with counts in the retrofit head data section
            | All (3)             |
            | To Be Processed (3) |
            | Finished (0)        |
        When I click the Button 'To Be Processed (3)'
        Then I should see the Items table with data
            | sourceTransportId | sourceTransportFeatureTitle    | targetTransportId | targetTransportFeatureTitle    | category  | sequenceDependency | status           |
            | SRC0000024        | source tr feature test title 1 | TAR000001         | target tr feature test title 1 | Manual    |                    | Open             |
            | SRC0000025        | source tr feature test title 1 | TAR000001         | target tr feature test title 1 | Automatic | SRC0000024         | Open             |
            | SRC0000026        | source tr feature test title 1 | TAR000001         | target tr feature test title 1 | Manual    |                    | Retrofit Started |
            | SRC0000026        | source tr feature test title 1 | TAR000001         | target tr feature test title 1 | Automatic |                    | Retrofit Started |
        When I click the Button 'Finished (0)'
        Then I should see the Items table with '0' lines
        When I click the Button 'All (3)'
        And I filter retrofit status 'Open'
        And I confirm filter retrofit status
        Then I should see the Items table with '2' lines
        Then I should see the Items table with data
            | sourceTransportId | sourceTransportFeatureTitle    | targetTransportId | targetTransportFeatureTitle    | category  | sequenceDependency | status |
            | SRC0000024        | source tr feature test title 1 | TAR000001         | target tr feature test title 1 | Manual    |                    | Open   |
            | SRC0000025        | source tr feature test title 1 | TAR000001         | target tr feature test title 1 | Automatic | SRC0000024         | Open   |
        When I clear filter retrofit status
        Then I should see the Items table with data
            | sourceTransportId | sourceTransportFeatureTitle    | targetTransportId | targetTransportFeatureTitle    | category  | sequenceDependency | status           |
            | SRC0000024        | source tr feature test title 1 | TAR000001         | target tr feature test title 1 | Manual    |                    | Open             |
            | SRC0000025        | source tr feature test title 1 | TAR000001         | target tr feature test title 1 | Automatic | SRC0000024         | Open             |
            | SRC0000026        | source tr feature test title 1 | TAR000001         | target tr feature test title 1 | Manual    |                    | Retrofit Started |
            | SRC0000026        | source tr feature test title 1 | TAR000001         | target tr feature test title 1 | Automatic |                    | Retrofit Started |
