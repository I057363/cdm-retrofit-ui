import ObjectPage from 'sap/fe/test/ObjectPage';
import Control from 'sap/ui/core/Control';
import Opa5 from 'sap/ui/test/Opa5';
import Press from 'sap/ui/test/actions/Press';

const customPageDefinitions = {
    actions: {
        iClickFullScreenButton: function () {
            return this.waitFor({
                controlType: 'sap.m.Button',
                viewName: 'sap.fe.templates.ObjectPage.ObjectPage',
                viewId: 'com.sap.calm.imp.cdm.retrofit.ui::RetrofitProjectsObjectSubPage',
                id: 'com.sap.calm.imp.cdm.retrofit.ui::RetrofitProjectsObjectSubPage--fe::FCLStandardAction::FullScreen',
                actions: new Press(),
                errorMessage: 'Full Screen button not found or not clickable',
            });
        },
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

        iClickEditButton: function () {
            return this.waitFor({
                controlType: 'sap.m.Button',
                id: 'com.sap.calm.imp.cdm.retrofit.ui::RetrofitProjectsObjectSubPage--fe::StandardAction::Edit',
                viewName: 'sap.fe.templates.ObjectPage.ObjectPage',
                viewId: 'com.sap.calm.imp.cdm.retrofit.ui::RetrofitProjectsObjectSubPage',
                visible: false,
                actions: new Press(),
                errorMessage: 'Edit button in Object Page not found or not clickable',
            });
        },
        iClickSaveButton: function () {
            return this.waitFor({
                controlType: 'sap.m.Button',
                id: 'com.sap.calm.imp.cdm.retrofit.ui::RetrofitProjectsObjectSubPage--fe::FooterBar::StandardAction::Save',
                viewName: 'sap.fe.templates.ObjectPage.ObjectPage',
                viewId: 'com.sap.calm.imp.cdm.retrofit.ui::RetrofitProjectsObjectSubPage',
                visible: false,
                success: function (oButton) {
                    new Press().executeOn(oButton);
                    Opa5.assert.ok(true, 'Save button in Object Page pressed successfully');
                },

                errorMessage: 'Save button in Object Page not found or not clickable',
            });
        },
        iClickCancelButton: function () {
            return this.waitFor({
                controlType: 'sap.m.Button',
                id: 'com.sap.calm.imp.cdm.retrofit.ui::RetrofitProjectsObjectSubPage--fe::FooterBar::StandardAction::Cancel',
                actions: new Press(),
                errorMessage: 'Cancel button in Object Page not found or not clickable',
            });
        },

        iClickDiscardButton: function () {
            return this.waitFor({
                controlType: 'sap.m.Button',
                viewName: 'sap.fe.templates.ObjectPage.ObjectPage',
                viewId: 'com.sap.calm.imp.cdm.retrofit.ui::RetrofitProjectsObjectSubPage',
                properties: {
                    text: 'Discard',
                },
                searchOpenDialogs: true,
                actions: new Press(),
                success: function () {
                    Opa5.assert.ok(true, 'Discard button in discard changes dialog pressed successfully');
                },
                errorMessage: 'Discard button in discard changes dialog not found or not clickable',
            });
        },
        iSelectAllLineItems: function () {
            return this.waitFor({
                id: 'com.sap.calm.imp.cdm.retrofit.ui::RetrofitProjectsObjectSubPage--fe::table::toRetrofitObjects::LineItem::Manual-innerTable-sa',
                actions: new Press(),
                errorMessage: 'Select All checkbox in Object Page table not found or not clickable',
            });
        },
        iClickMassEditButton: function () {
            return this.waitFor({
                id: 'com.sap.calm.imp.cdm.retrofit.ui::RetrofitProjectsObjectSubPage--fe::table::toRetrofitObjects::LineItem::Manual::StandardAction::MassEdit',
                actions: new Press(),
                errorMessage: 'Mass Edit button in Object Page table not found or not clickable',
            });
        },
        iSelectEnterNewValueForImplementationStatus: function () {
            return this.waitFor({
                id: 'MED_::DataField::implementationStatus',
                searchOpenDialogs: true,
                actions: function (oSelect) {
                    oSelect.setSelectedIndex(1);
                    oSelect.fireChange({ selectedItem: oSelect.getItems()[1] });
                },
                success: function () {
                    Opa5.assert.ok(true, 'Implementation Status field in Mass Edit dialog selected <Enter New Value>');
                },
                errorMessage:
                    'Implementation Status field in Mass Edit dialog not found or not clickable',
            });
        },
        iSetImplementationStatusFieldWithOption: function (implementationStatusOption: string) {
            return this.waitFor({
                id: 'MED_::DataField::implementationStatus::_Field::Field-edit-inner',
                controlType: 'sap.ui.mdc.field.FieldInput',
                ancestor: {
                    id: 'MED_::DataField::implementationStatus::_Field::Field-edit',
                    searchOpenDialogs: true
                },
                searchOpenDialogs: true,
                actions: function (oInput) {
                    oInput.focus();
                    oInput.setValue(implementationStatusOption);
                    oInput.fireLiveChange({ value: implementationStatusOption });
                    oInput.fireChange({ value: implementationStatusOption });
                },
                success: function () {
                    Opa5.assert.ok(true, 'Implementation Status FieldInput in Mass Edit dialog set to ' + '\'' + implementationStatusOption + '\'');
                },
                errorMessage: 'Implementation Status FieldInput not found or not editable',
            });
        },
        iSelectEnterNewValueForTargetTransport: function () {
            return this.waitFor({
                id: 'MED_::DataField::targetTransportId',
                searchOpenDialogs: true,
                actions: function (oSelect) {
                    oSelect.setSelectedIndex(1);
                    oSelect.fireChange({ selectedItem: oSelect.getItems()[1] });
                },
                success: function () {
                    Opa5.assert.ok(true, 'Target Transport field in Mass Edit dialog selected <Enter New Value>');
                },
                errorMessage: 'Target Transport field in Mass Edit dialog not found or not clickable',
            });
        },
        iSetTargetTransportFieldWithOption: function (targetTransportOption: string) {
            return this.waitFor({
                id: 'MED_::DataField::targetTransportId::_Field::Field-edit-inner',
                controlType: 'sap.ui.mdc.field.FieldInput',
                ancestor: {
                    id: 'MED_::DataField::targetTransportId::_Field::Field-edit',
                    searchOpenDialogs: true
                },
                searchOpenDialogs: true,
                actions: function (oInput) {
                    oInput.setValue(targetTransportOption);
                    oInput.fireChange();
                },
                success: function () {
                    Opa5.assert.ok(true, 'Target Transport FieldInput in Mass Edit dialog set to ' + '\'' + targetTransportOption + '\'');
                },
                errorMessage: 'Target Transport FieldInput not found or not editable',
            });
        },
        iConfirmAndCloseMassEditDialog: function () {
            return this.waitFor({
                controlType: 'sap.m.Button',
                viewName: 'sap.fe.templates.ObjectPage.ObjectPage',
                viewId: 'com.sap.calm.imp.cdm.retrofit.ui::RetrofitProjectsObjectSubPage',
                properties: {
                    text: 'OK'
                },
                searchOpenDialogs: true,
                actions: new Press(),
                errorMessage: 'OK button in Mass Edit Dialog not found or not clickable',
            });
        }
    },
    assertions: {
        iCheckTextById: function (sId: string, sValue: string) {
            return this.waitFor({
                controlType: 'sap.m.Text',
                id: sId,
                success: function (oElement) {
                    Opa5.assert.equal(oElement.getText(), sValue, 'Checking Text: ' + sId);
                },
                errorMessage: 'Checking Text: ' + sId + ' -- Assertion Failed',
            });
        },
        iCheckObjectStatusById: function (sId: string, sValue: string, sState: string) {
            return this.waitFor({
                controlType: 'sap.m.ObjectStatus',
                viewName: 'sap.fe.templates.ObjectPage.ObjectPage',
                viewId: 'com.sap.calm.imp.cdm.retrofit.ui::RetrofitProjectsObjectSubPage',
                id: sId,
                success: function (oElement) {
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
        iSeeTabs: function (aTabList: string[]) {
            return this.waitFor({
                controlType: 'sap.m.IconTabFilter',
                viewName: 'sap.fe.templates.ObjectPage.ObjectPage',
                viewId: 'com.sap.calm.imp.cdm.retrofit.ui::RetrofitProjectsObjectSubPage',
                matchers: function (oElement) {
                    return aTabList.includes(oElement.getText());
                },
                success: function (oElements) {
                    Opa5.assert.equal(
                        oElements.length,
                        aTabList.length,
                        'Checking Tabs: ' + aTabList.join(', '),
                    );
                },
                errorMessage: 'Checking Tabs: ' + aTabList.join(', ') + ' -- Assertion Failed',
            });
        },
        iCheckImplementationStatus: function (statusText: string, statusState: string) {
            return this.waitFor({
                controlType: 'sap.m.ObjectStatus',
                viewName: 'sap.fe.templates.ObjectPage.ObjectPage',
                viewId: 'com.sap.calm.imp.cdm.retrofit.ui::RetrofitProjectsObjectSubPage',
                success: function (oElements) {
                    const regex =
                        /^\/RetrofitProjects\(projectId=[^,]+,targetTenant='[^']+',IsActiveEntity=true\)\/toRetrofitHeadData\(sourceTransportId='.*?',IsActiveEntity=true\)\/toRetrofitObjects\(ID=.*?,IsActiveEntity=true\)$/;
                    const found = oElements.find(oElement => {
                        const ctx = oElement.getBindingContext();
                        let matches = ctx && regex.test(ctx.getPath());
                        if (matches) {
                            const text = oElement.getText();
                            const state = oElement.getState();
                            matches = text === statusText && state === statusState;
                        }
                        return matches;
                    });
                    Opa5.assert.ok(
                        found,
                        `Checking Implementation Status: ${statusText} with state ${statusState}`,
                    );
                },
                errorMessage: `Checking Implementation Status: ${statusText} with state ${statusState} -- Assertion Failed`,
            });
        },
        iSeeRejectButton: function (available: string) {
            return this.waitFor({
                controlType: 'sap.m.Button',
                id: 'com.sap.calm.imp.cdm.retrofit.ui::RetrofitProjectsObjectSubPage--fe::table::toRetrofitObjects::LineItem::Auto::CustomAction::reject',
                success: function (oElement) {
                    if (available === 'Available') {
                        Opa5.assert.ok(oElement.getEnabled(), 'Checking Reject Button is enabled');
                        new Press().executeOn(oElement);

                        this.waitFor({
                            controlType: 'sap.m.Dialog',
                            success: function (oDialogs) {
                                const oDialog = oDialogs[0];
                                Opa5.assert.equal(
                                    oDialog.getTitle(),
                                    'Reject',
                                    'Checking popup title: Reject',
                                );
                            },
                        });
                    } else {
                        Opa5.assert.ok(
                            !oElement.getEnabled(),
                            'Checking Reject Button is disabled',
                        );
                    }
                },
                errorMessage: 'Reject Button not found or not clickable',
            });
        },
        iCheckImplementationStatusIsEditable: function (bExpectedEditable: boolean) {
            return this.waitFor({
                controlType: 'sap.fe.macros.controls.FieldWrapper', // for Manual table
                viewName: 'sap.fe.templates.ObjectPage.ObjectPage',
                viewId: 'com.sap.calm.imp.cdm.retrofit.ui::RetrofitProjectsObjectSubPage',
                bindingPath: {
                    path: '/',
                    propertyPath: 'isEditable',
                    modelName: 'ui',
                },
                descendant: {
                    controlType: 'sap.ui.mdc.Field',
                    bindingPath: {
                        propertyPath: 'implementationStatus',
                    },
                },
                visible: false,
                success: (aWrappers: Control[]) => {
                    Opa5.assert.ok(
                        aWrappers.length > 0,
                        'Found FieldWrapper(s) for implementationStatus column',
                    );
                    // For each wrapper found, ensure there is a FieldInput descendant and that it's editable
                    const aChecks = aWrappers.map(oWrapper => {
                        return this.waitFor({
                            controlType: 'sap.ui.mdc.field.FieldInput',
                            ancestor: oWrapper,
                            visible: false,
                            success: (aInputs: Control[]) => {
                                Opa5.assert.ok(
                                    aInputs.length > 0,
                                    'Found FieldInput inside FieldWrapper for implementationStatus',
                                );
                                aInputs.forEach(oInput => {
                                    const hasGetEditable = (
                                        input: unknown,
                                    ): input is { getEditable: () => boolean } =>
                                        typeof (input as unknown as { getEditable?: () => boolean })
                                            .getEditable === 'function';
                                    const editable = hasGetEditable(oInput)
                                        ? oInput.getEditable()
                                        : false;
                                    Opa5.assert.equal(
                                        editable,
                                        bExpectedEditable,
                                        `implementationStatus editable expected='${bExpectedEditable}' actual='${editable}'`,
                                    );
                                });
                            },
                            errorMessage:
                                'FieldInput for implementationStatus not found under FieldWrapper',
                        });
                    });
                    return Promise.all(aChecks);
                },
                errorMessage: 'FieldWrapper with implementationStatus descendant not found',
            });
        },
        iCheckTargetTransportInManualTableIsEditable: function () {
            return this.waitFor({
                controlType: 'sap.fe.macros.controls.FieldWrapper',
                success: function (aWrappers) {
                    // Only check FieldWrappers with metaPath equal to targetTransportId
                    const targetWrappers = aWrappers.filter(function (wrapper) {
                        // The contentEdit of FieldWrapper should contain macros:Field with metaPath targetTransportId
                        if (
                            wrapper.getContentEdit &&
                            typeof wrapper.getContentEdit === 'function'
                        ) {
                            const contentEdit = wrapper.getContentEdit();
                            if (Array.isArray(contentEdit)) {
                                return contentEdit.some(function (field) {
                                    return (
                                        field.getMetaPath &&
                                        field.getMetaPath() === 'targetTransportId'
                                    );
                                });
                            } else if (contentEdit && contentEdit.getMetaPath) {
                                return contentEdit.getMetaPath() === 'targetTransportId';
                            }
                        }
                        return false;
                    });
                    Opa5.assert.ok(
                        targetWrappers.length > 0,
                        'Found FieldWrapper(s) for targetTransportId column',
                    );
                    for (const oWrapper of targetWrappers) {
                        this.waitFor({
                            controlType: 'sap.ui.mdc.field.FieldInput',
                            ancestor: oWrapper,
                            success: function (aInputs) {
                                Opa5.assert.ok(
                                    aInputs.length > 0,
                                    'Found FieldInput inside FieldWrapper for targetTransportId',
                                );
                                for (const oInput of aInputs) {
                                    const editable =
                                        typeof oInput.getEditable === 'function'
                                            ? oInput.getEditable()
                                            : false;
                                    Opa5.assert.equal(
                                        editable,
                                        true,
                                        `targetTransportId editable expected='true' actual='${editable}'`,
                                    );
                                }
                            },
                            errorMessage:
                                'FieldInput for targetTransportId not found under FieldWrapper',
                        });
                    }
                }.bind(this),
                errorMessage: 'FieldWrapper for targetTransportId not found',
            });
        },
        iAssertImplementationStatusInAutomaticTableNotEditable: function () {
            // If implementationStatus is rendered as sap.m.ObjectStatus, it is display mode (not editable)
            this.waitFor({
                controlType: 'sap.m.ObjectStatus',
                viewName: 'sap.fe.templates.ObjectPage.ObjectPage',
                viewId: 'com.sap.calm.imp.cdm.retrofit.ui::RetrofitProjectsObjectSubPage',
                visible: false,
                matchers: function (oControl) {
                    // Only match ObjectStatus controls related to implementationStatus field
                    return oControl.getId && oControl.getId().includes('implementationStatus');
                },
                success: function (aControls) {
                    // If found, all are display mode (not editable)
                    Opa5.assert.ok(
                        aControls.length > 0,
                        'Implementation Status in Automatic Table is rendered as sap.m.ObjectStatus (display mode, not editable).',
                    );
                },
                errorMessage:
                    'Unable to find implementation Status with ObjectStatus control in Automatic Table',
            });
        },
        iAssertTargetTransportInAutomaticTableNotEditable: function () {
            this.waitFor({
                controlType: 'sap.m.Text',
                viewName: 'sap.fe.templates.ObjectPage.ObjectPage',
                viewId: 'com.sap.calm.imp.cdm.retrofit.ui::RetrofitProjectsObjectSubPage',
                bindingPath: {
                    propertyPath: 'targetTransportId',
                },
                success: function (aTexts) {
                    Opa5.assert.ok(
                        aTexts.length > 0,
                        'Target Transport column is not editable (rendered as sap.m.Text)',
                    );
                },
                error: function () {
                    Opa5.assert.ok(
                        false,
                        'Target Transport column is not rendered as sap.m.Text. Not sure editable or not',
                    );
                },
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

        iSeeMassEditButton: function () {
            return this.waitFor({
                id: 'com.sap.calm.imp.cdm.retrofit.ui::RetrofitProjectsObjectSubPage--fe::table::toRetrofitObjects::LineItem::Manual::StandardAction::MassEdit',
                success: function (oButton) {
                    Opa5.assert.ok(oButton.getText() === 'Edit', 'Mass Edit Button is visible');
                },
                errorMessage: 'Mass Edit Button not found or not enabled',
            });
        },
        iCheckMassEditDialogFieldsTargetTransportLabel: function () {
            return this.waitFor({
                id: 'MED_::DataField::targetTransportId::Label',
                searchOpenDialogs: true,
                success: function (oLabel) {
                    Opa5.assert.ok(oLabel.getText() === 'Target Transport', 'Target Transport label is visible');
                },
                errorMessage: 'Target Transport label not found',
            });
        },
        iCheckMassEditDialogFieldsTargetTransport: function () {
            return this.waitFor({
                id: 'MED_::DataField::targetTransportId',
                searchOpenDialogs: true,
                success: function (oSelect) {
                    Opa5.assert.ok(oSelect.getEnabled(), 'Target Transport select is enabled');
                    Opa5.assert.ok(oSelect.getEditable(), 'Target Transport select is editable');
                },
                errorMessage: 'Target Transport select not found or not editable',
            });
        },
        iCheckMassEditDialogFieldsImplementationStatusLabel: function () {
            return this.waitFor({
                id: 'MED_::DataField::implementationStatus::Label',
                searchOpenDialogs: true,
                success: function (oLabel) {
                    Opa5.assert.ok(oLabel.getText() === 'Implementation Status', 'Implementation Status label is visible');
                },
                errorMessage: 'Implementation Status label not found',
            });
        },
        iCheckMassEditDialogFieldsImplementationStatus: function () {
            return this.waitFor({
                id: 'MED_::DataField::implementationStatus',
                searchOpenDialogs: true,
                success: function (oSelect) {
                    Opa5.assert.ok(oSelect.getEnabled(), 'Implementation Status select is enabled');
                    Opa5.assert.ok(oSelect.getEditable(), 'Implementation Status select is editable');
                },
                errorMessage: 'Implementation Status select not found or not editable',
            });
        },
    },
};

const onProjectRetrofitObjectPage = new ObjectPage(
    // @ts-expect-error: ignore the type error, this is a valid usage in the context of Fiori Elements
    {
        appId: 'com.sap.calm.imp.cdm.retrofit.ui',
        componentId: 'RetrofitProjectsObjectSubPage',
        entitySet: 'RetrofitHeadData',
    },
    customPageDefinitions,
);

export default onProjectRetrofitObjectPage;
