Feature: Retrofit Project Detail feature

    @CALMBUILDPRODUCTBACKLOG-87724
    Scenario: Navigate from Project List then normal check
        Given I open the application
        Then I should see the project list page with the table contents
            | projectName       | targetTenant | openRetrofitCount |
            | CN Test project 1 | O13.100      | 10                |
            | CN Test project 1 | I19.100      | 5                 |
            | CN Test project 2 | I19.200      | 100               |
        Given I click the line '1' from list table in the project list page
        Then I should see the project detail page
        Then I should see the project detail page with header data
            | pageTitle            | sourceProjectName | targetProjectName        | targetTenant |
            | Retrofit per Project | CN Test project 1 | CN Test Target project 1 | O13.100      |
        Then I should see the Default Retrofit Targets Section with data
            | targetFeatureTitle               | workbenchTransport | customizingTransport | targetFeatureStatusText | targetFeatureStatusState | workbenchTransportStatusText | workbenchTransportStatusState | customizingTransportStatusText | customizingTransportStatusState |
            | CN Test Default Target Feature 1 | TEST000001         | TEST000002           | In Implementation       | Information              | Modifiable                   | Information                   | Modifiable                     | Information                     |
        Then I should see the Items table with data
            | sourceTransportId | sourceTransportFeatureTitle    | targetTransportId | targetTransportFeatureTitle    | category | sequenceDependency | status                     |
            | SRC0000001        | source tr feature test title 1 | TAR000001         | target tr feature test title 1 | Manual   |                    | Waiting for Categorization |
            | SRC0000002        | source tr feature test title 2 | TAR000002         | target tr feature test title 2 | Manual   |                    | Waiting for Categorization |
            | SRC0000003        | source tr feature test title 3 | TAR000003         | target tr feature test title 3 | Manual   |                    | Waiting for Categorization |

    @CALMBUILDPRODUCTBACKLOG-87724
    Scenario: Check the error message when default target feature is deployed or transport is released
        Given I open the application
        Then I should see the project list page with the table contents
            | projectName       | targetTenant | openRetrofitCount |
            | CN Test project 1 | O13.100      | 10                |
            | CN Test project 1 | I19.100      | 5                 |
            | CN Test project 2 | I19.200      | 100               |
        Given I click the line '2' from list table in the project list page
        Then I should see the project detail page
        Then I should see the Default Retrofit Targets Section with data
            | targetFeatureTitle               | workbenchTransport | customizingTransport | targetFeatureStatusText | targetFeatureStatusState | workbenchTransportStatusText | workbenchTransportStatusState | customizingTransportStatusText | customizingTransportStatusState |
            | CN Test Default Target Feature 1 | TEST000003         | TEST000004           | In Implementation       | Information              | Released                     | Error                         | Modifiable                     | Information                     |
        Then I should see the message strip with error message 'You cannot use released transports or deployed features for retrofits.'

    @CALMBUILDPRODUCTBACKLOG-87724
    Scenario: Check the columns hidden by default and display the hidden columns after clicking the column setting
        Given I open the application
        Then I should see the project list page with the table contents
            | projectName       | targetTenant | openRetrofitCount |
            | CN Test project 1 | O13.100      | 10                |
            | CN Test project 1 | I19.100      | 5                 |
            | CN Test project 2 | I19.200      | 100               |
        Given I click the line '1' from list table in the project list page
        Then I should see the project detail page
        Then I should see the Items table with columns
            | Source Transport / Type |
            | Source Feature          |
            | Target Request          |
            | Target Feature          |
            | Category                |
            | Sequence Dependency     |
            | Status                  |
        Then I add the columns
            | Source Description |
            | Source System      |
            | Target Description |
        Then I should see the Items table with columns
            | Source Transport / Type |
            | Source Feature          |
            | Target Request          |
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
    Scenario: Check search in items table
        Given I open the application
        Then I should see the project list page with the table contents
            | projectName       | targetTenant | openRetrofitCount |
            | CN Test project 1 | O13.100      | 10                |
            | CN Test project 1 | I19.100      | 5                 |
            | CN Test project 2 | I19.200      | 100               |
        Given I click the line '1' from list table in the project list page
        Then I should see the project detail page
        Then I search 'Workbench' in the Items table
        Then I should see the Items table with data
            | sourceTransportId | sourceTransportFeatureTitle    | targetTransportId | targetTransportFeatureTitle    | category | sequenceDependency | status                     |
            | SRC0000001        | source tr feature test title 1 | TAR000001         | target tr feature test title 1 | Manual   |                    | Waiting for Categorization |
            | SRC0000003        | source tr feature test title 3 | TAR000003         | target tr feature test title 3 | Manual   |                    | Waiting for Categorization |
        Then I search 'TAR000002' in the Items table
        Then I should see the Items table with data
            | sourceTransportId | sourceTransportFeatureTitle    | targetTransportId | targetTransportFeatureTitle    | category | sequenceDependency | status                     |
            | SRC0000002        | source tr feature test title 2 | TAR000002         | target tr feature test title 2 | Manual   |                    | Waiting for Categorization |
        Then I search 'TAR000004' in the Items table
        Then I should see the Items table with no data

