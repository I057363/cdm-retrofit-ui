# Delete this file when we have real tests
Feature: Project List feature
    Scenario: Display project list page check open retrofits filters
        Given I open the application
        Then I should see the filter 'openRetrofitCountFilterMultiComboBox' with below items
            | yes |
        Then I should see a project list page with the table contents
            | projectName       | targetTenant | openRetrofitCount |
            | CN Test project 1 | O13.100      | 10                |
            | CN Test project 1 | I19.100      | 5                 |
            | CN Test project 2 | I19.200      | 100               |
        And I select the filter 'openRetrofitCountFilterMultiComboBox' with below items
            | yes |
            | no  |
        Then I should see a project list page with the table contents
            | projectName       | targetTenant | openRetrofitCount |
            | CN Test project 1 | O13.100      | 10                |
            | CN Test project 1 | I19.100      | 5                 |
            | CN Test project 2 | I19.100      | 0                 |
            | CN Test project 2 | I19.200      | 100               |
        And I select the filter 'openRetrofitCountFilterMultiComboBox' with below items
            | no |
        Then I should see a project list page with the table contents
            | projectName       | targetTenant | openRetrofitCount |
            | CN Test project 2 | I19.100      | 0                 |
        And I clear the filter 'openRetrofitCountFilterMultiComboBox'
        Then I should see a project list page with the table contents
            | projectName       | targetTenant | openRetrofitCount |
            | CN Test project 1 | O13.100      | 10                |
            | CN Test project 1 | I19.100      | 5                 |
            | CN Test project 2 | I19.100      | 0                 |
            | CN Test project 2 | I19.200      | 100               |

    Scenario: Display project list page with multiple filters
        Given I open the application
        Then I select the retrofit project list for filter 'Target System' with below items
            | I19.100 |
            | I19.200 |
        Then I should see a project list page with the table contents
            | targetTenant | projectName       | openRetrofitCount |
            | I19.100      | CN Test project 1 | 5                 |
            | I19.200      | CN Test project 2 | 100               |
    Scenario: Display project list page - search
        Given I open the application
        Then I search '100' in the project list page
        Then I should see a project list page with the table contents
            | projectName       | targetTenant | openRetrofitCount |
            | CN Test project 1 | O13.100      | 10                |
            | CN Test project 1 | I19.100      | 5                 |
        Then I search 'project 2' in the project list page
        Then I should see a project list page with the table contents
            | projectName       | targetTenant | openRetrofitCount |
            | CN Test project 2 | I19.200      | 100               |
