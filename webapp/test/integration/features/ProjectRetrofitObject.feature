Feature: Retrofit Project objects

    # @CALMBUILDPRODUCTBACKLOG-88192
    # Scenario: Navigate from Project Detail then normal check
    #     Given I open the application
    #     Then I should see the project list page with the table contents
    #         | projectName                             | targetTenant | openRetrofitCount |
    #         | CN Test project 1                       | O13.100      | 10                |
    #         | CN Test project 1                       | I19.100      | 5                 |
    #         | CN Test project 2                       | I19.200      | 100               |
    #         | Start Retrofit Test Source Project      | II20.300     | 9                 |
    #         | Regenerate Retrofit Test Source Project | O11.300      | 8                 |
    #         | Test Edit not allowed Project           | I18.101      | 6                 |
    #     When I click the line with title 'CN Test project 1' and target system 'I19.100' from list table in the project list page
    #     Then I should see the project detail page
    #     Then I should see the Items table with data
    #         | sourceTransportId | sourceTransportFeatureTitle    | targetTransportId | targetTransportFeatureTitle    | category  | sequenceDependency | status           |
    #         | SRC0000024        | source tr feature test title 1 | TAR000001         | target tr feature test title 1 | Manual    |                    | Open             |
    #         | SRC0000025        | source tr feature test title 1 | TAR000001         | target tr feature test title 1 | Automatic | SRC0000024         | Open             |
    #         | SRC0000026        | source tr feature test title 1 | TAR000001         | target tr feature test title 1 | Manual    |                    | Retrofit Started |
    #         | SRC0000026        | source tr feature test title 1 | TAR000001         | target tr feature test title 1 | Automatic |                    | Retrofit Started |
    #     When I click the line '1' from Items table in the project detail page
    #     Then I should see the Retrofit Object page
    #     Then I should see the Retrofit Object page with header data
    #         | title      | titleDescription | statusText | statusState | category | categoryManualText | categoryManualState | description                  |
    #         | SRC0000024 | Workbench        | Open       | None        | Manual   | Manual             | Error               | source tr test description 1 |
    #     Then I should see the Retrofit Object page with tabs
    #         | Manual    |
    #         | Automatic |

    # @CALMBUILDPRODUCTBACKLOG-88192
    # Scenario: Navigate from Project Detail then check category Automatic
    #     Given I open the application
    #     Then I should see the project list page with the table contents
    #         | projectName                             | targetTenant | openRetrofitCount |
    #         | CN Test project 1                       | O13.100      | 10                |
    #         | CN Test project 1                       | I19.100      | 5                 |
    #         | CN Test project 2                       | I19.200      | 100               |
    #         | Start Retrofit Test Source Project      | II20.300     | 9                 |
    #         | Regenerate Retrofit Test Source Project | O11.300      | 8                 |
    #         | Test Edit not allowed Project           | I18.101      | 6                 |
    #     When I click the line with title 'CN Test project 1' and target system 'I19.100' from list table in the project list page
    #     Then I should see the project detail page
    #     Then I should see the Items table with data
    #         | sourceTransportId | sourceTransportFeatureTitle    | targetTransportId | targetTransportFeatureTitle    | category  | sequenceDependency | status           |
    #         | SRC0000024        | source tr feature test title 1 | TAR000001         | target tr feature test title 1 | Manual    |                    | Open             |
    #         | SRC0000025        | source tr feature test title 1 | TAR000001         | target tr feature test title 1 | Automatic | SRC0000024         | Open             |
    #         | SRC0000026        | source tr feature test title 1 | TAR000001         | target tr feature test title 1 | Manual    |                    | Retrofit Started |
    #         | SRC0000026        | source tr feature test title 1 | TAR000001         | target tr feature test title 1 | Automatic |                    | Retrofit Started |
    #     When I click the line '2' from Items table in the project detail page
    #     Then I should see the Retrofit Object page with header data
    #         | title      | titleDescription | statusText | statusState | category  | categoryAutoText | categoryAutoState | description                  |
    #         | SRC0000025 | Workbench        | Open       | None        | Automatic | Automatic        | Success           | source tr test description 2 |

    # @CALMBUILDPRODUCTBACKLOG-88192
    # Scenario: Navigate from Project Detail then check category Manual and Automatic
    #     Given I open the application
    #     Then I should see the project list page with the table contents
    #         | projectName                             | targetTenant | openRetrofitCount |
    #         | CN Test project 1                       | O13.100      | 10                |
    #         | CN Test project 1                       | I19.100      | 5                 |
    #         | CN Test project 2                       | I19.200      | 100               |
    #         | Start Retrofit Test Source Project      | II20.300     | 9                 |
    #         | Regenerate Retrofit Test Source Project | O11.300      | 8                 |
    #         | Test Edit not allowed Project           | I18.101      | 6                 |
    #     When I click the line with title 'CN Test project 1' and target system 'I19.100' from list table in the project list page
    #     Then I should see the project detail page
    #     Then I should see the Items table with data
    #         | sourceTransportId | sourceTransportFeatureTitle    | targetTransportId | targetTransportFeatureTitle    | category  | sequenceDependency | status           |
    #         | SRC0000024        | source tr feature test title 1 | TAR000001         | target tr feature test title 1 | Manual    |                    | Open             |
    #         | SRC0000025        | source tr feature test title 1 | TAR000001         | target tr feature test title 1 | Automatic | SRC0000024         | Open             |
    #         | SRC0000026        | source tr feature test title 1 | TAR000001         | target tr feature test title 1 | Manual    |                    | Retrofit Started |
    #         | SRC0000026        | source tr feature test title 1 | TAR000001         | target tr feature test title 1 | Automatic |                    | Retrofit Started |
    #     When I click the line '3' from Items table in the project detail page
    #     Then I should see the Retrofit Object page with header data
    #         | title      | titleDescription | statusText       | statusState | category | categoryManualText | categoryManualState | categoryAutoText | categoryAutoState | description                  |
    #         | SRC0000026 | Workbench        | Retrofit Started | Information | Mixed    | Manual             | Error               | Automatic        | Success           | source tr test description 3 |

    # @CALMBUILDPRODUCTBACKLOG-88192
    # Scenario: Check the Manual table columns
    #     Given I open the application
    #     Then I should see the project list page with the table contents
    #         | projectName                             | targetTenant | openRetrofitCount |
    #         | CN Test project 1                       | O13.100      | 10                |
    #         | CN Test project 1                       | I19.100      | 5                 |
    #         | CN Test project 2                       | I19.200      | 100               |
    #         | Start Retrofit Test Source Project      | II20.300     | 9                 |
    #         | Regenerate Retrofit Test Source Project | O11.300      | 8                 |
    #         | Test Edit not allowed Project           | I18.101      | 6                 |
    #     When I click the line with title 'CN Test project 1' and target system 'I19.100' from list table in the project list page
    #     Then I should see the project detail page
    #     Then I should see the Items table with data
    #         | sourceTransportId | sourceTransportFeatureTitle    | targetTransportId | targetTransportFeatureTitle    | category  | sequenceDependency | status           |
    #         | SRC0000024        | source tr feature test title 1 | TAR000001         | target tr feature test title 1 | Manual    |                    | Open             |
    #         | SRC0000025        | source tr feature test title 1 | TAR000001         | target tr feature test title 1 | Automatic | SRC0000024         | Open             |
    #         | SRC0000026        | source tr feature test title 1 | TAR000001         | target tr feature test title 1 | Manual    |                    | Retrofit Started |
    #         | SRC0000026        | source tr feature test title 1 | TAR000001         | target tr feature test title 1 | Automatic |                    | Retrofit Started |
    #     When I click the line '3' from Items table in the project detail page
    #     When I go to section 'Manual'
    #     When I reset columns settings of table 'Manual'
    #     Then I should see the 'Manual' table with columns
    #         | Program ID            |
    #         | Object Name / Type    |
    #         | Master Name / Type    |
    #         | View                  |
    #         | Table Key             |
    #         | Implementation Status |
    #         | Target Transport      |
    #         | Sequence Dependency   |
    #         | Categorization Reason |
    #         | Changed By            |
    #     When I add the columns of table 'Manual'
    #         | Changed On |
    #     Then I should see the 'Manual' table with columns
    #         | Program ID            |
    #         | Object Name / Type    |
    #         | Master Name / Type    |
    #         | View                  |
    #         | Table Key             |
    #         | Implementation Status |
    #         | Target Transport      |
    #         | Sequence Dependency   |
    #         | Categorization Reason |
    #         | Changed By            |
    #         | Changed On            |
    #     Then I remove the columns of table 'Manual'
    #         | Changed On |

    # @CALMBUILDPRODUCTBACKLOG-88192
    # Scenario: Check the Manual table content
    #     Given I open the application
    #     Then I should see the project list page with the table contents
    #         | projectName                             | targetTenant | openRetrofitCount |
    #         | CN Test project 1                       | O13.100      | 10                |
    #         | CN Test project 1                       | I19.100      | 5                 |
    #         | CN Test project 2                       | I19.200      | 100               |
    #         | Start Retrofit Test Source Project      | II20.300     | 9                 |
    #         | Regenerate Retrofit Test Source Project | O11.300      | 8                 |
    #         | Test Edit not allowed Project           | I18.101      | 6                 |
    #     When I click the line with title 'CN Test project 1' and target system 'I19.100' from list table in the project list page
    #     Then I should see the project detail page
    #     Then I should see the Items table with data
    #         | sourceTransportId | sourceTransportFeatureTitle    | targetTransportId | targetTransportFeatureTitle    | category  | sequenceDependency | status           |
    #         | SRC0000024        | source tr feature test title 1 | TAR000001         | target tr feature test title 1 | Manual    |                    | Open             |
    #         | SRC0000025        | source tr feature test title 1 | TAR000001         | target tr feature test title 1 | Automatic | SRC0000024         | Open             |
    #         | SRC0000026        | source tr feature test title 1 | TAR000001         | target tr feature test title 1 | Manual    |                    | Retrofit Started |
    #         | SRC0000026        | source tr feature test title 1 | TAR000001         | target tr feature test title 1 | Automatic |                    | Retrofit Started |
    #     When I click the line '3' from Items table in the project detail page
    #     When I go to section 'Manual'
    #     Then I should see the 'Manual' table with data
    #         | programId | objectNameType | masterNameType | view      | tableKey | implementationStatus | implementationStatusState | targetTransport | sequenceDependency | categorizationReason | changedBy   |
    #         | R3TR      | TEST2\nCLASS   | T009A\nTABU    | T009AView | 100901   | Open                 | None                      | TAR000001       |                    | CSOL conflicts found | mockUser111 |
    #         | R3TR      | TEST2\nCLASS   | T009A\nTABU    | T009AView | 100901   | Implemented          | Success                   | TAR000001       |                    | PFCG role objects    | mockUser111 |
    #         | R3TR      | TEST2\nCLASS   | T009A\nTABU    | T009AView | 100901   | Not Implemented      | Success                   | TAR000001       |                    | BW objects           | mockUser111 |
    #     Then I remove the columns of table 'Manual'
    #         | Program ID            |
    #         | Object Name / Type    |
    #         | Master Name / Type    |
    #         | View                  |
    #         | Table Key             |
    #         | Target Transport      |
    #         | Categorization Reason |
    #         | Changed By            |
    #     Then I check sequenceDependency of table 'Manual'
    #         | SRC0000024 |
    #         | SRC0000025 |
    #         |            |
    #     Then I check implementationStatus
    #         | implementationStatus | implementationStatusState |
    #         | Open                 | None                      |
    #         | Implemented          | Success                   |
    #         | Not Implemented      | Success                   |
    #     When I reset columns settings of table 'Manual'


    # @CALMBUILDPRODUCTBACKLOG-88192
    # Scenario: Check search in Manual table
    #     Given I open the application
    #     Then I should see the project list page with the table contents
    #         | projectName                             | targetTenant | openRetrofitCount |
    #         | CN Test project 1                       | O13.100      | 10                |
    #         | CN Test project 1                       | I19.100      | 5                 |
    #         | CN Test project 2                       | I19.200      | 100               |
    #         | Start Retrofit Test Source Project      | II20.300     | 9                 |
    #         | Regenerate Retrofit Test Source Project | O11.300      | 8                 |
    #         | Test Edit not allowed Project           | I18.101      | 6                 |
    #     When I click the line with title 'CN Test project 1' and target system 'I19.100' from list table in the project list page
    #     Then I should see the project detail page
    #     Then I should see the Items table with data
    #         | sourceTransportId | sourceTransportFeatureTitle    | targetTransportId | targetTransportFeatureTitle    | category  | sequenceDependency | status           |
    #         | SRC0000024        | source tr feature test title 1 | TAR000001         | target tr feature test title 1 | Manual    |                    | Open             |
    #         | SRC0000025        | source tr feature test title 1 | TAR000001         | target tr feature test title 1 | Automatic | SRC0000024         | Open             |
    #         | SRC0000026        | source tr feature test title 1 | TAR000001         | target tr feature test title 1 | Manual    |                    | Retrofit Started |
    #         | SRC0000026        | source tr feature test title 1 | TAR000001         | target tr feature test title 1 | Automatic |                    | Retrofit Started |
    #     When I click the line '3' from Items table in the project detail page
    #     When I go to section 'Manual'
    #     When I search 'R3TR' in the 'Manual' table
    #     Then I should see the 'Manual' table with data
    #         | programId | objectNameType | masterNameType | view      | tableKey | implementationStatus | implementationStatusState | targetTransport | sequenceDependency | categorizationReason | changedBy   |
    #         | R3TR      | TEST2\nCLASS   | T009A\nTABU    | T009AView | 100901   | Open                 | None                      | TAR000001       |                    | CSOL conflicts found | mockUser111 |
    #         | R3TR      | TEST2\nCLASS   | T009A\nTABU    | T009AView | 100901   | Implemented          | None                      | TAR000001       |                    | PFCG role objects    | mockUser111 |
    #         | R3TR      | TEST2\nCLASS   | T009A\nTABU    | T009AView | 100901   | Not Implemented      | None                      | TAR000001       |                    | BW objects           | mockUser111 |
    #     When I search 'TEST3' in the 'Manual' table
    #     Then I should see the 'Manual' table with '0' lines

    # @CALMBUILDPRODUCTBACKLOG-88192
    # Scenario: Check the Automatic table columns
    #     Given I open the application
    #     Then I should see the project list page with the table contents
    #         | projectName                             | targetTenant | openRetrofitCount |
    #         | CN Test project 1                       | O13.100      | 10                |
    #         | CN Test project 1                       | I19.100      | 5                 |
    #         | CN Test project 2                       | I19.200      | 100               |
    #         | Start Retrofit Test Source Project      | II20.300     | 9                 |
    #         | Regenerate Retrofit Test Source Project | O11.300      | 8                 |
    #         | Test Edit not allowed Project           | I18.101      | 6                 |
    #     When I click the line with title 'CN Test project 1' and target system 'I19.100' from list table in the project list page
    #     Then I should see the project detail page
    #     Then I should see the Items table with data
    #         | sourceTransportId | sourceTransportFeatureTitle    | targetTransportId | targetTransportFeatureTitle    | category  | sequenceDependency | status           |
    #         | SRC0000024        | source tr feature test title 1 | TAR000001         | target tr feature test title 1 | Manual    |                    | Open             |
    #         | SRC0000025        | source tr feature test title 1 | TAR000001         | target tr feature test title 1 | Automatic | SRC0000024         | Open             |
    #         | SRC0000026        | source tr feature test title 1 | TAR000001         | target tr feature test title 1 | Manual    |                    | Retrofit Started |
    #         | SRC0000026        | source tr feature test title 1 | TAR000001         | target tr feature test title 1 | Automatic |                    | Retrofit Started |
    #     When I click the line '3' from Items table in the project detail page
    #     When I go to section 'Automatic'
    #     When I reset columns settings of table 'Auto'
    #     Then I should see the 'Auto' table with columns
    #         | Program ID            |
    #         | Object Name / Type    |
    #         | Master Name / Type    |
    #         | View                  |
    #         | Table Key             |
    #         | Implementation Status |
    #         | Target Transport      |
    #         | Sequence Dependency   |
    #         | Categorization Reason |
    #         | Changed By            |
    #     When I add the columns of table 'Auto'
    #         | Changed On |
    #     Then I should see the 'Auto' table with columns
    #         | Program ID            |
    #         | Object Name / Type    |
    #         | Master Name / Type    |
    #         | View                  |
    #         | Table Key             |
    #         | Implementation Status |
    #         | Target Transport      |
    #         | Sequence Dependency   |
    #         | Categorization Reason |
    #         | Changed By            |
    #         | Changed On            |
    #     Then I remove the columns of table 'Auto'
    #         | Changed On |

    # @CALMBUILDPRODUCTBACKLOG-88192
    # Scenario: Check the Automatic table content
    #     Given I open the application
    #     Then I should see the project list page with the table contents
    #         | projectName                             | targetTenant | openRetrofitCount |
    #         | CN Test project 1                       | O13.100      | 10                |
    #         | CN Test project 1                       | I19.100      | 5                 |
    #         | CN Test project 2                       | I19.200      | 100               |
    #         | Start Retrofit Test Source Project      | II20.300     | 9                 |
    #         | Regenerate Retrofit Test Source Project | O11.300      | 8                 |
    #         | Test Edit not allowed Project           | I18.101      | 6                 |
    #     When I click the line with title 'CN Test project 1' and target system 'I19.100' from list table in the project list page
    #     Then I should see the project detail page
    #     Then I should see the Items table with data
    #         | sourceTransportId | sourceTransportFeatureTitle    | targetTransportId | targetTransportFeatureTitle    | category  | sequenceDependency | status           |
    #         | SRC0000024        | source tr feature test title 1 | TAR000001         | target tr feature test title 1 | Manual    |                    | Open             |
    #         | SRC0000025        | source tr feature test title 1 | TAR000001         | target tr feature test title 1 | Automatic | SRC0000024         | Open             |
    #         | SRC0000026        | source tr feature test title 1 | TAR000001         | target tr feature test title 1 | Manual    |                    | Retrofit Started |
    #         | SRC0000026        | source tr feature test title 1 | TAR000001         | target tr feature test title 1 | Automatic |                    | Retrofit Started |
    #     When I click the line '3' from Items table in the project detail page
    #     When I go to section 'Automatic'
    #     Then I should see the 'Auto' table with data
    #         | programId | objectNameType | masterNameType | view      | tableKey | implementationStatus | implementationStatusState | targetTransport | sequenceDependency | categorizationReason  | changedBy   |
    #         | R3TR      | TEST2\nCLASS   | T009A\nTABU    | T009AView | 100901   | Open                 | None                      | TAR000001       |                    | No lock entries found | mockUser111 |
    #     Then I remove the columns of table 'Auto'
    #         | Program ID            |
    #         | Object Name / Type    |
    #         | Master Name / Type    |
    #         | View                  |
    #         | Table Key             |
    #         | Target Transport      |
    #         | Categorization Reason |
    #         | Changed By            |
    #     Then I check sequenceDependency of table 'Auto'
    #         |  |
    #     Then I check implementationStatus
    #         | implementationStatus | implementationStatusState |
    #         | Open                 | None                      |
    #     When I reset columns settings of table 'Auto'

    # @CALMBUILDPRODUCTBACKLOG-88192
    # Scenario: Check search in Automatic table
    #     Given I open the application
    #     Then I should see the project list page with the table contents
    #         | projectName                             | targetTenant | openRetrofitCount |
    #         | CN Test project 1                       | O13.100      | 10                |
    #         | CN Test project 1                       | I19.100      | 5                 |
    #         | CN Test project 2                       | I19.200      | 100               |
    #         | Start Retrofit Test Source Project      | II20.300     | 9                 |
    #         | Regenerate Retrofit Test Source Project | O11.300      | 8                 |
    #         | Test Edit not allowed Project           | I18.101      | 6                 |
    #     When I click the line with title 'CN Test project 1' and target system 'I19.100' from list table in the project list page
    #     Then I should see the project detail page
    #     Then I should see the Items table with data
    #         | sourceTransportId | sourceTransportFeatureTitle    | targetTransportId | targetTransportFeatureTitle    | category  | sequenceDependency | status           |
    #         | SRC0000024        | source tr feature test title 1 | TAR000001         | target tr feature test title 1 | Manual    |                    | Open             |
    #         | SRC0000025        | source tr feature test title 1 | TAR000001         | target tr feature test title 1 | Automatic | SRC0000024         | Open             |
    #         | SRC0000026        | source tr feature test title 1 | TAR000001         | target tr feature test title 1 | Manual    |                    | Retrofit Started |
    #         | SRC0000026        | source tr feature test title 1 | TAR000001         | target tr feature test title 1 | Automatic |                    | Retrofit Started |
    #     When I click the line '3' from Items table in the project detail page
    #     When I go to section 'Automatic'
    #     When I search 'R3TR' in the 'Auto' table
    #     Then I should see the 'Auto' table with data
    #         | programId | objectNameType | masterNameType | view      | tableKey | implementationStatus | implementationStatusState | targetTransport | sequenceDependency | categorizationReason  | changedBy   |
    #         | R3TR      | TEST2\nCLASS   | T009A\nTABU    | T009AView | 100901   | Open                 | None                      | TAR000001       |                    | No lock entries found | mockUser111 |
    #     When I search 'Te' in the 'Auto' table
    #     Then I should see the 'Auto' table with '0' lines

    # @CALMBUILDPRODUCTBACKLOG-89047
    # Scenario: Check Reject button is available in Automatic table
    #     Given I open the application
    #     Then I should see the project list page with the table contents
    #         | projectName                             | targetTenant | openRetrofitCount |
    #         | CN Test project 1                       | O13.100      | 10                |
    #         | CN Test project 1                       | I19.100      | 5                 |
    #         | CN Test project 2                       | I19.200      | 100               |
    #         | Start Retrofit Test Source Project      | II20.300     | 9                 |
    #         | Regenerate Retrofit Test Source Project | O11.300      | 8                 |
    #         | Test Edit not allowed Project           | I18.101      | 6                 |
    #     When I click the line with title 'CN Test project 1' and target system 'I19.100' from list table in the project list page
    #     Then I should see the project detail page
    #     Then I should see the Items table with data
    #         | sourceTransportId | sourceTransportFeatureTitle    | targetTransportId | targetTransportFeatureTitle    | category  | sequenceDependency | status           |
    #         | SRC0000024        | source tr feature test title 1 | TAR000001         | target tr feature test title 1 | Manual    |                    | Open             |
    #         | SRC0000025        | source tr feature test title 1 | TAR000001         | target tr feature test title 1 | Automatic | SRC0000024         | Open             |
    #         | SRC0000026        | source tr feature test title 1 | TAR000001         | target tr feature test title 1 | Manual    |                    | Retrofit Started |
    #         | SRC0000026        | source tr feature test title 1 | TAR000001         | target tr feature test title 1 | Automatic |                    | Retrofit Started |
    #     When I click the line '2' from Items table in the project detail page
    #     When I go to section 'Automatic'
    #     Then I could see reject button is 'Available'

    # @CALMBUILDPRODUCTBACKLOG-89047
    # Scenario: Check Reject button is not available in Automatic table
    #     Given I open the application
    #     Then I should see the project list page with the table contents
    #         | projectName                             | targetTenant | openRetrofitCount |
    #         | CN Test project 1                       | O13.100      | 10                |
    #         | CN Test project 1                       | I19.100      | 5                 |
    #         | CN Test project 2                       | I19.200      | 100               |
    #         | Start Retrofit Test Source Project      | II20.300     | 9                 |
    #         | Regenerate Retrofit Test Source Project | O11.300      | 8                 |
    #         | Test Edit not allowed Project           | I18.101      | 6                 |
    #     When I click the line with title 'CN Test project 1' and target system 'I19.100' from list table in the project list page
    #     Then I should see the project detail page
    #     Then I should see the Items table with data
    #         | sourceTransportId | sourceTransportFeatureTitle    | targetTransportId | targetTransportFeatureTitle    | category  | sequenceDependency | status           |
    #         | SRC0000024        | source tr feature test title 1 | TAR000001         | target tr feature test title 1 | Manual    |                    | Open             |
    #         | SRC0000025        | source tr feature test title 1 | TAR000001         | target tr feature test title 1 | Automatic | SRC0000024         | Open             |
    #         | SRC0000026        | source tr feature test title 1 | TAR000001         | target tr feature test title 1 | Manual    |                    | Retrofit Started |
    #         | SRC0000026        | source tr feature test title 1 | TAR000001         | target tr feature test title 1 | Automatic |                    | Retrofit Started |
    #     When I click the line '3' from Items table in the project detail page
    #     When I go to section 'Automatic'
    #     Then I could see reject button is 'Unavailable'

    # @CALMBUILDPRODUCTBACKLOG-89411
    # @CALMBUILDPRODUCTBACKLOG-87120
    # Scenario: Edit Mode Check: the elements are editable in Manual table, and none is editable in Automatic table.
    #     Given I open the application
    #     When I click the line with title 'CN Test project 1' and target system 'I19.100' from list table in the project list page
    #     Then I should see the project detail page
    #     Then I should see the Items table with data
    #         | sourceTransportId | sourceTransportFeatureTitle    | targetTransportId | targetTransportFeatureTitle    | category  | sequenceDependency | status           |
    #         | SRC0000024        | source tr feature test title 1 | TAR000001         | target tr feature test title 1 | Manual    |                    | Open             |
    #         | SRC0000025        | source tr feature test title 1 | TAR000001         | target tr feature test title 1 | Automatic | SRC0000024         | Open             |
    #         | SRC0000026        | source tr feature test title 1 | TAR000001         | target tr feature test title 1 | Manual    |                    | Retrofit Started |
    #         | SRC0000026        | source tr feature test title 1 | TAR000001         | target tr feature test title 1 | Automatic |                    | Retrofit Started |
    #     When I click the line '3' from Items table in the project detail page
    #     When I click the Full Screen button on the Retrofit Object page
    #     When I go to section 'Automatic'
    #     Then I should see the 'Auto' table with data
    #         | programId | objectNameType | masterNameType | view      | tableKey | implementationStatus | implementationStatusState | targetTransport | sequenceDependency | categorizationReason  | changedBy   |
    #         | R3TR      | TEST2\nCLASS   | T009A\nTABU    | T009AView | 100901   | Open                 | None                      | TAR000001       |                    | No lock entries found | mockUser111 |
    #     When I press Edit button in Object Page
    #     Then I check implementation status in Automatic table of Object Page is Not editable
    #     Then I check target transport in Automatic table of Object Page is Not editable
    #     When I go to section 'Manual'
    #     Then I check implementation status of Object Page in Manual table is in edit mode
    #     Then I check target transport of Object Page in Manual table is in edit mode
    #     When I press Save button in Object Page

    # @CALMBUILDPRODUCTBACKLOG-87130
    # Scenario: Check buttons are not available in edit not allowed mode
    #     Given I open the application
    #     Then I should see the project list page with the table contents
    #         | projectName                             | targetTenant | openRetrofitCount |
    #         | CN Test project 1                       | O13.100      | 10                |
    #         | CN Test project 1                       | I19.100      | 5                 |
    #         | CN Test project 2                       | I19.200      | 100               |
    #         | Start Retrofit Test Source Project      | II20.300     | 9                 |
    #         | Regenerate Retrofit Test Source Project | O11.300      | 8                 |
    #         | Test Edit not allowed Project           | I18.101      | 6                 |
    #     When I click the line with title 'Test Edit not allowed Project' and target system 'I18.101' from list table in the project list page
    #     Then I should see the project detail page
    #     And I should not see the 'Edit' button
    #     And I should not see the 'Create' button
    #     And I should not see the 'Start Retrofit' button
    #     And I should not see the 'Regenerate Retrofit' button
    #     When I click the line '1' from Items table in the project detail page
    #     When I click the full screen button
    #     When I go to section 'Automatic'
    #     Then I should not see the 'Edit' button in object page
    #     And I should not see the 'Reject' button in object page


    @CALMBUILDPRODUCTBACKLOG-87405
    Scenario: Mass Edit is enabled and editable fields is correct
        Given I open the application
        When I click the line with title 'CN Test project 1' and target system 'I19.100' from list table in the project list page
        Then I should see the project detail page
        Then I should see the Items table with data
            | sourceTransportId | sourceTransportFeatureTitle    | targetTransportId | targetTransportFeatureTitle    | category  | sequenceDependency | status           |
            | SRC0000024        | source tr feature test title 1 | TAR000001         | target tr feature test title 1 | Manual    |                    | Open             |
            | SRC0000025        | source tr feature test title 1 | TAR000001         | target tr feature test title 1 | Automatic | SRC0000024         | Open             |
            | SRC0000026        | source tr feature test title 1 | TAR000001         | target tr feature test title 1 | Manual    |                    | Retrofit Started |
            | SRC0000026        | source tr feature test title 1 | TAR000001         | target tr feature test title 1 | Automatic |                    | Retrofit Started |
        When I click the line '3' from Items table in the project detail page
        And I click the Full Screen button on the Retrofit Object page
        And I go to section 'Manual'
        And I press Edit button in Object Page
        Then I should see the Mass Edit button
        When I select all the line items in the object page
        And I press the Mass Edit button
        Then I should see the Mass Edit dialog with two editable fields
        When I select 'TAR000999' for Target Transport field in Mass Edit dialog
        When I select 'Implemented' for Implementation Status field in Mass Edit dialog
        When I confirm and close Mass Edit dialog
        Then I should see the 'Manual' table with data in edit mode
            | programId | objectNameType | masterNameType | view      | tableKey | implementationStatus | implementationStatusState | targetTransport | sequenceDependency | categorizationReason | changedBy   |
            | R3TR      | TEST2\nCLASS   | T009A\nTABU    | T009AView | 100901   | Implemented          | None                      | TAR000999       |                    | CSOL conflicts found | mockUser111 |
            | R3TR      | TEST2\nCLASS   | T009A\nTABU    | T009AView | 100901   | Implemented          | None                      | TAR000999       |                    | PFCG role objects    | mockUser111 |
            | R3TR      | TEST2\nCLASS   | T009A\nTABU    | T009AView | 100901   | Implemented          | None                      | TAR000999       |                    | BW objects           | mockUser111 |
        Then I exit Object Page without saving
