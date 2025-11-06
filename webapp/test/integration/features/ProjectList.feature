Feature: Retrofit Project List feature

    @CALMBUILDPRODUCTBACKLOG-83094
    Scenario: Check Open Retrofits filter in project list page
        Given I open the application
        Then I should see the filter 'openRetrofitCountFilterMultiComboBox' with below items
            | yes |
        Then I should see the project list page with the table contents
            | projectName                             | targetTenant | openRetrofitCount |
            | CN Test project 1                       | O13.100      | 10                |
            | CN Test project 1                       | I19.100      | 5                 |
            | CN Test project 2                       | I19.200      | 100               |
            | Start Retrofit Test Source Project      | II20.300     | 9                 |
            | Regenerate Retrofit Test Source Project | O11.300      | 8                 |
            | Test Edit not allowed Project           | I18.101      | 6                 |
        And I select the filter 'openRetrofitCountFilterMultiComboBox' with below items
            | yes |
            | no  |
        Then I should see the project list page with the table contents
            | projectName                             | targetTenant | openRetrofitCount |
            | CN Test project 1                       | O13.100      | 10                |
            | CN Test project 1                       | I19.100      | 5                 |
            | CN Test project 2                       | I19.100      | 0                 |
            | CN Test project 2                       | I19.200      | 100               |
            | Start Retrofit Test Source Project      | II20.300     | 9                 |
            | Regenerate Retrofit Test Source Project | O11.300      | 8                 |
            | Test Edit not allowed Project           | I18.101      | 6                 |
        And I select the filter 'openRetrofitCountFilterMultiComboBox' with below items
            | no |
        Then I should see the project list page with the table contents
            | projectName       | targetTenant | openRetrofitCount |
            | CN Test project 2 | I19.100      | 0                 |
        And I clear the filter 'openRetrofitCountFilterMultiComboBox'
        Then I should see the project list page with the table contents
            | projectName                             | targetTenant | openRetrofitCount |
            | CN Test project 1                       | O13.100      | 10                |
            | CN Test project 1                       | I19.100      | 5                 |
            | CN Test project 2                       | I19.100      | 0                 |
            | CN Test project 2                       | I19.200      | 100               |
            | Start Retrofit Test Source Project      | II20.300     | 9                 |
            | Regenerate Retrofit Test Source Project | O11.300      | 8                 |
            | Test Edit not allowed Project           | I18.101      | 6                 |

    @CALMBUILDPRODUCTBACKLOG-83094
    Scenario: Check Target System filter in project list page
        Given I open the application
        Then I select the retrofit project list for filter 'Target System' with below items
            | I19.100 |
            | I19.200 |
        Then I should see the project list page with the table contents
            | targetTenant | projectName       | openRetrofitCount |
            | I19.100      | CN Test project 1 | 5                 |
            | I19.200      | CN Test project 2 | 100               |

    @CALMBUILDPRODUCTBACKLOG-83094
    Scenario: Check search in project list page
        Given I open the application
        Then I search '100' in the project list page
        Then I should see the project list page with the table contents
            | projectName       | targetTenant | openRetrofitCount |
            | CN Test project 1 | O13.100      | 10                |
            | CN Test project 1 | I19.100      | 5                 |
        Then I search 'project 2' in the project list page
        Then I should see the project list page with the table contents
            | projectName       | targetTenant | openRetrofitCount |
            | CN Test project 2 | I19.200      | 100               |

    @CALMBUILDPRODUCTBACKLOG-83094
    Scenario: Check adapt filter in project list page
        Given I open the application
        Then I could check below columns from button adapt filter
            | Open Retrofits |
            | Target System  |

    @CALMBUILDPRODUCTBACKLOG-90622
    Scenario: Navigate to Retrofit with Project with multi Tenant
        Given I navigate to retrofit with project with multi tenant
        Then I should see the project list page with the table contents
            | projectName       | targetTenant | openRetrofitCount |
            | CN Test project 1 | O13.100      | 10                |
            | CN Test project 1 | I19.100      | 5                 |
        Then I should see the filter with empty value


