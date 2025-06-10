import StepDefinitions from 'sap/ui/test/gherkin/StepDefinitions';
import dataTableUtils from 'sap/ui/test/gherkin/dataTableUtils';

interface TableFields {
    projectId: string;
    targetTenant: string;
    projectName: string;
    openRetrofitCount: number;
}
export default class ProjectListSteps {
    public static register(steps: StepDefinitions) {
        steps.register(/^I open the application$/, (Given, When, Then) => {
            Given.iStartMyApp();
        });

        steps.register(
            /^I should see a dummy retrofit project list$/,
            function (Given, When, Then) {
                // Call custom APIs
                Then.onProjectListPage.iShouldSeeDummyRetrofitProjectList();
            }
        );
        steps.register(
            /^I select the retrofit project list for filter '(.*)' with below items$/,
            function (filterId: string, selectedItems: string[], Given, When, Then) {
                let needClearFilter = true;
                selectedItems.forEach(item => {
                    When.onProjectListPage
                        .onFilterBar()
                        .iChangeFilterField(filterId, item, needClearFilter);
                    //if change filter is not followed by a iCheckFilterField, it won't work for muli-select items
                    Then.onProjectListPage.onFilterBar().iCheckFilterField(filterId, item);
                    if (needClearFilter) {
                        needClearFilter = false;
                    }
                });
            }
        );

        steps.register(
            /^I should see a project list page with the table contents$/,
            function (tableContents, Given, When, Then) {
                const expectedRows = dataTableUtils.toTable(tableContents) as TableFields[];
                Then.onProjectListPage.onTable().iCheckRows(expectedRows.length);
                expectedRows.forEach(item => {
                    Then.onProjectListPage.onTable().iCheckRows(item);
                });
            }
        );
        steps.register(
            /^I search '(.*)' in the project list page$/,
            function (filterId: string, Given, When, Then) {
                When.onProjectListPage.onFilterBar().iChangeSearchField(filterId);
            }
        );
        steps.register(
            /^I could check below columns from button adapt filter$/,
            function (selectedItems: string[], Given, When, Then) {
                selectedItems.forEach(item => {
                    When.onProjectListPage.onFilterBar().iOpenFilterAdaptation();
                    Then.onProjectListPage
                        .onFilterBar()
                        .iCheckAdaptationFilterField(item, { selected: true });
                    When.onProjectListPage.onFilterBar().iConfirmFilterAdaptation();
                });
            }
        );
    }
}
