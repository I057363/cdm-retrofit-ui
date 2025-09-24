import CommonUtil from '../../util/CommonUtil';
import SemanticObjects from '../enum/SemanticObjects';
import Context from 'sap/ui/model/odata/v4/Context';
import ControllerExtension from 'sap/ui/core/mvc/ControllerExtension';
import Message from 'sap/ui/core/message/Message';
import MessageType from 'sap/ui/core/message/MessageType';
import ModelHelper from '../../model/ModelHelper';
import Fragment from 'sap/ui/core/Fragment';
import Dialog from 'sap/m/Dialog';
import MessageBox from 'sap/m/MessageBox';

/**
 * @namespace com.sap.calm.imp.cdm.retrofit.ui.ext.controller
 */

export default class RetrofitProjectDetail extends ControllerExtension {
    private _createFeatureDialog?: Dialog;
    private _createTransportDialog?: Dialog;

    static overrides = {
        routing: {
            async onAfterBinding(oBindingContext: Context): Promise<void> {
                // Since the field 'retrofitTargetProjectId' is not part of keys or visible field on object page, FE will not load it automatically when odata query is executed.
                // However, we need it in navigation mapping (see CDS) so explicitly request it here.
                await oBindingContext.requestProperty([
                    'retrofitTargetProjectId',
                    'defaultTargetFeatureId',
                    'defaultTargetFeatureTitle',
                    'defaultWorkbenchTempTransportId',
                    'defaultWorkbenchCreationErrorMessage',
                    'defaultCustomizingTempTransportId',
                    'defaultCustomizingCreationErrorMessage',
                    'defaultWorkbenchTransportId',
                    'defaultCustomizingTransportId',
                ]);

                const oDataModel = await oBindingContext.requestObject(oBindingContext.getPath());
                const oExtensionAPI = this.base.getExtensionAPI();
                oExtensionAPI.hideMessage();

                // Only display the defaultRetrofitTargetError and defaultRetrofitTargetNotMaintainedInfo in project detail page, not in retrofit object level page.
                if (!oDataModel.projectId) {
                    return;
                }
                if (
                    ModelHelper.isDefaultTargetStatusNotOk(
                        oDataModel.defaultTargetFeatureStatus,
                        oDataModel.defaultWorkbenchTransportStatus,
                        oDataModel.defaultCustomizingTransportStatus,
                    )
                ) {
                    const oErrorMessage = new Message({
                        type: MessageType.Error,
                        message: oExtensionAPI
                            .getModel('i18n')
                            .getResourceBundle()
                            .getText('defaultRetrofitTargetError'),
                    });
                    oExtensionAPI.showMessages([oErrorMessage]);
                }
                if (
                    ModelHelper.isDefaultTargetNotMaintained(
                        oDataModel.defaultTargetFeatureTitle,
                        oDataModel.defaultWorkbenchTransportId,
                        oDataModel.defaultCustomizingTransportId,
                    )
                ) {
                    const oInfoMessage = new Message({
                        type: MessageType.Information,
                        message: oExtensionAPI
                            .getModel('i18n')
                            .getResourceBundle()
                            .getText('defaultRetrofitTargetNotMaintainedInfo'),
                    });
                    oExtensionAPI.showMessages([oInfoMessage]);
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
        this._createFeatureDialog.close();
    }

    public async onCreateFeatureCancelBtnPress(): Promise<void> {
        this._createFeatureDialog.close();
    }

    private _showTransportPendingInfo(view): boolean {
        const oBindingContext = view.getBindingContext();
        const oDataModel = oBindingContext.getObject();
        const isEmpty = val => val == null || val === '';
        if (
            (oDataModel.defaultWorkbenchTempTransportId != null &&
                isEmpty(oDataModel.defaultWorkbenchTransportId) &&
                isEmpty(oDataModel.defaultWorkbenchCreationErrorMessage)) ||
            (oDataModel.defaultCustomizingTempTransportId != null &&
                isEmpty(oDataModel.defaultCustomizingTransportId) &&
                isEmpty(oDataModel.defaultCustomizingCreationErrorMessage))
        ) {
            const i18nModel = view.getModel('i18n');
            const resourceBundle = i18nModel?.getResourceBundle();
            const message = resourceBundle.getText('transportCreationPending');
            const title = resourceBundle.getText('informationTitle');
            MessageBox.information(message, { title });
            return true;
        }
        return false;
    }

    public async openCreateFeatureDialog(): Promise<void> {
        // @ts-expect-error Fiori Elements runtime injects base
        const view = this.base.getView();
        await view.getBindingContext().requestObject();
        if (this._showTransportPendingInfo(view)) {
            return;
        }
        if (!this._createFeatureDialog) {
            const oDialog = await Fragment.load({
                id: 'createFeatureDialogFragment',
                name: 'com.sap.calm.imp.cdm.retrofit.ui.ext.fragment.CreateFeatureDialog',
                controller: view.getController(),
            });
            const dialog = Array.isArray(oDialog) ? oDialog[0] : oDialog;
            this._createFeatureDialog = dialog as Dialog;
            view.addDependent(this._createFeatureDialog);
            this._createFeatureDialog.open();
        } else {
            this._createFeatureDialog.open();
        }
    }

    public async onCreateTransportOKBtnPress(): Promise<void> {
        // @ts-expect-error Fiori Elements runtime injects base
        const base = this.base;
        const oBindingContext = base.getView().getBindingContext();
        await base
            .getExtensionAPI()
            .editFlow.invokeAction('RetrofitService.createDefaultTargetTransports', {
                contexts: oBindingContext,
            });
        this._createTransportDialog.close();
    }

    public async onCreateTransportCancelBtnPress(): Promise<void> {
        this._createTransportDialog.close();
    }

    public async openCreateTransportDialog(): Promise<void> {
        // @ts-expect-error Fiori Elements runtime injects base
        const view = this.base.getView();
        await view.getBindingContext().requestObject();
        if (this._showTransportPendingInfo(view)) {
            return;
        }
        if (!this._createTransportDialog) {
            const oDialog = await Fragment.load({
                id: 'createTransportDialogFragment',
                name: 'com.sap.calm.imp.cdm.retrofit.ui.ext.fragment.CreateTransportDialog',
                controller: view.getController(),
            });
            const dialog = Array.isArray(oDialog) ? oDialog[0] : oDialog;
            this._createTransportDialog = dialog as Dialog;
            view.addDependent(this._createTransportDialog);
            this._createTransportDialog.open();
        } else {
            this._createTransportDialog.open();
        }
    }
}
