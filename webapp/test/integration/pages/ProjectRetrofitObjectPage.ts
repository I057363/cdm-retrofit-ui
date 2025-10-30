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
        iAssertManualTableTargetTransportEditableIfImplementationStatusOpen: function () {
            return this.waitFor({
                controlType: 'sap.m.Table',
                viewName: 'sap.fe.templates.ObjectPage.ObjectPage',
                viewId: 'com.sap.calm.imp.cdm.retrofit.ui::RetrofitProjectsObjectSubPage',
                success: function (tables: Control[]) {
                    const table = tables.find(t => {
                        const dom = t.getDomRef && t.getDomRef();
                        return dom && dom.id && dom.id.includes('LineItem::Manual-innerTable');
                    });
                    if (!table) {
                        Opa5.assert.ok(false, 'Manual table control not found');
                        return;
                    }
                    // ...existing code...
                    const dom = table.getDomRef();
                    if (!dom) {
                        Opa5.assert.ok(false, 'Manual table DOM not found');
                        return;
                    }
                    const tbody = dom.querySelector('tbody');
                    if (!tbody) {
                        Opa5.assert.ok(false, 'Manual table body not found');
                        return;
                    }
                    // ...existing code...
                    // filter the rows with both implementationStatus and targetTransportId
                    const rows = Array.from(tbody.querySelectorAll('tr')).filter(tr => {
                        const statusCell = tr.querySelector(
                            "td[data-sap-ui-column*='implementationStatus-innerColumn']",
                        );
                        const targetCell = tr.querySelector(
                            "td[data-sap-ui-column*='targetTransportId-innerColumn']",
                        );
                        return statusCell && targetCell;
                    });
                    let found = false;
                    for (const row of rows) {
                        const htmlRow = row as HTMLElement;
                        // Implementation Status cell
                        const statusCell = htmlRow.querySelector(
                            "[data-sap-ui-column*='implementationStatus-innerColumn']",
                        );
                        let statusValue = '';
                        if (statusCell) {
                            const span = statusCell.querySelector('span.sapMObjStatusText');
                            if (span) {
                                statusValue = span.textContent || '';
                            }
                        }
                        if (statusValue.trim() === 'Open') {
                            // Target Transport cell
                            const targetCell = htmlRow.querySelector(
                                'td[data-sap-ui-column*="targetTransportId-innerColumn"]',
                            );
                            let editable = false;
                            if (targetCell) {
                                const valueHelpIcon = targetCell.querySelector(
                                    "span[role='button'][aria-label='Show Value Help']",
                                );
                                if (!valueHelpIcon) {
                                    // eslint-disable-next-line no-console
                                    console.log('targetCell.innerHTML:', targetCell.innerHTML);
                                }
                                editable = !!valueHelpIcon;
                            }
                            Opa5.assert.ok(
                                editable,
                                "Row with Implementation Status='Open' has editable Target Transport column (value help icon exists).",
                            );
                            found = true;
                        }
                    }
                    if (!found) {
                        Opa5.assert.ok(false, "No row found with Implementation Status='Open'");
                    }
                },
                errorMessage:
                    'Could not check editable status of Target Transport in Manual table.',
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
