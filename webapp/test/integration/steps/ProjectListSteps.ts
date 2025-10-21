import StepDefinitions from 'sap/ui/test/gherkin/StepDefinitions';
import dataTableUtils from 'sap/ui/test/gherkin/dataTableUtils';
import { iNavigateToRetrofitAppFromOtherApp } from '../pages/ProjectListPage';

interface TableFields {
    projectId: string;
    targetTenant: string;
    projectName: string;
    openRetrofitCount: number;
}
export default class ProjectListSteps {
    public static register(steps: StepDefinitions) {
        steps.register(/^I open the application$/, (Given, _When, Then) => {
            Given.iStartMyApp();

            Then.onProjectListPage.iSeeThisPage();
        });

        steps.register(
            /^I select the retrofit project list for filter '(.*)' with below items$/,
            function (filterId: string, selectedItems: string[], _Given, When, Then) {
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
            },
        );

        steps.register(
            /^I should see the project list page with the table contents$/,
            function (tableContents, _Given, _When, Then) {
                const expectedRows = dataTableUtils.toTable(tableContents) as TableFields[];
                Then.onProjectListPage.onTable().iCheckRows(expectedRows.length);
                expectedRows.forEach(item => {
                    Then.onProjectListPage.onTable().iCheckRows(item);
                });
            },
        );

        steps.register(
            /^I search '(.*)' in the project list page$/,
            function (filterId: string, _Given, When) {
                When.onProjectListPage.onFilterBar().iChangeSearchField(filterId);
            },
        );

        steps.register(
            /^I could check below columns from button adapt filter$/,
            function (selectedItems: string[], _Given, When, Then) {
                selectedItems.forEach(item => {
                    When.onProjectListPage.onFilterBar().iOpenFilterAdaptation();
                    Then.onProjectListPage
                        .onFilterBar()
                        .iCheckAdaptationFilterField(item, { selected: true });
                    When.onProjectListPage.onFilterBar().iConfirmFilterAdaptation();
                });
            },
        );

        steps.register(
            /^I click the line '(.*)' from list table in the project list page$/,
            function (lineNumber: string, Given) {
                const parsedLineNumber = Number(lineNumber);
                if (
                    isNaN(parsedLineNumber) ||
                    !Number.isInteger(parsedLineNumber) ||
                    parsedLineNumber <= 0
                ) {
                    throw new Error(
                        `Invalid line number: "${lineNumber}". Please provide a positive integer greater than 0.`,
                    );
                }

                Given.onProjectListPage.onTable().iPressRow(parsedLineNumber - 1);
            },
        );

        steps.register(
            /^I click the line with title '(.*)' and target system '(.*)' from list table in the project list page$/,
            function (title: string, targetSystem: string, Given) {
                Given.onProjectListPage
                    .onTable()
                    .iPressRow({ Title: title, 'Target System': targetSystem });
            },
        );

        steps.register(
            /^I navigate to retrofit with project with multi tenant$/,
            (Given, _When, Then) => {
                // Use imported navigation helper instead of relying on Given context method
                iNavigateToRetrofitAppFromOtherApp.call(
                    Given,
                    '81d586ca-10da-58f1-8155-ba3f087f2314',
                );
                Then.onProjectListPage.iSeeThisPage();
            },
        );
    }
}
