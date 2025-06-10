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
        // @ts-expect-error: ignore
        steps.register(/^I open the application$/, (Given, When, Then) => {
            Given.iStartMyApp();
        });

        steps.register(
            /^I select the retrofit project list for filter '(.*)' with below items$/,
            // @ts-expect-error: ignore
            function (filterId: string, selectedItems: string[], Given, When, Then) {
                let needClearFilter = true;
                selectedItems.forEach(item => {
                    When.onProjectListPage
                        .onFilterBar()
                        .iChangeFilterField(filterId, item, needClearFilter);
                    //if change filter is not followed by the iCheckFilterField, it won't work for muli-select items
                    Then.onProjectListPage.onFilterBar().iCheckFilterField(filterId, item);
                    if (needClearFilter) {
                        needClearFilter = false;
                    }
                });
            }
        );

        steps.register(
            /^I should see the project list page with the table contents$/,
            // @ts-expect-error: ignore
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
            // @ts-expect-error: ignore
            function (filterId: string, Given, When, Then) {
                When.onProjectListPage.onFilterBar().iChangeSearchField(filterId);
            }
        );

        steps.register(
            /^I could check below columns from button adapt filter$/,
            // @ts-expect-error: ignore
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
