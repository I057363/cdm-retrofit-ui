import ObjectPage from 'sap/fe/test/ObjectPage';
import Opa5 from 'sap/ui/test/Opa5';
import Button from 'sap/m/Button';

const customPageDefinitions = {
    actions: {},
    assertions: {
        iCheckLinkById: function (sId: string, sValue: string) {
            return this.waitFor({
                controlType: 'sap.m.Link',
                id: new RegExp(sId),
                success: function (oElements: any[]) {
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
                success: function (oElements: any[]) {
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
                success: function (oElements: any[]) {
                    const oElement = oElements[0];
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
        iCheckMessageStrip: function (sMessage: string) {
            return this.waitFor({
                controlType: 'sap.m.MessageStrip',
                success: function (oElements: any[]) {
                    const oElement = oElements[0];
                    Opa5.assert.equal(
                        oElement.getText(),
                        sMessage,
                        'Checking MessageStrip text: ' + sMessage
                    );
                },
                errorMessage: 'Checking MessageStrip -- Assertion Failed',
            });
        },
        iClickMoreButtonInTable: function (sButtonId: string) {
            return this.waitFor({
                controlType: 'sap.m.Button',
                id: new RegExp(sButtonId),
                success: function (oElements: Button[]) {
                    if (oElements) {
                        oElements[0].firePress();
                    } else {
                        Opa5.assert.ok(false, 'No More button found in the table header');
                    }
                },
                errorMessage: 'Checking More button in table -- Assertion Failed',
            });
        },
        iCheckObjectIdentifierInTable: function (sourceTransportId: string) {
            return this.waitFor({
                controlType: 'sap.m.ObjectIdentifier',
                bindingPath: {
                    path: "/RetrofitProjects(projectId=81d586ca-10da-58f1-8155-ba3f087f2314,targetTenant='O13.100',IsActiveEntity=true)/toRetrofitHeadData(sourceTransportId='SRC0000001',IsActiveEntity=true)",
                },
                success: function (oElements: any[]) {
                    const oElement = oElements[0];
                    Opa5.assert.equal(
                        oElement.getTitleActive(),
                        true,
                        'Checking ObjectIdentifier title is clickable'
                    );
                },
                errorMessage: 'Checking ObjectIdentifier title is not clickable',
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
    customPageDefinitions
);

export default onProjectDetailPage;
