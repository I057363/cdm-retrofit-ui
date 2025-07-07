import StepDefinitions from 'sap/ui/test/gherkin/StepDefinitions';
import dataTableUtils from 'sap/ui/test/gherkin/dataTableUtils';

interface TableFields {
    projectId: string;
    targetTenant: string;
    projectName: string;
    openRetrofitCount: number;
}
export default class ProjectDetailSteps {
    public static register(steps: StepDefinitions) {
        steps.register(/^I open the application$/, Given => {
            Given.iStartMyApp();
        });

        steps.register(
            /^I select the retrofit project list for filter '(.*)' with below items$/,
            function (filterId: string, selectedItems: string[], _Given, When, Then) {
                let needClearFilter = true;
                selectedItems.forEach(item => {
                    When.onProjectDetailPage
                        .onFilterBar()
                        .iChangeFilterField(filterId, item, needClearFilter);
                    //if change filter is not followed by the iCheckFilterField, it won't work for muli-select items
                    Then.onProjectDetailPage.onFilterBar().iCheckFilterField(filterId, item);
                    if (needClearFilter) {
                        needClearFilter = false;
                    }
                });
            }
        );

        steps.register(
            /^I should see the project list page with the table contents$/,
            function (tableContents, _Given, _When, Then) {
                const expectedRows = dataTableUtils.toTable(tableContents) as TableFields[];
                Then.onProjectDetailPage.onTable().iCheckRows(expectedRows.length);
                expectedRows.forEach(item => {
                    Then.onProjectDetailPage.onTable().iCheckRows(item);
                });
            }
        );

        steps.register(
            /^I search '(.*)' in the project list page$/,
            function (filterId: string, _Given, When) {
                When.onProjectDetailPage.onFilterBar().iChangeSearchField(filterId);
            }
        );

        steps.register(
            /^I could check below columns from button adapt filter$/,
            function (selectedItems: string[], _Given, When, Then) {
                selectedItems.forEach(item => {
                    When.onProjectDetailPage.onFilterBar().iOpenFilterAdaptation();
                    Then.onProjectDetailPage
                        .onFilterBar()
                        .iCheckAdaptationFilterField(item, { selected: true });
                    When.onProjectDetailPage.onFilterBar().iConfirmFilterAdaptation();
                });
            }
        );
    }
}
