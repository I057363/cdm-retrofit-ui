# Delete this file when we have real tests
Feature: RetrofitOverview feature

    Scenario: Display main page
        Given I am on the Retrofit overview page
        Then I should see a retrofit project list
        And I select the filter 'openRetrofitCountFilterMultiComboBox' with below items
            | yes |
            | no  |
        And I should see Retrofit overview page with the table contents
            | projectId                            | targetTenant | projectName       | openRetrofitCount |
            | 81d586ca-10da-58f1-8155-ba3f087f2314 | O13.100      | CN Test project 1 | 10                |
            | 81d586ca-10da-58f1-8155-ba3f087f2314 | I19.100      | CN Test project 1 | 5                 |
            | 34039b10-c97d-5c5e-b0c3-3a811a2dc3e7 | I19.100      | CN Test project 2 | 0                 |
            | 34039b10-c97d-5c5e-b0c3-3a811a2dc3e7 | I19.200      | CN Test project 2 | 100               |
        And I search for '100'
        Then I should see Retrofit overview page with the table contents
            | projectId                            | targetTenant | projectName       | openRetrofitCount |
            | 81d586ca-10da-58f1-8155-ba3f087f2314 | O13.100      | CN Test project 1 | 10                |
            | 81d586ca-10da-58f1-8155-ba3f087f2314 | I19.100      | CN Test project 1 | 5                 |
            | 34039b10-c97d-5c5e-b0c3-3a811a2dc3e7 | I19.100      | CN Test project 2 | 0                 |
