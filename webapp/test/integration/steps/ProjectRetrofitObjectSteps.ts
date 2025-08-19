import StepDefinitions from 'sap/ui/test/gherkin/StepDefinitions';
import dataTableUtils from 'sap/ui/test/gherkin/dataTableUtils';

interface HeaderFields {
    title: string;
    titleDescription: string;
    statusText: string;
    statusState: string;
    category: string;
    categoryManualText: string;
    categoryManualState: string;
    categoryAutoText: string;
    categoryAutoState: string;
    description: string;
}

interface TableFields {
    programId: string;
    objectNameType: string;
    masterNameType: string;
    view: string;
    tableKey: string;
    implementationStatus: string;
    implementationStatusState?: string;
    targetTransport: string;
    sequenceDependency: string;
    categorizationReason: string;
    changedBy: string;
}

export default class ProjectRetrofitObjectSteps {
    public static register(steps: StepDefinitions) {
        steps.register(/^I should see the Retrofit Object page$/, (_Given, _When, Then) => {
            Then.onProjectRetrofitObjectPage.iSeeThisPage();
        });

        steps.register(
            /^I should see the Retrofit Object page with header data$/,
            (tableContents, _Given, When, Then) => {
                When.onProjectRetrofitObjectPage.iClickFullScreenButton();
                const expectedHeaderFields = dataTableUtils.toTable(
                    tableContents
                ) as HeaderFields[];
                Then.onProjectRetrofitObjectPage
                    .onHeader()
                    .iCheckTitle(
                        expectedHeaderFields[0].title,
                        expectedHeaderFields[0].titleDescription
                    );

                Then.onProjectRetrofitObjectPage.iCheckObjectStatusById(
                    'com.sap.calm.imp.cdm.retrofit.ui::RetrofitProjectsObjectSubPage--projectDescription--objectHeaderObjectStatusStatus',
                    expectedHeaderFields[0].statusText,
                    expectedHeaderFields[0].statusState
                );

                if (
                    'Manual' == expectedHeaderFields[0].category ||
                    'Mixed' == expectedHeaderFields[0].category
                ) {
                    Then.onProjectRetrofitObjectPage.iCheckObjectStatusById(
                        'com.sap.calm.imp.cdm.retrofit.ui::RetrofitProjectsObjectSubPage--projectDescription--objectStatusCategoryManual',
                        expectedHeaderFields[0].categoryManualText,
                        expectedHeaderFields[0].categoryManualState
                    );
                }
                if (
                    'Automatic' == expectedHeaderFields[0].category ||
                    'Mixed' == expectedHeaderFields[0].category
                ) {
                    Then.onProjectRetrofitObjectPage.iCheckObjectStatusById(
                        'com.sap.calm.imp.cdm.retrofit.ui::RetrofitProjectsObjectSubPage--projectDescription--objectStatusCategoryAutomatic',
                        expectedHeaderFields[0].categoryAutoText,
                        expectedHeaderFields[0].categoryAutoState
                    );
                }

                Then.onProjectRetrofitObjectPage.iCheckTextById(
                    'com.sap.calm.imp.cdm.retrofit.ui::RetrofitProjectsObjectSubPage--projectDescription--objectHeaderObjectStatusDescription',
                    expectedHeaderFields[0].description
                );
            }
        );

        steps.register(
            /^I should see the Retrofit Object page with tabs$/,
            (tabs, _Given, _When, Then) => {
                const tabList: string[] = tabs;
                Then.onProjectRetrofitObjectPage.iSeeTabs(tabList);
            }
        );

        steps.register(/^I go to section '(.*)'$/, (section: string, _Given, When, _Then) => {
            When.onProjectRetrofitObjectPage.iGoToSection(section);
        });

        steps.register(/^I show the details of table '(.*)'$/, (tableName, _Given, When, Then) => {
            Then.onProjectRetrofitObjectPage.iCheckShowDetailsButton(
                tableName,
                function (bVisible) {
                    if (bVisible) {
                        When.onProjectRetrofitObjectPage
                            .onTable({ property: 'toRetrofitObjects', qualifier: tableName })
                            .iExecuteShowHideDetails();
                    }
                }
            );
        });

        steps.register(
            /^I reset columns settings of table '(.*)'$/,
            function (tableName, _Given, When, Then) {
                When.onProjectRetrofitObjectPage
                    .onTable({ property: 'toRetrofitObjects', qualifier: tableName })
                    .iOpenColumnAdaptation();
                When.onProjectRetrofitObjectPage.iResetColumns();
                Then.onProjectRetrofitObjectPage
                    .onTable({ property: 'toRetrofitObjects', qualifier: tableName })
                    .iConfirmColumnAdaptation();
            }
        );

        steps.register(
            /^I should see the '(.*)' table with columns$/,
            function (tableName, tableColumns, _Given, _When, Then) {
                const columnNames: string[] = tableColumns;
                Then.onProjectRetrofitObjectPage
                    .onTable({ property: 'toRetrofitObjects', qualifier: tableName })
                    .iCheckColumns(columnNames.length, {
                        0: { header: columnNames[0] },
                        1: { header: columnNames[1] },
                        2: { header: columnNames[2] },
                        3: { header: columnNames[3] },
                        4: { header: columnNames[4] },
                        5: { header: columnNames[5] },
                        6: { header: columnNames[6] },
                        7: { header: columnNames[7] },
                        8: { header: columnNames[8] },
                        9: { header: columnNames[9] },
                    });
            }
        );

        steps.register(
            /^I add the columns of table '(.*)'$/,
            function (tableName, columns, _Given, When, Then) {
                const hiddenColumns: string[] = columns;
                When.onProjectRetrofitObjectPage
                    .onTable({ property: 'toRetrofitObjects', qualifier: tableName })
                    .iOpenColumnAdaptation();

                hiddenColumns.forEach(column => {
                    When.onProjectRetrofitObjectPage
                        .onTable({ property: 'toRetrofitObjects', qualifier: tableName })
                        .iAddAdaptationColumn(column);
                });
                Then.onProjectRetrofitObjectPage
                    .onTable({ property: 'toRetrofitObjects', qualifier: tableName })
                    .iConfirmColumnAdaptation();
            }
        );

        steps.register(
            /^I remove the columns of table '(.*)'$/,
            function (tableName, columns, _Given, When, Then) {
                const removeColumns: string[] = columns;
                When.onProjectRetrofitObjectPage
                    .onTable({ property: 'toRetrofitObjects', qualifier: tableName })
                    .iOpenColumnAdaptation();

                removeColumns.forEach(column => {
                    When.onProjectRetrofitObjectPage
                        .onTable({ property: 'toRetrofitObjects', qualifier: tableName })
                        .iRemoveAdaptationColumn(column);
                });

                Then.onProjectRetrofitObjectPage
                    .onTable({ property: 'toRetrofitObjects', qualifier: tableName })
                    .iConfirmColumnAdaptation();
            }
        );

        steps.register(
            /^I should see the '(.*)' table with data$/,
            (tableName, tableContents, _Given, _When, Then) => {
                const expectedRows = dataTableUtils.toTable(tableContents) as TableFields[];
                Then.onProjectRetrofitObjectPage
                    .onTable({ property: 'toRetrofitObjects', qualifier: tableName })
                    .iCheckRows(expectedRows.length);
                expectedRows.forEach(item => {
                    const beCheckingRow = {
                        ['Program ID']: item.programId,
                        ['Object Name / Type']: item.objectNameType.replace(/\\n/g, '\n'),
                        ['Master Name / Type']: item.masterNameType.replace(/\\n/g, '\n'),
                        ['View']: item.view,
                        ['Table Key']: item.tableKey,
                        ['Implementation Status']: item.implementationStatus,
                        ['Target Transport']: item.targetTransport,
                        ['Sequence Dependency']: item.sequenceDependency,
                        ['Categorization Reason']: item.categorizationReason,
                        ['Changed By']: item.changedBy,
                    };

                    Then.onProjectRetrofitObjectPage
                        .onTable({ property: 'toRetrofitObjects', qualifier: tableName })
                        .iCheckRows(beCheckingRow);

                    Then.onProjectRetrofitObjectPage.iCheckImplementationStatus(
                        item.implementationStatus,
                        item.implementationStatusState
                    );
                });
            }
        );

        steps.register(
            /^I search '(.*)' in the '(.*)' table$/,
            function (searchField: string, tableName: string, Given) {
                Given.onProjectRetrofitObjectPage
                    .onTable({ property: 'toRetrofitObjects', qualifier: tableName })
                    .iChangeSearchField(searchField);
            }
        );

        steps.register(
            /^I should see the '(.*)' table with '(.*)' lines$/,
            function (tableName, lineNumber: string, _Given, _When, Then) {
                const parsedLineNumber = Number(lineNumber);
                Then.onProjectRetrofitObjectPage
                    .onTable({ property: 'toRetrofitObjects', qualifier: tableName })
                    .iCheckRows(parsedLineNumber);
            }
        );
    }
}
