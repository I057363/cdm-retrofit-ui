import StepDefinitions from 'sap/ui/test/gherkin/StepDefinitions';
import dataTableUtils from 'sap/ui/test/gherkin/dataTableUtils';
import { navigateToRetrofitAppFromOtherApp } from '../pages/ProjectDetailPage';

interface HeaderFields {
    pageTitle: string;
    sourceProjectName: string;
    targetProjectName: string;
    targetTenant: string;
}

interface FormFields {
    targetFeatureTitle: string;
    workbenchTransport: string;
    customizingTransport: string;
    targetFeatureStatusText: string;
    targetFeatureStatusState: string;
    workbenchTransportStatusText: string;
    workbenchTransportStatusState: string;
    customizingTransportStatusText: string;
    customizingTransportStatusState: string;
}

interface TableFields {
    sourceTransportId: string;
    sourceTransportIdType?: string;
    sourceTransportFeatureTitle: string;
    targetTransportId: string;
    targetTransportIdType?: string;
    targetTransportFeatureTitle: string;
    category: string;
    sequenceDependency: string;
    status: string;
    categoryState?: string; // Optional for backward compatibility
    statusState?: string; // Optional for backward compatibility
    isOpenAutoObjectExist?: boolean; // Optional for backward compatibility
    modificationText?: string;
    createdBy?: string;
    targetEntityText?: string;
    targetIdentifier?: string;
    attributeText?: string;
    valueChangedTo?: string;
    valueChangedFrom?: string;
}

export default class ProjectDetailSteps {
    public static register(steps: StepDefinitions) {
        steps.register(/^I should see the project detail page$/, (_Given, _When, Then) => {
            Then.onProjectDetailPage.iSeeThisPage();
        });

        steps.register(
            /^I should see the project detail page with header data$/,
            function (tableContents, _Given, _When, Then) {
                const expectedRows = dataTableUtils.toTable(tableContents) as HeaderFields[];
                if (expectedRows.length === 0) {
                    throw new Error('No header data provided in tableContents.');
                }

                Then.onProjectDetailPage.onHeader().iCheckTitle(expectedRows[0].pageTitle);

                Then.onProjectDetailPage.iCheckLinkById(
                    'projectDescription--sourceProjectName',
                    expectedRows[0].sourceProjectName,
                );

                Then.onProjectDetailPage.iCheckLinkById(
                    'projectDescription--targetProjectName',
                    expectedRows[0].targetProjectName,
                );
                Then.onProjectDetailPage.iCheckTextById(
                    'projectDescription--system',
                    expectedRows[0].targetTenant,
                );
            },
        );

        steps.register(
            /^I should see the Default Retrofit Targets Section with data$/,
            function (tableContents, _Given, _When, Then) {
                const expectedRows = dataTableUtils.toTable(tableContents) as FormFields[];
                if (expectedRows.length === 0) {
                    throw new Error('No form data provided in tableContents.');
                }

                Then.onProjectDetailPage.iCheckLinkById(
                    'defaultRetrofitFeature::defaultTargetFeatureTitle--defaultTargetFeatureTitle',
                    expectedRows[0].targetFeatureTitle,
                );
                Then.onProjectDetailPage.iCheckLinkById(
                    'defaultRetrofitTransports::defaultWorkbenchTransportId--defaultWorkbenchTransport',
                    expectedRows[0].workbenchTransport,
                );
                Then.onProjectDetailPage.iCheckLinkById(
                    'defaultRetrofitTransports::defaultCustomizingTransportId--defaultCustomizingTransport',
                    expectedRows[0].customizingTransport,
                );

                Then.onProjectDetailPage.iCheckObjectStatusById(
                    'defaultRetrofitFeature::defaultTargetFeatureStatus--defaultTargetFeatureStatus',
                    expectedRows[0].targetFeatureStatusText,
                    expectedRows[0].targetFeatureStatusState,
                );

                Then.onProjectDetailPage.iCheckObjectStatusById(
                    'defaultRetrofitTransports::defaultWorkbenchTransportStatus--defaultWorkbenchTransportStatus',
                    expectedRows[0].workbenchTransportStatusText,
                    expectedRows[0].workbenchTransportStatusState,
                );

                Then.onProjectDetailPage.iCheckObjectStatusById(
                    'defaultRetrofitTransports::defaultCustomizingTransportStatus--defaultCustomizingTransportStatus',
                    expectedRows[0].customizingTransportStatusText,
                    expectedRows[0].customizingTransportStatusState,
                );
            },
        );

        steps.register(
            /^I should see the Items table with data$/,
            function (tableContents, _Given, _When, Then) {
                const expectedRows = dataTableUtils.toTable(tableContents) as TableFields[];
                expectedRows.forEach(item => {
                    const beCheckingRow = {
                        ['Source Transport / Type']: item.sourceTransportId,
                        ['Source Feature']: item.sourceTransportFeatureTitle,
                        ['Target Transport']: item.targetTransportId,
                        ['Sequence Dependency']: item.sequenceDependency,
                        ['Status']: item.status,
                    };

                    Then.onProjectDetailPage.onTable('Retrofit Items').iCheckRows(beCheckingRow);

                    Then.onProjectDetailPage.iCheckCategoryTextInTable(
                        item.sourceTransportId,
                        item.category,
                    );
                });
            },
        );

        steps.register(
            /^I should see the Items table contents with Type$/,
            function (tableContentsType, _Given, _When, Then) {
                const expectedRowsType = dataTableUtils.toTable(tableContentsType) as TableFields[];
                expectedRowsType.forEach((item, index) => {
                    Then.onProjectDetailPage.onTable('Retrofit Items').iCheckCells(index, {
                        ['Source Transport / Type']: { controlType: item.sourceTransportIdType },
                        ['Source Feature']: { controlType: item.sourceTransportFeatureTitle },
                        ['Target Transport']: { controlType: item.targetTransportIdType },
                        ['Target Feature']: { controlType: item.targetTransportFeatureTitle },
                        ['Category']: { controlType: item.category },
                        ['Status']: { controlType: item.status },
                    });

                    Then.onProjectDetailPage.iCheckObjectIdentifierInTable(item.sourceTransportId);
                    Then.onProjectDetailPage.iCheckWrappedLinkInTable(
                        item.sourceTransportId,
                        item.targetTransportId,
                    );
                    Then.onProjectDetailPage.iCheckCategoryStateInTable(
                        item.sourceTransportId,
                        item.categoryState,
                    );
                    Then.onProjectDetailPage.iCheckStatusStateInTable(
                        item.sourceTransportId,
                        item.statusState,
                    );
                });
            },
        );

        steps.register(
            /^I should see the Items table with '(.*)' lines$/,
            function (lineNumber: string, _Given, _When, Then) {
                const parsedLineNumber = Number(lineNumber);
                Then.onProjectDetailPage.onTable('Retrofit Items').iCheckRows(parsedLineNumber);
            },
        );

        steps.register(
            /^I should see the message strip with error message '(.*)'$/,
            function (message: string, _Given, _When, Then) {
                Then.onProjectDetailPage.iCheckMessageStrip(message);
            },
        );

        steps.register(
            /^I should see the Items table with columns$/,
            function (tableColumns, _Given, _When, Then) {
                const columnNames: string[] = tableColumns;
                Then.onProjectDetailPage
                    .onTable({ property: 'toRetrofitHeadData', qualifier: 'RetrofitHeadData' })
                    .iCheckColumns(columnNames.length, {
                        0: { header: columnNames[0] },
                        1: { header: columnNames[1] },
                        2: { header: columnNames[2] },
                        3: { header: columnNames[3] },
                        4: { header: columnNames[4] },
                        5: { header: columnNames[5] },
                        6: { header: columnNames[6] },
                    });
            },
        );

        steps.register(/^I add the columns$/, function (columns, _Given, When, Then) {
            const hiddenColumns: string[] = columns;
            When.onProjectDetailPage
                .onTable({ property: 'toRetrofitHeadData', qualifier: 'RetrofitHeadData' })
                .iOpenColumnAdaptation();

            hiddenColumns.forEach(column => {
                When.onProjectDetailPage
                    .onTable({ property: 'toRetrofitHeadData', qualifier: 'RetrofitHeadData' })
                    .iAddAdaptationColumn(column);
            });
            Then.onProjectDetailPage
                .onTable({ property: 'toRetrofitHeadData', qualifier: 'RetrofitHeadData' })
                .iConfirmColumnAdaptation();
        });

        steps.register(/^I remove the columns$/, function (columns, _Given, When, Then) {
            const removeColumns: string[] = columns;
            When.onProjectDetailPage
                .onTable({ property: 'toRetrofitHeadData', qualifier: 'RetrofitHeadData' })
                .iOpenColumnAdaptation();

            removeColumns.forEach(column => {
                When.onProjectDetailPage
                    .onTable({ property: 'toRetrofitHeadData', qualifier: 'RetrofitHeadData' })
                    .iRemoveAdaptationColumn(column);
            });

            Then.onProjectDetailPage
                .onTable({ property: 'toRetrofitHeadData', qualifier: 'RetrofitHeadData' })
                .iConfirmColumnAdaptation();
        });

        steps.register(/^I reset columns settings$/, function (_Given, When, Then) {
            When.onProjectDetailPage
                .onTable({ property: 'toRetrofitHeadData', qualifier: 'RetrofitHeadData' })
                .iOpenColumnAdaptation();
            When.onProjectDetailPage.iResetColumns();
            Then.onProjectDetailPage
                .onTable({ property: 'toRetrofitHeadData', qualifier: 'RetrofitHeadData' })
                .iConfirmColumnAdaptation();
        });

        steps.register(
            /^I search '(.*)' in the Items table$/,
            function (searchField: string, Given) {
                Given.onProjectDetailPage
                    .onTable({ property: 'toRetrofitHeadData', qualifier: 'RetrofitHeadData' })
                    .iChangeSearchField(searchField);
            },
        );

        steps.register(
            /^Select '(.*)' to do creation$/,
            function (title: string, Given, _When, Then) {
                Then.onProjectDetailPage.iSeeCreateButtonList(title);
                Given.onProjectDetailPage.iClickFeatureOrTransportButton(title);
            },
        );

        steps.register(
            /^I should see the popup with title '(.*)'$/,
            function (title: string, _Given, _When, Then) {
                Then.onProjectDetailPage.iCheckPopupInfo(title);
            },
        );

        steps.register(/^I click create button$/, function (Given) {
            Given.onProjectDetailPage.iClickCreateButton();
        });
        steps.register(/^I press Edit button in project detail page$/, function (Given) {
            Given.onProjectDetailPage.iClickEditButton();
        });
        steps.register(/^I press Save button in project detail page$/, function (Given) {
            Given.onProjectDetailPage.iClickSaveButton();
        });
        steps.register(/^I press Cancel button in project detail page$/, function (Given) {
            Given.onProjectDetailPage.iClickCancelButton();
        });

        steps.register(/^I should see transport is disabled$/, function (_Given, _When, Then) {
            Then.onProjectDetailPage.iSeeTransportDisabled();
        });

        steps.register(
            /^I click the line '(.*)' from Items table in the project detail page$/,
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

                Given.onProjectDetailPage.onTable('Retrofit Items').iPressRow(parsedLineNumber - 1);
            },
        );
        steps.register(
            /^I select the line '(.*)' from Items table in the project detail page$/,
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

                Given.onProjectDetailPage
                    .onTable('Retrofit Items')
                    .iSelectRows(parsedLineNumber - 1);
            },
        );
        steps.register(
            /^I unselect the line '(.*)' from Items table in the project detail page$/,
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

                Given.onProjectDetailPage
                    .onTable('Retrofit Items')
                    .iSelectRows(parsedLineNumber - 1);
            },
        );
        steps.register(
            /^I see the action '(.*)' is enabled$/,
            function (actionName: string, _Give, _When, Then) {
                Then.onProjectDetailPage
                    .onTable('Retrofit Items')
                    .iCheckAction(actionName, { visible: true, enabled: true });
            },
        );
        steps.register(
            /^I see the action '(.*)' is disabled$/,
            function (actionName: string, _Give, _When, Then) {
                Then.onProjectDetailPage
                    .onTable('Retrofit Items')
                    .iCheckAction(actionName, { visible: true, enabled: false });
            },
        );

        steps.register(
            /^I should not see the '(.*)' button$/,
            function (buttonName: string, _Give, _When, Then) {
                Then.onProjectDetailPage.iShouldNotSeeButton(buttonName);
            },
        );

        steps.register(
            /^I navigate to retrofit with project with single tenant$/,
            (Given, _When, Then) => {
                navigateToRetrofitAppFromOtherApp.call(
                    Given,
                    '34039b10-c97d-5c5e-b0c3-3a811a2dc3e8',
                );
                Then.onProjectDetailPage.iSeeThisPage();
            },
        );
        steps.register(
            /^I should see the Default Retrofit feature with edit mode and I check the value help dialog for Default Feature$/,
            function (_Given, _When, Then) {
                Then.onProjectDetailPage.iCheckDefaultRetrofitInputInEditMode(
                    'defaultTargetFeatureTitle',
                    'Default Target Feature',
                    true,
                );
                Then.onProjectDetailPage.iCancelOpenValueHelp();
            },
        );
        steps.register(
            /^I should see the Default workbench transport with edit mode and I check the value help dialog for Default Workbench Transport$/,
            function (_Given, _When, Then) {
                Then.onProjectDetailPage.iCheckDefaultRetrofitInputInEditMode(
                    'defaultWorkbenchTransport',
                    'Default Workbench Transport',
                    true,
                );
                Then.onProjectDetailPage.iCancelOpenValueHelp();
            },
        );
        steps.register(
            /^I should see the Default customizing transport with edit mode and I check the value help dialog for Default Customizing Transport$/,
            function (_Given, _When, Then) {
                Then.onProjectDetailPage.iCheckDefaultRetrofitInputInEditMode(
                    'defaultCustomizingTransport',
                    'Default Customizing Transport',
                    true,
                );
                Then.onProjectDetailPage.iCancelOpenValueHelp();
            },
        );

        steps.register(
            /^I set not existing value '(.*)' for the Default customizing transport$/,
            function (value: string, _Given, When) {
                When.onProjectDetailPage.iSetValueToDefaultCustomizingTransport(value);
            },
        );

        steps.register(
            /^I set valid value '(.*)' for the Default customizing transport$/,
            function (value: string, _Given, When) {
                When.onProjectDetailPage.iSetValueToDefaultCustomizingTransport(value);
            },
        );

        steps.register(
            /^I check Default customizing transport state '(.*)'$/,
            function (state: string, _Given, _When, Then) {
                Then.onProjectDetailPage.iCheckTheValueStateErrorForDefaultCustomizingTransport(
                    state,
                );
            },
        );

        steps.register(
            /^I check Default customizing transport value '(.*)'$/,
            function (value: string, _Given, _When, Then) {
                Then.onProjectDetailPage.iCheckTheValueForDefaultCustomizingTransport(value);
            },
        );

        steps.register(
            /^I should see the target transport for source transport '(.*)' in header is with edit mode$/,
            function (sourceTransportId: string, _Given, _When, Then) {
                Then.onProjectDetailPage.iCheckTargetTransportEditableStatusInHeaderTable(
                    sourceTransportId,
                    'sap.ui.mdc.field.FieldInput',
                    true,
                );
            },
        );
        steps.register(
            /^I should see the target transport for source transport '(.*)' in header is with display mode$/,
            function (sourceTransportId: string, _Given, _When, Then) {
                Then.onProjectDetailPage.iCheckTargetTransportEditableStatusInHeaderTable(
                    sourceTransportId,
                    'sap.fe.macros.controls.FieldWrapper',
                    false,
                );
            },
        );

        steps.register(
            /^I should see the target transport for source transport '(.*)' in header is editable with value help icon$/,
            function (sourceTransportId: string, _Given, _When, Then) {
                Then.onProjectDetailPage.iCheckTargetTransportValueHelpIconExistInHeaderTableSpecificRow(
                    sourceTransportId,
                );
            },
        );

        steps.register(/^I click history button$/, function (Given) {
            Given.onProjectDetailPage.iClickHistoryButton();
        });
        steps.register(/^I click adapt filters button$/, function (Given) {
            Given.onProjectDetailPage.iClickAdaptFiltersButton();
        });
        steps.register(
            /^I could see '(.*)' columns from button adapt filters$/,
            function (columnCount: number, _Given, _When, Then) {
                for (let i = 0; i < columnCount; i++) {
                    Then.onProjectDetailPage.iCheckAdaptFilterColumnVisible(i);
                }
            },
        );
        steps.register(
            /^I should see the history table with columns$/,
            function (tableColumns, _Given, _When, Then) {
                const columnNames: string[] = tableColumns;
                columnNames.forEach(columnName => {
                    Then.onProjectDetailPage.iCheckHistoryTableColumnVisible(columnName);
                });
            },
        );
        steps.register(
            /^I should see the history table with data$/,
            function (tableContents, _Given, _When, Then) {
                const expectedRows = dataTableUtils.toTable(tableContents) as TableFields[];
                expectedRows.forEach(row => {
                    Then.onProjectDetailPage.iCheckHistoryTableRowContent(0, {
                        modificationText: row.modificationText,
                        createdBy: row.createdBy,
                        targetEntityText: row.targetEntityText,
                        targetIdentifier: row.targetIdentifier,
                        attributeText: row.attributeText,
                        valueChangedTo: row.valueChangedTo,
                        valueChangedFrom: row.valueChangedFrom,
                    });
                });
            },
        );

        steps.register(
            /^I should see three Segmented Buttons with counts in the retrofit head data section$/,
            function (segmentedButtons, _Given, _When, Then) {
                const expectedButtons: string[] = segmentedButtons;
                Then.onProjectDetailPage.iCheckSegmentedButtonWithCountsInRetrofitHeadDataSection(
                    expectedButtons,
                );
            },
        );
        steps.register(/^I click the Button '(.*)'$/, function (buttonName: string, Given) {
            Given.onProjectDetailPage.iClickSegmentedButtonInRetrofitHeadDataSection(buttonName);
        });
        steps.register(
            /^I filter retrofit status '(.*)'$/,
            function (status: string, _Given, When) {
                When.onProjectDetailPage
                    .onTable({ property: 'toRetrofitHeadData', qualifier: 'RetrofitHeadData' })
                    .iChangeFilterField('Status', status);
            },
        );
        steps.register(/^I confirm filter retrofit status$/, function (_Given, When) {
            When.onProjectDetailPage.iConfirmFilterDialog();
        });
        steps.register(/^I clear filter retrofit status$/, function (Given) {
            Given.onProjectDetailPage
                .onTable({ property: 'toRetrofitHeadData', qualifier: 'RetrofitHeadData' })
                .iOpenFilterDialog();
            Given.onProjectDetailPage.iResetColumns();
            Given.onProjectDetailPage
                .onTable({ property: 'toRetrofitHeadData', qualifier: 'RetrofitHeadData' })
                .iConfirmFilterDialog();
        });

        steps.register(/^I click the OK button in popup$/, function (_Given, When) {
            When.onProjectDetailPage.iClickOkButtonInSavePopup();
        });

        steps.register(/^I click the Cancel button in popup$/, function (_Given, When) {
            When.onProjectDetailPage.iClickCancelButtonInSavePopup();
        });

        steps.register(
            /^I click '(.*)' button and close the feature popup$/,
            function (buttonName: string, _Given, When) {
                When.onProjectDetailPage.iClickButtonInFeaturePopup(buttonName);
            },
        );

        steps.register(
            /^I click '(.*)' button and close the transport popup$/,
            function (buttonName: string, _Given, When) {
                When.onProjectDetailPage.iClickButtonInTransportPopup(buttonName);
            },
        );

        steps.register(/^I close the history popup$/, function (_Given, When) {
            When.onProjectDetailPage.iCloseHistoryPopup();
        });
    }
}
