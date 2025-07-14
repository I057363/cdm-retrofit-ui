import CommonUtil from '../../util/CommonUtil';
import SemanticObjects from '../enum/SemanticObjects';
import Context from 'sap/ui/model/odata/v4/Context';
import ControllerExtension from 'sap/ui/core/mvc/ControllerExtension';
import Message from 'sap/ui/core/message/Message';
import MessageType from 'sap/ui/core/message/MessageType';
import ModelHelper from '../../model/ModelHelper';
import Fragment from 'sap/ui/core/Fragment';
import Dialog from 'sap/m/Dialog';
import Control from 'sap/ui/core/Control';

/**
 * @namespace com.sap.calm.imp.cdm.retrofit.ui.ext.controller
 */

export default class RetrofitProjectDetail extends ControllerExtension {
    private _createFeatureDialog?: Dialog;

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

    public async onCreateFeatureOKBtnPress(): Promise<void> {
        // @ts-expect-error Fiori Elements runtime injects base
        const base = this.base;
        const oBindingContext = base.getView().getBindingContext();
        await base
            .getExtensionAPI()
            .editFlow.invokeAction('RetrofitService.createDefaultTargetFeature', {
                contexts: oBindingContext,
            });
    }

    public async onCreateFeatureCancelBtnPress(): Promise<void> {
        this._createFeatureDialog.close();
    }

    public openCreateFeatureDialog(): void {
        if (!this._createFeatureDialog) {
            Fragment.load({
                id: 'createFeatureDialogFragment',
                name: 'com.sap.calm.imp.cdm.retrofit.ui.ext.fragment.CreateFeatureDialog',
                // @ts-expect-error Fiori Elements runtime injects base
                controller: this.base.getView().getController(),
            }).then((oDialog: Control | Control[]) => {
                // @ts-expect-error Fiori Elements runtime injects base
                this.base.getView().addDependent(oDialog);
                const dialog = Array.isArray(oDialog) ? oDialog[0] : oDialog;
                this._createFeatureDialog = dialog as Dialog;
                this._createFeatureDialog.open();
            });
        } else {
            this._createFeatureDialog.open();
        }
    }
}
