import ObjectPage from 'sap/fe/test/ObjectPage';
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
                        'Checking ObjectStatus text: ' + sId
                    );
                    Opa5.assert.equal(
                        oElement.getState(),
                        sState,
                        'Checking ObjectStatus state: ' + sId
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
                        'Checking Tabs: ' + aTabList.join(', ')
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
                        `Checking Implementation Status: ${statusText} with state ${statusState}`
                    );
                },
                errorMessage: `Checking Implementation Status: ${statusText} with state ${statusState} -- Assertion Failed`,
            });
        },
        iCheckShowDetailsButton: function (
            tableName: string,
            fnCallback?: (bVisible: boolean) => void
        ) {
            return this.waitFor({
                controlType: 'sap.m.SegmentedButton',
                viewName: 'sap.fe.templates.ObjectPage.ObjectPage',
                viewId: 'com.sap.calm.imp.cdm.retrofit.ui::RetrofitProjectsObjectSubPage',
                id:
                    'com.sap.calm.imp.cdm.retrofit.ui::RetrofitProjectsObjectSubPage--fe::table::toRetrofitObjects::LineItem::' +
                    tableName +
                    '-showHideDetails',
                success: function (oButton) {
                    if (fnCallback) {
                        fnCallback(!!oButton);
                    }
                },
                error: function () {
                    if (fnCallback) {
                        fnCallback(false);
                    }
                },
                errorMessage: 'Checking Show Details button visibility -- Assertion Failed',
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
    customPageDefinitions
);

export default onProjectRetrofitObjectPage;
