# Delete this file when we have real tests
Feature: RetrofitOverview feature

    Scenario: Display main page
        Given I am on the Retrofit overview page
        Then I should see a retrofit project list
        And I select the filter 'openRetrofitCountFilterMultiComboBox' with below items
            | yes |
            | no  |