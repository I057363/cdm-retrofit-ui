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

interface ImplementationStatusColumns {
    implementationStatus: string;
    implementationStatusState: string;
}

const categoryManual = 'Manual';
const categoryAuto = 'Automatic';
const categoryMixed = 'Mixed';

export default class ProjectRetrofitObjectSteps {
    public static register(steps: StepDefinitions) {
        steps.register(/^I should see the Retrofit Object page$/, (_Given, _When, Then) => {
            Then.onProjectRetrofitObjectPage.iSeeThisPage();
        });

        steps.register(
            /^I click the Full Screen button on the Retrofit Object page$/,
            (_Given, _When) => {
                _When.onProjectRetrofitObjectPage.iClickFullScreenButton();
            },
        );
        steps.register(
            /^I should see the Retrofit Object page with header data$/,
            (tableContents, _Given, When, Then) => {
                When.onProjectRetrofitObjectPage.iClickFullScreenButton();
                const expectedHeaderFields = dataTableUtils.toTable(
                    tableContents,
                ) as HeaderFields[];
                Then.onProjectRetrofitObjectPage
                    .onHeader()
                    .iCheckTitle(
                        expectedHeaderFields[0].title,
                        expectedHeaderFields[0].titleDescription,
                    );

                Then.onProjectRetrofitObjectPage.iCheckObjectStatusById(
                    'com.sap.calm.imp.cdm.retrofit.ui::RetrofitProjectsObjectSubPage--objectHeaderDescription--objectHeaderObjectStatusStatus',
                    expectedHeaderFields[0].statusText,
                    expectedHeaderFields[0].statusState,
                );

                if (
                    categoryManual == expectedHeaderFields[0].category ||
                    categoryMixed == expectedHeaderFields[0].category
                ) {
                    Then.onProjectRetrofitObjectPage.iCheckObjectStatusById(
                        'com.sap.calm.imp.cdm.retrofit.ui::RetrofitProjectsObjectSubPage--objectHeaderDescription--objectStatusCategoryManual',
                        expectedHeaderFields[0].categoryManualText,
                        expectedHeaderFields[0].categoryManualState,
                    );
                }
                if (
                    categoryAuto == expectedHeaderFields[0].category ||
                    categoryMixed == expectedHeaderFields[0].category
                ) {
                    Then.onProjectRetrofitObjectPage.iCheckObjectStatusById(
                        'com.sap.calm.imp.cdm.retrofit.ui::RetrofitProjectsObjectSubPage--objectHeaderDescription--objectStatusCategoryAutomatic',
                        expectedHeaderFields[0].categoryAutoText,
                        expectedHeaderFields[0].categoryAutoState,
                    );
                }

                Then.onProjectRetrofitObjectPage.iCheckTextById(
                    'com.sap.calm.imp.cdm.retrofit.ui::RetrofitProjectsObjectSubPage--objectHeaderDescription--objectHeaderObjectStatusDescription',
                    expectedHeaderFields[0].description,
                );
            },
        );

        steps.register(
            /^I should see the Retrofit Object page with tabs$/,
            (tabs, _Given, _When, Then) => {
                const tabList: string[] = tabs;
                Then.onProjectRetrofitObjectPage.iSeeTabs(tabList);
            },
        );

        steps.register(/^I go to section '(.*)'$/, (section: string, _Given, When) => {
            When.onProjectRetrofitObjectPage.iGoToSection(section);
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
            },
        );

        steps.register(
            /^I should see the '(.*)' table with columns$/,
            function (tableName, tableColumns, _Given, _When, Then) {
                const columnNames: string[] = tableColumns;
                const columnsConfig = {};
                for (let i = 0; i < columnNames.length; i++) {
                    columnsConfig[i] = { header: columnNames[i] };
                }
                Then.onProjectRetrofitObjectPage
                    .onTable({ property: 'toRetrofitObjects', qualifier: tableName })
                    .iCheckColumns(columnNames.length, columnsConfig);
            },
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
            },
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
            },
        );

        steps.register(
            /^I check sequenceDependency of table '(.*)'$/,
            (tableName, sequenceDependencies, _Given, _When, Then) => {
                Then.onProjectRetrofitObjectPage
                    .onTable({ property: 'toRetrofitObjects', qualifier: tableName })
                    .iCheckRows(sequenceDependencies.length);
                sequenceDependencies.forEach(item => {
                    const beCheckingRow = {
                        ['Sequence Dependency']: item,
                    };

                    Then.onProjectRetrofitObjectPage
                        .onTable({ property: 'toRetrofitObjects', qualifier: tableName })
                        .iCheckRows(beCheckingRow);
                });
            },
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
                        ['Categorization Reason']: item.categorizationReason,
                        ['Changed By']: item.changedBy,
                    };

                    Then.onProjectRetrofitObjectPage
                        .onTable({ property: 'toRetrofitObjects', qualifier: tableName })
                        .iCheckRows(beCheckingRow);
                });
            },
        );

        steps.register(/^I check implementationStatus$/, (tableContents, _Given, _When, Then) => {
            const expectedRows = dataTableUtils.toTable(
                tableContents,
            ) as ImplementationStatusColumns[];
            expectedRows.forEach(item => {
                Then.onProjectRetrofitObjectPage.iCheckImplementationStatus(
                    item.implementationStatus,
                    item.implementationStatusState,
                );
            });
        });

        steps.register(
            /^I search '(.*)' in the '(.*)' table$/,
            function (searchField: string, tableName: string, Given) {
                Given.onProjectRetrofitObjectPage
                    .onTable({ property: 'toRetrofitObjects', qualifier: tableName })
                    .iChangeSearchField(searchField);
            },
        );

        steps.register(
            /^I should see the '(.*)' table with '(.*)' lines$/,
            function (tableName, lineNumber: string, _Given, _When, Then) {
                const parsedLineNumber = Number(lineNumber);
                Then.onProjectRetrofitObjectPage
                    .onTable({ property: 'toRetrofitObjects', qualifier: tableName })
                    .iCheckRows(parsedLineNumber);
            },
        );

        steps.register(
            /^I could see reject button is '(.*)'$/,
            function (available: string, _Given, _When, Then) {
                _When.onProjectRetrofitObjectPage.iClickFullScreenButton();
                Then.onProjectRetrofitObjectPage.iSeeRejectButton(available);
            },
        );

        steps.register(/^I press Edit button in Object Page$/, function (_Given) {
            _Given.onProjectRetrofitObjectPage.iClickEditButton();
        });
        steps.register(/^I press Save button in Object Page$/, function (_Given) {
            _Given.onProjectRetrofitObjectPage.iClickSaveButton();
        });
        steps.register(/^I press Cancel button in Object Page$/, function (_Given) {
            _Given.onProjectRetrofitObjectPage.iClickCancelButton();
        });

        steps.register(
            /^I check implementation status of Object Page in Manual table is in edit mode$/,
            function (_Given, _When, Then) {
                Then.onProjectRetrofitObjectPage.iCheckImplementationStatusIsEditable(true);
            },
        );
        steps.register(
            /^I check target transport of Object Page in Manual table is in edit mode$/,
            function (_Given, _When, Then) {
                Then.onProjectRetrofitObjectPage.iCheckTargetTransportInManualTableIsEditable(true);
            },
        );
        steps.register(
            /^I check implementation status in Automatic table of Object Page is Not editable$/,
            function (_Given, _When, Then) {
                Then.onProjectRetrofitObjectPage.iAssertImplementationStatusInAutomaticTableNotEditable();
            },
        );
        steps.register(
            /^I check target transport in Automatic table of Object Page is Not editable$/,
            function (_Given, _When, Then) {
                Then.onProjectRetrofitObjectPage.iAssertTargetTransportInAutomaticTableNotEditable();
            },
        );
        steps.register(
            /^I check target transport for ObjectID (.*) with OPEN implementation status in Manual table has value help icon and clickable$/,
            function (objectId: string, _Given, _When, Then) {
                Then.onProjectRetrofitObjectPage.iCheckTargetTransportValueHelpIconClickableByObjectId(
                    objectId,
                );
            },
        );

        steps.register(/^I click the full screen button$/, (_Given, When) => {
            When.onProjectRetrofitObjectPage.iClickFullScreenButton();
        });

        steps.register(
            /^I should not see the '(.*)' button in object page$/,
            function (buttonName: string, _Given, _When, Then) {
                Then.onProjectRetrofitObjectPage.iShouldNotSeeButton(buttonName);
            },
        );

        steps.register(/^I should see the Mass Edit button$/, function (_Given, _When, Then) {
            Then.onProjectRetrofitObjectPage.iSeeMassEditButton();
        });
        steps.register(/^I select all the line items in the object page$/, function (_Given, When) {
            When.onProjectRetrofitObjectPage.iSelectAllLineItems();
        });
        steps.register(/^I press the Mass Edit button$/, function (_Given, When) {
            When.onProjectRetrofitObjectPage.iClickMassEditButton();
        });
        steps.register(
            /^I should see the Mass Edit dialog with two editable fields$/,
            function (_Given, _When, Then) {
                [
                    { key: 'targetTransportId', label: 'Target Transport' },
                    { key: 'implementationStatus', label: 'Implementation Status' },
                ].forEach(field => {
                    Then.onProjectRetrofitObjectPage.iCheckMassEditDialogFieldLabel(
                        field.key,
                        field.label,
                    );
                    Then.onProjectRetrofitObjectPage.iCheckMassEditDialogFieldEditable(
                        field.key,
                        field.label,
                    );
                });
            },
        );
        steps.register(
            /^I select '(.*)' for Implementation Status field in Mass Edit dialog$/,
            function (implementationStatusOption: string, _Given, When) {
                When.onProjectRetrofitObjectPage.iSelectEnterNewValueForField(
                    'implementationStatus',
                    'Implementation Status',
                );
                When.onProjectRetrofitObjectPage.iSetFieldInputWithOption(
                    'implementationStatus',
                    implementationStatusOption,
                );
            },
        );
        steps.register(
            /^I select '(.*)' for Target Transport field in Mass Edit dialog$/,
            function (targetTransportOption: string, _Given, When) {
                When.onProjectRetrofitObjectPage.iSelectEnterNewValueForField(
                    'targetTransportId',
                    'Target Transport',
                );
                When.onProjectRetrofitObjectPage.iSetFieldInputWithOption(
                    'targetTransportId',
                    targetTransportOption,
                );
            },
        );
        steps.register(/^I confirm and close Mass Edit dialog$/, function (_Given, When) {
            When.onProjectRetrofitObjectPage.iConfirmAndCloseMassEditDialog();
        });
        steps.register(
            /^I should see the '(.*)' table with data in edit mode$/,
            (tableName, tableContents, _Given, _When, Then) => {
                const expectedRows = dataTableUtils.toTable(tableContents) as TableFields[];
                Then.onProjectRetrofitObjectPage
                    .onTable({ property: 'toRetrofitObjects', qualifier: tableName })
                    .iCheckRows(expectedRows.length);
                expectedRows.forEach((item, index) => {
                    const beCheckingRow = {
                        ['Program ID']: item.programId,
                        ['Object Name / Type']: item.objectNameType.replace(/\\n/g, '\n'),
                        ['Master Name / Type']: item.masterNameType.replace(/\\n/g, '\n'),
                        ['View']: item.view,
                        ['Table Key']: item.tableKey,
                        ['Categorization Reason']: item.categorizationReason,
                        ['Changed By']: item.changedBy,
                    };

                    Then.onProjectRetrofitObjectPage
                        .onTable({ property: 'toRetrofitObjects', qualifier: tableName })
                        .iCheckRows(beCheckingRow);

                    Then.onProjectRetrofitObjectPage
                        .onTable({ property: 'toRetrofitObjects', qualifier: tableName })
                        .iCheckCells(index, { 'Implementation Status': item.implementationStatus });
                    Then.onProjectRetrofitObjectPage
                        .onTable({ property: 'toRetrofitObjects', qualifier: tableName })
                        .iCheckCells(index, { 'Target Transport': item.targetTransport });
                });
            },
        );
        steps.register(/^I cancel without saving$/, function (_Given, When) {
            // Starting from 1.136.8, if the change is made by mass edit only, there is no further confirmation popup, click cancel button will cancel the change directly. This
            // looks like a SAPUI5 bug but not sure, let's wait new upgrade and see whether the behavior is changed or not.
            When.onProjectRetrofitObjectPage.iClickCancelButton();
        });
        steps.register(
            /^I click '(.*)' on reject popup$/,
            function (buttonLabel: string, _Given, When) {
                When.onProjectRetrofitObjectPage.iClickButtonOnRejectPopup(buttonLabel);
            },
        );
    }
}
