# Delete this file when we have real tests
Feature: Project List feature

    Scenario: Display project list page with multiple filters
        Given I open the application
        Then I select the retrofit project list for filter 'Target System' with below items
            | I19.100 |
            | I19.200 |
        And I select the filter 'openRetrofitCountFilterMultiComboBox' with below items
            | yes |
            | no  |
        Then I should see a project list page with the table contents
            | targetTenant | projectName       | openRetrofitCount |
            | I19.100      | CN Test project 1 | 5                 |
            | I19.100      | CN Test project 2 | 0                 |
            | I19.200      | CN Test project 2 | 100               |
