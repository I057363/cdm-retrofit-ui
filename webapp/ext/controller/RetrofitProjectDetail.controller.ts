import CommonUtil from '../../util/CommonUtil';
import SemanticObjects from '../enum/SemanticObjects';
import Context from 'sap/ui/model/odata/v4/Context';
import ControllerExtension from 'sap/ui/core/mvc/ControllerExtension';
import Message from 'sap/ui/core/message/Message';
import MessageType from 'sap/ui/core/message/MessageType';
import ModelHelper from '../../model/ModelHelper';

/**
 * @namespace com.sap.calm.imp.cdm.retrofit.ui.ext.controller
 */

export default class RetrofitProjectDetail extends ControllerExtension {
    static overrides = {
        routing: {
            async onAfterBinding(oBindingContext: Context): Promise<void> {
                // Since the field 'retrofitTargetProjectId' is not part of keys or visible field on object page, FE will not load it automatically when odata query is executed.
                // However, we need it in navigation mapping (see CDS) so explicitly request it here.
                oBindingContext.requestProperty([
                    'retrofitTargetProjectId',
                    'defaultTargetFeatureId',
                    'defaultTargetFeatureTitle',
                ]);

                const oDataModel = await oBindingContext.requestObject(oBindingContext.getPath());

                if (
                    ModelHelper.isDefaultTargetStatusNotOk(
                        oDataModel.defaultTargetFeatureStatus,
                        oDataModel.defaultWorkbenchTransportStatus,
                        oDataModel.defaultCustomizingTransportStatus
                    )
                ) {
                    const oExtensionAPI = this.base.getExtensionAPI();
                    const oErrorMessage = new Message({
                        type: MessageType.Error,
                        message: oExtensionAPI
                            .getModel('i18n')
                            .getResourceBundle()
                            .getText('defaultRetrofitTargetError'),
                    });
                    oExtensionAPI.showMessages([oErrorMessage]);
                }
            },
        },
    };

    public onProjectLinkPress(projectID): void {
        const params = { guid: projectID };
        CommonUtil.onInternalAppLinkPress(SemanticObjects.PROJECT, params);
    }

    public onFeatureLinkPress(featureId): void {
        const params = { featureId: featureId };
        CommonUtil.onInternalAppLinkPress(SemanticObjects.FEATURE, params);
    }

    public onTransportLinkPress(transportId): void {
        CommonUtil.onTransportIdLinkPressed(this, transportId);
    }

    public openCreateFeatureDialog(): void {
        alert('This feature is not implemented yet.'); // Placeholder for actual implementation
        // if (!this._createDefaultFeatureDialog) {
        //     Fragment.load({
        //         id: 'idCreateDefaultFeatureDialogFragment',
        //         name: 'com.sap.calm.imp.ext.fragment.CreateFeatureDialog',
        //         controller: this.getView()?.getController(), // Ensure this is coherent with TypeScript
        //     }).then((oDialog: sap.m.Dialog) => {
        //         this.getView()?.addDependent(oDialog);
        //         this._createDefaultFeatureDialog = oDialog;
        //         this._createDefaultFeatureDialog.open();
        //     });
        // } else {
        //     this._createDefaultFeatureDialog.open();
        // }
    }
}
