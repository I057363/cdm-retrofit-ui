Feature: Retrofit Project Detail feature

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



