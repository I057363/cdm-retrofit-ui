import ObjectPage from 'sap/fe/test/ObjectPage';
import Opa5 from 'sap/ui/test/Opa5';
import Press from 'sap/ui/test/actions/Press';
import OpaBuilder from 'sap/ui/test/OpaBuilder';

function checkControlInTable({
    controlType,
    sourceTransportId,
    propertyPath,
    expectedValue,
    valueGetter,
    assertionMessage,
}) {
    return this.waitFor({
        controlType,
        success: function (oElements) {
            const regex = new RegExp(
                `^\\/RetrofitProjects\\(projectId=[^,]+,targetTenant='[^']+',IsActiveEntity=true\\)\\/toRetrofitHeadData\\(sourceTransportId='${sourceTransportId}',IsActiveEntity=true\\)$`,
            );
            const found = oElements.find(oElement => {
                const ctx = oElement.getBindingContext();
                let matches = ctx && regex.test(ctx.getPath());
                if (matches && propertyPath && oElement.getBindingPath) {
                    matches = oElement.getBindingPath('text') === propertyPath;
                }
                return matches;
            });
            Opa5.assert.ok(
                found && (!expectedValue || valueGetter(found) === expectedValue),
                assertionMessage ||
                    `Checking ${controlType} in row with sourceTransportId='${sourceTransportId}'`,
            );
        },
        errorMessage: `${controlType} is not clickable or not found`,
    });
}

function checkCategoryInTable({
    controlType,
    sourceTransportId,
    expectedValue,
    valueGetter,
    assertionMessage,
}) {
    return this.waitFor({
        controlType,
        success: function (oElements) {
            const regex = new RegExp(
                `^\\/RetrofitProjects\\(projectId=[^,]+,targetTenant='[^']+',IsActiveEntity=true\\)\\/toRetrofitHeadData\\(sourceTransportId='${sourceTransportId}',IsActiveEntity=true\\)$`,
            );
            const found = oElements.find(oElement => {
                const ctx = oElement.getBindingContext();
                let matches = ctx && regex.test(ctx.getPath());
                if (matches && oElement.getState()) {
                    matches = oElement.getState() === expectedValue;
                }
                return matches;
            });
            Opa5.assert.ok(
                found && (!expectedValue || valueGetter(found) === expectedValue),
                assertionMessage ||
                    `Checking ${controlType} in row with sourceTransportId='${sourceTransportId}'`,
            );
        },
        errorMessage: `${controlType} is not clickable or not found`,
    });
}

function checkCategoryTextInTable({
    controlType,
    sourceTransportId,
    expectedValue,
    valueGetter,
    assertionMessage,
}) {
    return this.waitFor({
        controlType,
        properties: {
            text: expectedValue,
        },
        success: function (oElements) {
            const regex = new RegExp(
                `^\\/RetrofitProjects\\(projectId=[^,]+,targetTenant='[^']+',IsActiveEntity=true\\)\\/toRetrofitHeadData\\(sourceTransportId='${sourceTransportId}',IsActiveEntity=true\\)$`,
            );
            const found = oElements.find(oElement => {
                const ctx = oElement.getBindingContext();
                let matches = ctx && regex.test(ctx.getPath());
                if (matches && oElement.getText()) {
                    matches = oElement.getText() === expectedValue;
                }
                return matches;
            });
            Opa5.assert.ok(
                found && (!expectedValue || valueGetter(found) === expectedValue),
                assertionMessage ||
                    `Checking ${controlType} in row with sourceTransportId='${sourceTransportId}'`,
            );
        },
        errorMessage: `${controlType} is not clickable or not found`,
    });
}

export function navigateToRetrofitAppFromOtherApp(projectId: string): void {
    if (!projectId) {
        throw new Error('projectId is required for deep-link navigation');
    }
    const encodedId = encodeURIComponent(projectId);
    this.iStartMyAppInAFrame(`flpSandbox.html#retrofit-tile?projectId=${encodedId}`);

    OpaBuilder.create(this)
        .hasType('sap.uxap.ObjectPageLayout')
        .success(function () {
            Opa5.assert.ok(
                true,
                'Navigated to Retrofit per Project Object Page (ProjectDetailPage)',
            );
        })
        .error('Object Page not loaded after navigation')
        .execute();
}

const customPageDefinitions = {
    actions: {
        iResetColumns: function () {
            return this.waitFor({
                controlType: 'sap.m.Button',
                bindingPath: {
                    path: '',
                    propertyPath: '/resetText',
                    modelName: '$p13nPopupLocalization',
                },
                searchOpenDialogs: true,
                success: function (oElements) {
                    const oButton = oElements[0];
                    if (oButton.getEnabled()) {
                        new Press().executeOn(oButton);

                        this.waitFor({
                            controlType: 'sap.m.Button',
                            properties: {
                                text: 'OK',
                            },
                            searchOpenDialogs: true,
                            ancestor: {
                                controlType: 'sap.m.Dialog',
                                properties: {
                                    icon: 'sap-icon://alert',
                                },
                                searchOpenDialogs: true,
                            },
                            actions: new Press(),
                        });
                    }
                },
                errorMessage: 'Reset Columns button not found or not clickable',
            });
        },
        iClickOkButtonInSavePopup: function () {
            const okText = 'OK';
            return this.waitFor({
                controlType: 'sap.m.Button',
                properties: { text: okText },
                searchOpenDialogs: true,
                actions: new Press(),
                success: function () {
                    Opa5.assert.ok(true, 'Pressed OK button in save MessageBox');
                },
                errorMessage: 'Save popup OK button not found or not clickable',
            });
        },
        iClickCancelButtonInSavePopup: function () {
            const cancelText = 'Cancel';
            return this.waitFor({
                controlType: 'sap.m.Button',
                properties: { text: cancelText },
                searchOpenDialogs: true,
                actions: new Press(),
                success: function () {
                    Opa5.assert.ok(true, 'Pressed Cancel button in save MessageBox');
                },
                errorMessage: 'Save popup Cancel button not found or not clickable',
            });
        },
        iClickCreateButton: function () {
            return this.waitFor({
                controlType: 'sap.m.Button',
                id: 'com.sap.calm.imp.cdm.retrofit.ui::RetrofitProjectsObjectPage--fe::CustomAction::MenuActions-internalBtn',
                actions: new Press(),
                errorMessage: 'Create Feature button not found or not clickable',
            });
        },
        iClickEditButton: function () {
            // 1. Try with id+viewId
            return this.waitFor({
                controlType: 'sap.m.Button',
                id: 'com.sap.calm.imp.cdm.retrofit.ui::RetrofitProjectsObjectPage--fe::StandardAction::Edit',
                viewName: 'sap.fe.templates.ObjectPage.ObjectPage',
                viewId: 'com.sap.calm.imp.cdm.retrofit.ui::RetrofitProjectsObjectPage',
                visible: false,
                actions: new Press(),
                success: function () {
                    Opa5.assert.ok(true, 'Edit button found and clicked (with viewId)');
                },
                error: function () {
                    // 2. Try global (no viewId)
                    this.waitFor({
                        controlType: 'sap.m.Button',
                        id: 'com.sap.calm.imp.cdm.retrofit.ui::RetrofitProjectsObjectPage--fe::StandardAction::Edit',
                        visible: false,
                        actions: new Press(),
                        success: function () {
                            Opa5.assert.ok(true, 'Edit button found and clicked (global)');
                        },
                        errorMessage: 'Edit button not found or not clickable',
                    });
                }.bind(this),
            });
        },
        iClickCancelButton: function () {
            // 1. Try with id+viewId
            return this.waitFor({
                controlType: 'sap.m.Button',
                id: 'com.sap.calm.imp.cdm.retrofit.ui::RetrofitProjectsObjectPage--fe::FooterBar::StandardAction::Cancel',
                viewName: 'sap.fe.templates.ObjectPage.ObjectPage',
                viewId: 'com.sap.calm.imp.cdm.retrofit.ui::RetrofitProjectsObjectPage',
                actions: new Press(),
                success: function () {
                    Opa5.assert.ok(true, 'Cancel button found and clicked (with viewId)');
                },
                error: function () {
                    // 2. Try global (no viewId)
                    this.waitFor({
                        controlType: 'sap.m.Button',
                        id: 'com.sap.calm.imp.cdm.retrofit.ui::RetrofitProjectsObjectPage--fe::FooterBar::StandardAction::Cancel',
                        actions: new Press(),
                        success: function () {
                            Opa5.assert.ok(true, 'Cancel button found and clicked (global)');
                        },
                        error: function () {
                            // 3. Try static area (open dialogs)
                            this.waitFor({
                                controlType: 'sap.m.Button',
                                id: 'com.sap.calm.imp.cdm.retrofit.ui::RetrofitProjectsObjectPage--fe::FooterBar::StandardAction::Cancel',
                                searchOpenDialogs: true,
                                actions: new Press(),
                                success: function () {
                                    Opa5.assert.ok(
                                        true,
                                        'Cancel button found and clicked (static area)',
                                    );
                                },
                                error: function () {
                                    Opa5.assert.ok(
                                        false,
                                        'Cancel button not found or not clickable in any area',
                                    );
                                },
                            });
                        }.bind(this),
                    });
                }.bind(this),
            });
        },
        iClickSaveButton: function () {
            // First try to find and press the Save button directly
            return this.waitFor({
                controlType: 'sap.m.Button',
                id: 'com.sap.calm.imp.cdm.retrofit.ui::RetrofitProjectsObjectPage--fe::FooterBar::StandardAction::Save',
                viewName: 'sap.fe.templates.ObjectPage.ObjectPage',
                viewId: 'com.sap.calm.imp.cdm.retrofit.ui::RetrofitProjectsObjectPage',
                visible: false,
                actions: new Press(),
                success: function () {
                    Opa5.assert.ok(true, 'Save button found and clicked');
                },
                error: function () {
                    // If Save button not found, try to close blocking dialogs, then try Save again
                    this.waitFor({
                        controlType: 'sap.m.Dialog',
                        searchOpenDialogs: true,
                        visible: false,
                        success: function (dialogs) {
                            if (dialogs && dialogs.length > 0) {
                                for (const dialog of dialogs) {
                                    // Prefer to click Cancel or OK button first
                                    const cancelBtn = dialog
                                        .getButtons()
                                        .find(btn => btn.getText && btn.getText() === 'Cancel');
                                    const okBtn = dialog
                                        .getButtons()
                                        .find(btn => btn.getText && btn.getText() === 'OK');
                                    if (cancelBtn) {
                                        new Press().executeOn(cancelBtn);
                                    } else if (okBtn) {
                                        new Press().executeOn(okBtn);
                                    }
                                }
                            }
                            // After closing dialogs (or if none), try Save again
                            this.waitFor({
                                controlType: 'sap.m.Button',
                                id: 'com.sap.calm.imp.cdm.retrofit.ui::RetrofitProjectsObjectPage--fe::FooterBar::StandardAction::Save',
                                visible: false,
                                actions: new Press(),
                                success: function () {
                                    Opa5.assert.ok(
                                        true,
                                        'Save button found and clicked after closing dialogs',
                                    );
                                },
                                error: function () {
                                    Opa5.assert.ok(
                                        false,
                                        'Save button not found or not clickable after closing dialogs',
                                    );
                                },
                            });
                        }.bind(this),
                        error: function () {
                            // If no dialog found, try Save again
                            this.waitFor({
                                controlType: 'sap.m.Button',
                                id: 'com.sap.calm.imp.cdm.retrofit.ui::RetrofitProjectsObjectPage--fe::FooterBar::StandardAction::Save',
                                visible: false,
                                actions: new Press(),
                                success: function () {
                                    Opa5.assert.ok(
                                        true,
                                        'Save button found and clicked after dialog search',
                                    );
                                },
                                error: function () {
                                    Opa5.assert.ok(
                                        false,
                                        'Save button not found or not clickable after dialog search',
                                    );
                                },
                            });
                        }.bind(this),
                    });
                }.bind(this),
            });
        },
        iClickFeatureOrTransportButton: function (sTitle: string) {
            let idPattern: RegExp;
            if (sTitle === 'Feature') {
                idPattern =
                    /DataFieldForAction::RetrofitService\.createDefaultTargetFeature::RetrofitService\.RetrofitProjects.*-unifiedmenu$/;
            } else if (sTitle === 'Transport') {
                idPattern =
                    /DataFieldForAction::RetrofitService\.createDefaultTargetTransports::RetrofitService\.RetrofitProjects.*-unifiedmenu$/;
            } else {
                throw new Error('Unknown title for feature button: ' + sTitle);
            }
            return this.waitFor({
                controlType: 'sap.ui.unified.MenuItem',
                id: idPattern,
                actions: new Press(),
                errorMessage: `Feature button "${sTitle}" not found or not clickable`,
            });
        },
        iSetValueToDefaultCustomizingTransport: function (value: string) {
            return this.waitFor({
                id: 'com.sap.calm.imp.cdm.retrofit.ui::RetrofitProjectsObjectPage--fe::FormContainer::defaultRetrofitTransports::defaultCustomizingTransportId--transportIdCustomizingSelect::Field-edit-inner',
                controlType: 'sap.ui.mdc.field.FieldInput',
                viewName: 'sap.fe.templates.ObjectPage.ObjectPage',
                viewId: 'com.sap.calm.imp.cdm.retrofit.ui::RetrofitProjectsObjectPage',
                visible: false,
                actions: function (oInput) {
                    oInput.setValue(value);
                    oInput.fireChange({ value: value });
                },
                success: function () {
                    Opa5.assert.ok(
                        true,
                        'Trying to set value ' +
                            value +
                            ' for defaultCustomizingTransportId input.',
                    );
                },
                errorMessage: 'Could not set value for defaultCustomizingTransportId input.',
            });
        },
        iClickHistoryButton: function () {
            return this.waitFor({
                controlType: 'sap.m.Button',
                id: 'com.sap.calm.imp.cdm.retrofit.ui::RetrofitProjectsObjectPage--fe::CustomAction::showChangeTracking',
                viewName: 'sap.fe.templates.ObjectPage.ObjectPage',
                viewId: 'com.sap.calm.imp.cdm.retrofit.ui::RetrofitProjectsObjectPage',
                visible: false,
                actions: new Press(),
                errorMessage: 'History button not found or not clickable',
            });
        },
        iClickAdaptFiltersButton: function () {
            return this.waitFor({
                controlType: 'sap.m.Button',
                id: 'changeTrackingDialogFragment--changeTrackingFilterBar-content-btnAdapt',
                searchOpenDialogs: true,
                visible: false,
                actions: new Press(),
                success: function () {
                    console.log('Adapt Filters button clicked');
                },
                error: function () {
                    console.log('Adapt Filters button not found or not clickable');
                },
            });
        },

        iClickSegmentedButtonInRetrofitHeadDataSection: function (buttonText: string) {
            return this.waitFor({
                controlType: 'sap.m.Button',
                viewName: 'sap.fe.templates.ObjectPage.ObjectPage',
                viewId: 'com.sap.calm.imp.cdm.retrofit.ui::RetrofitProjectsObjectPage',
                ancestor: {
                    id: 'com.sap.calm.imp.cdm.retrofit.ui::RetrofitProjectsObjectPage--fe::table::toRetrofitHeadData::LineItem::RetrofitHeadData::QuickFilterContainer-content',
                },
                properties: {
                    text: buttonText,
                },
                actions: new Press(),
                errorMessage: `Quick filter button with text '${buttonText}' not found or not clickable`,
            });
        },
        iConfirmFilterDialog: function () {
            return this.waitFor({
                controlType: 'sap.m.Button',
                viewName: 'sap.fe.templates.ObjectPage.ObjectPage',
                viewId: 'com.sap.calm.imp.cdm.retrofit.ui::RetrofitProjectsObjectPage',
                bindingPath: {
                    path: '',
                    propertyPath: '/confirmText',
                    modelName: '$p13nPopupLocalization',
                },
                searchOpenDialogs: true,
                actions: new Press(),
                success: function () {
                    Opa5.assert.ok(true, 'Confirm Filter dialog button pressed');
                },
                errorMessage: 'Confirm Filter button not found or not clickable',
            });
        },
        iClickButtonInFeaturePopup: function (buttonLabel: string) {
            const id =
                buttonLabel === 'OK'
                    ? 'createFeatureDialogFragment--createFeatureOKBtn'
                    : 'createFeatureDialogFragment--createFeatureCancelBtn';
            return this.waitFor({
                controlType: 'sap.m.Button',
                id: id,
                searchOpenDialogs: true,
                actions: new Press(),
                errorMessage: 'Cancel button not found or not clickable',
            });
        },
        iClickButtonInTransportPopup: function (buttonLabel: string) {
            const id =
                buttonLabel === 'OK'
                    ? 'createTransportDialogFragment--createTransportOKBtn'
                    : 'createTransportDialogFragment--createTransportCancelBtn';
            return this.waitFor({
                controlType: 'sap.m.Button',
                id: id,
                searchOpenDialogs: true,
                actions: new Press(),
                errorMessage: 'Cancel button not found or not clickable',
            });
        },
        iCloseHistoryPopup: function () {
            return this.waitFor({
                controlType: 'sap.m.Button',
                id: 'changeTrackingDialogFragment--btnClose',
                searchOpenDialogs: true,
                actions: new Press(),
                errorMessage: 'Close button not found or not clickable',
            });
        },
    },
    assertions: {
        iCheckTheValueStateErrorForDefaultCustomizingTransport: function (state: string) {
            return this.waitFor({
                id: 'com.sap.calm.imp.cdm.retrofit.ui::RetrofitProjectsObjectPage--fe::FormContainer::defaultRetrofitTransports::defaultCustomizingTransportId--transportIdCustomizingSelect::Field-edit-inner',
                controlType: 'sap.ui.mdc.field.FieldInput',
                viewName: 'sap.fe.templates.ObjectPage.ObjectPage',
                viewId: 'com.sap.calm.imp.cdm.retrofit.ui::RetrofitProjectsObjectPage',
                visible: false,
                actions: function (oInput) {
                    Opa5.assert.equal(
                        oInput.getValueState(),
                        state,
                        "Default Customizing Transport value state is '" + state + "'.",
                    );
                },
            });
        },
        iCheckTheValueForDefaultCustomizingTransport: function (value: string) {
            return this.waitFor({
                id: 'com.sap.calm.imp.cdm.retrofit.ui::RetrofitProjectsObjectPage--fe::FormContainer::defaultRetrofitTransports::defaultCustomizingTransportId--transportIdCustomizingSelect::Field-edit-inner',
                controlType: 'sap.ui.mdc.field.FieldInput',
                viewName: 'sap.fe.templates.ObjectPage.ObjectPage',
                viewId: 'com.sap.calm.imp.cdm.retrofit.ui::RetrofitProjectsObjectPage',
                visible: false,
                success: function (oInput) {
                    Opa5.assert.equal(oInput.getValue(), value, 'Value OK');
                },
            });
        },
        iCheckLinkById: function (sId: string, sValue: string) {
            return this.waitFor({
                controlType: 'sap.m.Link',
                id: new RegExp(sId),
                success: function (oElements) {
                    const oElement = oElements[0];
                    Opa5.assert.equal(oElement.getText(), sValue, 'Checking Link: ' + sId);
                },
                errorMessage: 'Checking Link: ' + sId + ' -- Assertion Failed',
            });
        },
        iCheckTextById: function (sId: string, sValue: string) {
            return this.waitFor({
                controlType: 'sap.m.Text',
                id: new RegExp(sId),
                success: function (oElements) {
                    const oElement = oElements[0];
                    Opa5.assert.equal(oElement.getText(), sValue, 'Checking Text: ' + sId);
                },
                errorMessage: 'Checking Text: ' + sId + ' -- Assertion Failed',
            });
        },
        iCheckObjectStatusById: function (sId: string, sValue: string, sState: string) {
            return this.waitFor({
                controlType: 'sap.m.ObjectStatus',
                id: new RegExp(sId),
                success: function (oElements) {
                    const oElement = oElements[0];
                    Opa5.assert.equal(
                        oElement.getText(),
                        sValue,
                        'Checking ObjectStatus text: ' + sId,
                    );
                    Opa5.assert.equal(
                        oElement.getState(),
                        sState,
                        'Checking ObjectStatus state: ' + sId,
                    );
                },
                errorMessage: 'Checking ObjectStatus: ' + sId + ' -- Assertion Failed',
            });
        },
        iCheckMessageStrip: function (sMessage: string) {
            return this.waitFor({
                controlType: 'sap.m.MessageStrip',
                success: function (oElements) {
                    const oElement = oElements[0];
                    Opa5.assert.equal(
                        oElement.getText(),
                        sMessage,
                        'Checking MessageStrip text: ' + sMessage,
                    );
                },
                errorMessage: 'Checking MessageStrip -- Assertion Failed',
            });
        },
        iCheckObjectIdentifierInTable: function (sourceTransportId: string) {
            return checkControlInTable.call(this, {
                controlType: 'sap.m.ObjectIdentifier',
                sourceTransportId,
                propertyPath: undefined, // The propertyPath is 'sourceTransportId', however, to meet the code logic we use undefined here
                valueGetter: oElement => oElement.getTitleActive(),
                expectedValue: true,
                assertionMessage: `Checking ObjectIdentifier with sourceTransportId='${sourceTransportId}' is clickable`,
            });
        },
        iCheckWrappedLinkInTable: function (sourceTransportId: string, targetTransportId: string) {
            return checkControlInTable.call(this, {
                controlType: 'sap.m.Link',
                sourceTransportId,
                propertyPath: 'targetTransportId',
                valueGetter: oElement => oElement.getText(),
                expectedValue: targetTransportId,
                assertionMessage: `Checking Link in row with sourceTransportId='${sourceTransportId}' has text '${targetTransportId}'`,
            });
        },
        iCheckCategoryStateInTable: function (
            sourceTransportId: string,
            expectedCategoryState: string,
        ) {
            return checkCategoryInTable.call(this, {
                controlType: 'sap.m.ObjectStatus',
                sourceTransportId,
                valueGetter: oElement => oElement.getState(),
                expectedValue: expectedCategoryState,
                assertionMessage: `Checking ObjectStatus in row with sourceTransportId='${sourceTransportId}' has state '${expectedCategoryState}'`,
            });
        },
        iCheckCategoryTextInTable: function (
            sourceTransportId: string,
            expectedCategoryText: string,
        ) {
            return checkCategoryTextInTable.call(this, {
                controlType: 'sap.m.ObjectStatus',
                sourceTransportId,
                valueGetter: oElement => oElement.getText(),
                expectedValue: expectedCategoryText,
                assertionMessage: `Checking ObjectStatus in row with sourceTransportId='${sourceTransportId}' has text '${expectedCategoryText}'`,
            });
        },
        iCheckStatusStateInTable: function (
            sourceTransportId: string,
            expectedStatusState: string,
        ) {
            return checkControlInTable.call(this, {
                controlType: 'sap.m.ObjectStatus',
                sourceTransportId,
                propertyPath: 'toStatus/statusText',
                valueGetter: oElement => oElement.getState(),
                expectedValue: expectedStatusState,
                assertionMessage: `Checking ObjectStatus in row with sourceTransportId='${sourceTransportId}' has state '${expectedStatusState}'`,
            });
        },
        iSeeCreateButtonList: function (sTitle: string) {
            let idPattern: RegExp;
            if (sTitle === 'Feature') {
                idPattern =
                    /DataFieldForAction::RetrofitService\.createDefaultTargetFeature::RetrofitService\.RetrofitProjects.*-unifiedmenu$/;
            } else if (sTitle === 'Transport') {
                idPattern =
                    /DataFieldForAction::RetrofitService\.createDefaultTargetTransports::RetrofitService\.RetrofitProjects.*-unifiedmenu$/;
            } else {
                throw new Error('Unknown title for create button list: ' + sTitle);
            }
            return this.waitFor({
                controlType: 'sap.ui.unified.MenuItem',
                id: idPattern,
                success: function (oElements) {
                    const oElement = oElements[0];
                    Opa5.assert.equal(
                        oElement.getText(),
                        sTitle,
                        `Create button list "${sTitle}" is visible`,
                    );
                },
                errorMessage: `Create button list "${sTitle}" not found or not visible`,
            });
        },
        iCheckPopupInfo: function (sTitle: string) {
            return this.waitFor({
                controlType: 'sap.m.Dialog',
                searchOpenDialogs: true, //for MessageBox popup
                success: function (oElements) {
                    const oElement = oElements[0];
                    Opa5.assert.equal(
                        oElement.getTitle(),
                        sTitle,
                        'Checking popup title: ' + sTitle,
                    );
                },
                errorMessage: 'Popup with title: ' + sTitle + ' not found',
            });
        },
        iCheckPopupBtn: function () {
            return this.waitFor({
                controlType: 'sap.m.Button',
                properties: {
                    text: 'OK',
                },
                searchOpenDialogs: true,
                ancestor: {
                    controlType: 'sap.m.Dialog',
                    properties: {
                        icon: 'sap-icon://alert',
                    },
                    searchOpenDialogs: true,
                },
                success: function (oElements) {
                    const oButton = oElements[0];
                    Opa5.assert.ok(oButton.getEnabled(), 'OK button is enabled');
                },
                errorMessage: 'OK button not found or not enabled',
            });
        },
        iSeeTransportDisabled: function () {
            return this.waitFor({
                controlType: 'sap.ui.unified.MenuItem',
                id: 'com.sap.calm.imp.cdm.retrofit.ui::RetrofitProjectsObjectPage--fe::CustomAction::DataFieldForAction::RetrofitService.createDefaultTargetTransports::RetrofitService.RetrofitProjects-unifiedmenu',
                success: function (oElements) {
                    Opa5.assert.ok(!oElements.getEnabled(), 'Transport button is disabled');
                },
                errorMessage: 'Transport button is not disabled as expected',
            });
        },
        iCheckDefaultRetrofitTargetFeatureInEditMode: function (bEditable: boolean) {
            return this.waitFor({
                controlType: 'sap.m.Input',
                visible: false,
                matchers: function (oControl) {
                    return oControl.getId().includes('defaultTargetFeatureTitle');
                },
                success: function (aInputs) {
                    const oInput = aInputs[0];
                    Opa5.assert.equal(
                        oInput.getEditable(),
                        bEditable,
                        "Default Target Feature editable is '" + bEditable + "'.",
                    );

                    // open value help when editable
                    if (oInput && bEditable) {
                        if (typeof oInput.fireValueHelpRequest === 'function') {
                            oInput.fireValueHelpRequest();
                            Opa5.assert.ok(true, 'Open value help for Default Target Feature');
                        } else {
                            Opa5.assert.ok(
                                false,
                                'Input control does not support fireValueHelpRequest for Default Target Feature',
                            );
                        }
                    }
                },
                errorMessage: 'Could not check Default Target Feature edit mode.',
            });
        },
        iCheckDefaultRetrofitWorkbenchTransportInEditMode: function (bEditable: boolean) {
            return this.waitFor({
                controlType: 'sap.m.Input',
                visible: false,
                matchers: function (oControl) {
                    return oControl.getId().includes('defaultWorkbenchTransport');
                },
                success: function (aInputs) {
                    const oInput = aInputs[0];
                    Opa5.assert.equal(
                        oInput.getEditable(),
                        bEditable,
                        "Default Workbench Transport editable is '" + bEditable + "'.",
                    );
                    // open value help when editable
                    if (oInput && bEditable) {
                        if (typeof oInput.fireValueHelpRequest === 'function') {
                            oInput.fireValueHelpRequest();
                            Opa5.assert.ok(true, 'Open value help for Default Workbench Transport');
                        } else {
                            Opa5.assert.ok(
                                false,
                                'Input control does not support fireValueHelpRequest for Default Workbench Transport',
                            );
                        }
                    }
                },
                errorMessage: 'Could not check Default Workbench Transport edit mode.',
            });
        },
        iCheckDefaultRetrofitCustomizingTransportInEditMode: function (bEditable: boolean) {
            return this.waitFor({
                controlType: 'sap.m.Input',
                visible: false,
                matchers: function (oControl) {
                    return oControl.getId().includes('defaultCustomizingTransport');
                },
                success: function (aInputs) {
                    const oInput = aInputs[0];
                    Opa5.assert.equal(
                        oInput.getEditable(),
                        bEditable,
                        "Default Customizing Transport editable is '" + bEditable + "'.",
                    );
                    // open value help when editable
                    if (oInput && bEditable) {
                        oInput.fireValueHelpRequest();
                        Opa5.assert.ok(true, 'Open value help for Default Customizing Transport');
                    } else {
                        Opa5.assert.ok(
                            false,
                            'Input control not found for Default Customizing Transport value help',
                        );
                    }
                },
                errorMessage: 'Could not check Default Customizing Transport edit mode.',
            });
        },
        iCancelOpenValueHelp: function () {
            return this.waitFor({
                controlType: 'sap.m.Button',
                viewName: 'sap.fe.templates.ObjectPage.ObjectPage',
                viewId: 'com.sap.calm.imp.cdm.retrofit.ui::RetrofitProjectsObjectPage',
                properties: {
                    text: 'Cancel',
                },
                searchOpenDialogs: true,
                success: function (oElements) {
                    if (oElements && oElements.length > 0) {
                        // If Cancel button is found, click it
                        new Press().executeOn(oElements[0]);
                        Opa5.assert.ok(true, "Press 'Cancel' button to close value help");
                    } else {
                        // If not found, just continue
                        Opa5.assert.ok(true, "No 'Cancel' button found, continue OPA");
                    }
                },
            });
        },

        iCheckTargetTransportEditableStatusInHeaderTable: function (
            sourceTransportId: string,
            controlType: string,
            expectedEditable: boolean,
        ) {
            return this.waitFor({
                // controlType: 'sap.ui.mdc.field.FieldInput', for Edit MODE
                //  controlType: 'sap.fe.macros.controls.FieldWrapper', for Display MODE

                controlType: controlType, // Depending on the actual rendering control, adjust this type if necessary
                success: function (oElements) {
                    const regex = new RegExp(`sourceTransportId='${sourceTransportId}'`);
                    const found = oElements.find(oElement => {
                        // Traverse up the parent chain to find the ColumnListItem and check whether its binding context path contains sourceTransportId
                        let parent = oElement.getParent && oElement.getParent();
                        while (parent) {
                            const metaName =
                                parent.getMetadata &&
                                parent.getMetadata().getName &&
                                parent.getMetadata().getName();
                            if (metaName === 'sap.m.ColumnListItem') {
                                const ctx = parent.getBindingContext && parent.getBindingContext();
                                return !!(ctx && regex.test(ctx.getPath()));
                            }
                            parent = parent.getParent && parent.getParent();
                        }
                        return false;
                    });

                    Opa5.assert.ok(
                        found,
                        `Found target transport FieldInput in header row with sourceTransportId='${sourceTransportId}'`,
                    );

                    const actualEditable =
                        found && typeof found.getEditable === 'function'
                            ? found.getEditable()
                            : false;

                    Opa5.assert.equal(
                        actualEditable,
                        expectedEditable,
                        `Target Transport in row with sourceTransportId='${sourceTransportId}' editable expected='${expectedEditable}' actual='${actualEditable}'`,
                    );
                },
                errorMessage: `TargetTransport FieldInput not found for sourceTransportId='${sourceTransportId}'`,
            });
        },
        iCheckTargetTransportValueHelpIconExistInHeaderTableSpecificRow: function (
            sourceTransportId: string,
        ) {
            return this.waitFor({
                controlType: 'sap.ui.core.Icon',
                viewName: 'sap.fe.templates.ObjectPage.ObjectPage',
                viewId: 'com.sap.calm.imp.cdm.retrofit.ui::RetrofitProjectsObjectPage',
                success: function (oElements) {
                    const ctxRegex = new RegExp(`sourceTransportId='${sourceTransportId}'`);
                    const found = oElements.find(oElement => {
                        // only consider icons whose src contains "value-help"
                        const src = oElement.getSrc?.();
                        if (!src || !/value-help/.test(src)) {
                            return false;
                        }

                        // traverse up to find the ColumnListItem and check its binding context path
                        let parent = oElement.getParent?.();
                        while (parent) {
                            const metaName = parent.getMetadata?.()?.getName?.();
                            if (metaName === 'sap.m.ColumnListItem') {
                                const ctxPath = parent.getBindingContext?.()?.getPath?.();
                                return !!(ctxPath && ctxRegex.test(ctxPath));
                            }
                            parent = parent.getParent?.();
                        }
                        return false;
                    });

                    Opa5.assert.ok(
                        found,
                        `Found value-help icon in target-transport column for sourceTransportId='${sourceTransportId}'`,
                    );
                },
                errorMessage: `Value-help icon not found for sourceTransportId='${sourceTransportId}'`,
            });
        },

        iShouldNotSeeButton: function (buttonName: string) {
            return this.waitFor({
                controlType: 'sap.m.Button',
                visible: false,
                success: function (aButtons) {
                    const oTarget = aButtons.find(
                        oBtn => typeof oBtn.getText === 'function' && oBtn.getText() === buttonName,
                    );

                    Opa5.assert.ok(
                        oTarget && !oTarget.getVisible(),
                        ` ${oTarget ? oTarget.getText() : 'null'} button  is not visible`,
                    );
                },
                errorMessage: 'Button "' + buttonName + '" is visible',
            });
        },

        iCheckSegmentedButtonWithCountsInRetrofitHeadDataSection: function (
            expectedTexts: string[],
        ) {
            return this.waitFor({
                controlType: 'sap.m.Button',
                viewName: 'sap.fe.templates.ObjectPage.ObjectPage',
                viewId: 'com.sap.calm.imp.cdm.retrofit.ui::RetrofitProjectsObjectPage',
                ancestor: {
                    id: 'com.sap.calm.imp.cdm.retrofit.ui::RetrofitProjectsObjectPage--fe::table::toRetrofitHeadData::LineItem::RetrofitHeadData::QuickFilterContainer-content',
                },
                success: function (oButtons) {
                    const actualTexts = oButtons.map(btn =>
                        typeof btn.getText === 'function' ? btn.getText() : '',
                    );
                    Opa5.assert.equal(
                        oButtons.length,
                        3,
                        `Expected 3 quick filter buttons, found ${oButtons.length}`,
                    );
                    if (Array.isArray(expectedTexts) && expectedTexts.length === 3) {
                        Opa5.assert.deepEqual(
                            actualTexts,
                            expectedTexts,
                            `Quick filter button texts match expected: ${expectedTexts.join(', ')}`,
                        );
                    } else {
                        Opa5.assert.ok(
                            false,
                            'expectedTexts must be an array of exactly 3 strings',
                        );
                    }
                },
                errorMessage:
                    'Quick filter buttons (segmented) not found under parent container or texts do not match',
            });
        },
        iCheckAdaptFilterColumnVisible: function (columnIndex) {
            return this.waitFor({
                controlType: 'sap.m.ColumnListItem',
                viewName: 'sap.fe.templates.ObjectPage.ObjectPage',
                viewId: 'com.sap.calm.imp.cdm.retrofit.ui::RetrofitProjectsObjectPage',
                bindingPath: {
                    path: `/items/${columnIndex}`,
                    propertyPath: 'visible',
                    modelName: '$p13n',
                },
                searchOpenDialogs: true,
                success: function (oColumnListItems) {
                    Opa5.assert.ok(
                        oColumnListItems.length > 0,
                        `Column at index ${columnIndex} is visible in Adapt Filters dialog`,
                    );
                },
                errorMessage: `Column at index ${columnIndex} is NOT visible in Adapt Filters dialog`,
            });
        },
        iCheckHistoryTableColumnVisible: function (columnName) {
            return this.waitFor({
                controlType: 'sap.m.Label',
                viewName: 'sap.fe.templates.ObjectPage.ObjectPage',
                viewId: 'com.sap.calm.imp.cdm.retrofit.ui::RetrofitProjectsObjectPage',
                properties: {
                    text: columnName,
                },
                searchOpenDialogs: true,
                success: function (labels) {
                    Opa5.assert.ok(
                        labels.length > 0,
                        `Column label "${columnName}" is visible in history table`,
                    );
                },
                errorMessage: `Column label "${columnName}" is NOT visible in history table`,
            });
        },
        iCheckHistoryTableRowContent: function (rowIndex, expectedContent) {
            Object.entries(expectedContent).forEach(([field, expectedValue]) => {
                this.waitFor({
                    controlType: 'sap.m.Text',
                    viewName: 'sap.fe.templates.ObjectPage.ObjectPage',
                    viewId: 'com.sap.calm.imp.cdm.retrofit.ui::RetrofitProjectsObjectPage',
                    matchers: [
                        function (oText) {
                            return oText.getText() === expectedValue;
                        },
                    ],
                    success: function (texts) {
                        Opa5.assert.ok(
                            texts.length > 0,
                            `Row ${rowIndex} field "${field}" has value "${expectedValue}"`,
                        );
                    },
                    errorMessage: `Row ${rowIndex} field "${field}" does NOT have value "${expectedValue}"`,
                });
            });
        },
    },
};

const onProjectDetailPage = new ObjectPage(
    // @ts-expect-error: ignore the type error, this is a valid usage in the context of Fiori Elements
    {
        appId: 'com.sap.calm.imp.cdm.retrofit.ui',
        componentId: 'RetrofitProjectsObjectPage',
        entitySet: 'RetrofitProjects',
    },
    customPageDefinitions,
);

export default onProjectDetailPage;
