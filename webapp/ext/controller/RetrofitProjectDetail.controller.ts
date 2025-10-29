import CommonUtil from '../../util/CommonUtil';
import SemanticObjects from '../enum/SemanticObjects';
import Context from 'sap/ui/model/odata/v4/Context';
import ControllerExtension from 'sap/ui/core/mvc/ControllerExtension';
import Message from 'sap/ui/core/message/Message';
import MessageType from 'sap/ui/core/message/MessageType';
import ModelHelper from '../../model/ModelHelper';
import Dialog from 'sap/m/Dialog';
import MessageBox from 'sap/m/MessageBox';
import DialogFragment from '../../constant/DialogFragment';
import View from 'sap/ui/core/mvc/View';
import ProjectDetailContent from '../../type/ProjectDetailContent';
import ResourceModel from 'sap/ui/model/resource/ResourceModel';
import Filter from 'sap/ui/model/Filter';
import FilterOperator from 'sap/ui/model/FilterOperator';
import RetrofitStatus from '../enum/RetrofitStatus';
import CollectionBindingInfo from 'sap/fe/macros/CollectionBindingInfo';
import Button from 'sap/m/Button';

/**
 * @namespace com.sap.calm.imp.cdm.retrofit.ui.ext.controller
 */

export default class RetrofitProjectDetail extends ControllerExtension {
    private _createFeatureDialog?: Dialog;
    private _createTransportDialog?: Dialog;
    private _rejectDialog?: Dialog;
    private _defaultStatusFilter?: Filter;
    // @ts-expect-error Fiori Elements runtime injects base
    // this value is used in static context methods
    private _isEditAllowed?: boolean;

    private static readonly DEFAULT_STATUS_VALUES = [
        RetrofitStatus.OPEN,
        RetrofitStatus.WAIT_FOR_CATEGORIZATION,
        RetrofitStatus.RETROFIT_ERROR,
        RetrofitStatus.CATEGORIZATION_ERROR,
        RetrofitStatus.PARTIALLY_RETROFITTED,
        RetrofitStatus.RETROFIT_STARTED,
    ];

    private _buildDefaultStatusFilter(): Filter {
        if (!this._defaultStatusFilter) {
            this._defaultStatusFilter = new Filter({
                filters: RetrofitProjectDetail.DEFAULT_STATUS_VALUES.map(
                    status =>
                        new Filter({
                            path: 'status',
                            operator: FilterOperator.EQ,
                            value1: status,
                        }),
                ),
                and: false,
            });
        }
        return this._defaultStatusFilter;
    }

    public static readonly overrides = {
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
                    'isEditAllowed',
                ]);
                const oExtensionAPI = this.base.getExtensionAPI();
                oExtensionAPI.hideMessage();
                const sCanonicalPath = oBindingContext.getCanonicalPath();

                if (sCanonicalPath.startsWith('/RetrofitHeadData')) {
                    // This is for retrofit head data detail page
                    return;
                }
                const oDataModel = await oBindingContext.requestObject(oBindingContext.getPath());
                this._isEditAllowed = oDataModel.isEditAllowed;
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

        onPageReady: async function (): Promise<void> {
            // Perform any necessary actions before rendering the view
            const ctx = this.base.getView().getBindingContext();
            if (!ctx) {
                return;
            }
            if (ctx.getCanonicalPath().startsWith('/RetrofitProjects')) {
                if (!this._isEditAllowed) {
                    this.hideAllActionButtons();
                }
                return;
            }

            const fullPath = ctx.getPath();
            const navIdx = fullPath.indexOf('/toRetrofitHeadData');
            if (navIdx === -1) {
                return; // Not in retrofit head data navigation
            }

            const parentPath = fullPath.substring(0, navIdx);
            const parentCtxBinding = ctx.getModel().bindContext(parentPath);
            const parentCtx = parentCtxBinding.getBoundContext() as Context | null;
            if (!parentCtx) {
                return;
            }
            const parentObj = (await parentCtx.requestObject()) as { isEditAllowed?: boolean };
            if (!parentObj.isEditAllowed) {
                this.hideAllActionButtons();
            }
        },
    };

    public hideAllActionButtons(): void {
        const aActionButtonIds: string[] = [
            'com.sap.calm.imp.cdm.retrofit.ui::RetrofitProjectsObjectPage--fe::StandardAction::Edit',
            'com.sap.calm.imp.cdm.retrofit.ui::RetrofitProjectsObjectPage--fe::CustomAction::MenuActions-internalBtn',
            'com.sap.calm.imp.cdm.retrofit.ui::RetrofitProjectsObjectPage--fe::table::toRetrofitHeadData::LineItem::RetrofitHeadData::DataFieldForAction::RetrofitService.regenerateRetrofit',
            'com.sap.calm.imp.cdm.retrofit.ui::RetrofitProjectsObjectPage--fe::table::toRetrofitHeadData::LineItem::RetrofitHeadData::DataFieldForAction::RetrofitService.startRetrofit',
            'com.sap.calm.imp.cdm.retrofit.ui::RetrofitProjectsObjectSubPage--fe::table::toRetrofitObjects::LineItem::Auto::CustomAction::reject',
            'com.sap.calm.imp.cdm.retrofit.ui::RetrofitProjectsObjectSubPage--fe::StandardAction::Edit',
        ];
        const oView = this.getView();
        for (const sId of aActionButtonIds) {
            const oCtrl = oView.byId(sId);
            if (oCtrl instanceof Button) {
                oCtrl.setVisible(false);
            }
        }
    }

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

    private async _checkTransportInCreation(view: View): Promise<boolean> {
        const oBindingContext = view.getBindingContext();
        const oDataModel = oBindingContext.getObject() as ProjectDetailContent;
        const isEmpty = (val: unknown): boolean => val == null || val === '';
        if (
            (oDataModel.defaultWorkbenchTempTransportId != null &&
                isEmpty(oDataModel.defaultWorkbenchTransportId) &&
                isEmpty(oDataModel.defaultWorkbenchCreationErrorMessage)) ||
            (oDataModel.defaultCustomizingTempTransportId != null &&
                isEmpty(oDataModel.defaultCustomizingTransportId) &&
                isEmpty(oDataModel.defaultCustomizingCreationErrorMessage))
        ) {
            const i18nModel = view.getModel('i18n') as ResourceModel;
            const bundleOrPromise = i18nModel.getResourceBundle?.();
            const bundle =
                bundleOrPromise instanceof Promise ? await bundleOrPromise : bundleOrPromise;
            // getResourceBundle may return the bundle or a promise depending on async configuration
            if (bundle) {
                MessageBox.information(bundle.getText('transportCreationPending'), {
                    title: bundle.getText('informationTitle'),
                });
                return true;
            }
            return false;
        }
        return false;
    }

    public async openCreateFeatureDialog(): Promise<void> {
        // @ts-expect-error Fiori Elements runtime injects base
        const view = this.base.getView();
        await view.getBindingContext().requestObject();
        if (await this._checkTransportInCreation(view)) {
            return;
        }
        if (!this._createFeatureDialog) {
            this._createFeatureDialog = await CommonUtil.createDialog(
                DialogFragment.CREATE_FEATURE.id,
                DialogFragment.CREATE_FEATURE.name,
                view,
            );
        }
        this._createFeatureDialog.open();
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
        if (await this._checkTransportInCreation(view)) {
            return;
        }
        if (!this._createTransportDialog) {
            this._createTransportDialog = await CommonUtil.createDialog(
                DialogFragment.CREATE_TRANSPORT.id,
                DialogFragment.CREATE_TRANSPORT.name,
                view,
            );
        }
        this._createTransportDialog.open();
    }

    public async onRejectOKBtnPress(): Promise<void> {
        // @ts-expect-error Fiori Elements runtime injects base
        const base = this.base;
        const oBindingContext = base.getView().getBindingContext();
        await base.getExtensionAPI().editFlow.invokeAction('RetrofitService.rejectForAutoObjects', {
            contexts: oBindingContext,
        });
        this._rejectDialog.close();
    }

    public async onRejectCancelBtnPress(): Promise<void> {
        this._rejectDialog.close();
    }

    public async openRejectDialog(): Promise<void> {
        // @ts-expect-error Fiori Elements runtime injects base
        const view = this.base.getView();
        if (!this._rejectDialog) {
            this._rejectDialog = await CommonUtil.createDialog(
                DialogFragment.REJECT_AUTO.id,
                DialogFragment.REJECT_AUTO.name,
                view,
            );
        }
        this._rejectDialog.open();
    }

    public onBeforeRebindRetrofitItemsTable(oEvent: {
        getParameter?: (name: string) => unknown;
    }): void {
        const collectionBindingInfo = oEvent.getParameter('collectionBindingInfo');
        if (!collectionBindingInfo) {
            return; // Can't proceed without binding info API
        }
        const api = collectionBindingInfo as CollectionBindingInfo;
        if (api.getFilters() !== undefined) {
            return;
        }
        api.addFilter(this._buildDefaultStatusFilter());
    }
}
