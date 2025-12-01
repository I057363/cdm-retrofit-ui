Feature: Retrofit Project Detail Edit feature    
    
    @CALMBUILDPRODUCTBACKLOG-89411
    @CALMBUILDPRODUCTBACKLOG-87034
    Scenario: Edit mode: the elements editable or not in Project Detail page
        Given I open the application
        When I click the line with title 'Start Retrofit Test Source Project' and target system 'II20.300' from list table in the project list page
        Then I should see the message strip with error message 'Select a default feature and transports to fill out the retrofit targets automatically.'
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
    Scenario: Edit mode: value set in value help for the Default customizing transport in Project Detail page
        Given I open the application
        When I click the line with title 'Start Retrofit Test Source Project' and target system 'II20.300' from list table in the project list page
        Given I press Edit button in project detail page
        When I set not existing value 'NoExistCT999' for the Default customizing transport
        Then I check Default customizing transport state 'Error'
        Given I press Cancel button in project detail page
        Given I press Edit button in project detail page
        Then I set valid value 'CT0001' for the Default customizing transport
        Then I check Default customizing transport state 'None'
        Given I press Save button in project detail page
        Then I should see the popup with title 'Information'
        And I click the OK button in popup
        Then I check Default customizing transport value 'CT0001'
        Then I click the Button 'Finished (0)'
        Given I press Edit button in project detail page
        And I set valid value '' for the Default customizing transport
        And I press Save button in project detail page
        Then I check Default customizing transport value ''
