# Delete this file when we have real tests
Feature: Project List feature

    Scenario: Display project list page
        Given I open the application
        Then I select the retrofit project list for filter 'Target System' with below items
            | I19.100 |
            | I19.200 |
        Then I should see a project list page with the table contents
            | projectId                            | targetTenant | projectName       | openRetrofitCount |
            | 81d586ca-10da-58f1-8155-ba3f087f2314 | I19.100      | CN Test project 1 | 5                 |
            | 34039b10-c97d-5c5e-b0c3-3a811a2dc3e7 | I19.200      | CN Test project 2 | 100               |
