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

/**
 * @namespace com.sap.calm.imp.cdm.retrofit.ui.ext.controller
 */

export default class RetrofitProjectDetail extends ControllerExtension {
    private _createFeatureDialog?: Dialog;
    private _createTransportDialog?: Dialog;
    private _rejectDialog?: Dialog;
    private _defaultStatusFilter?: Filter;
    private _showChangeTrackingDialog?: Dialog;
    public _initialWorkbenchTransportId: string | null = null; // public to satisfy linter usage detection inside static overrides
    public _initialCustomizingTransportId: string | null = null;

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
                const oExtensionAPI = this.base.getExtensionAPI();
                oExtensionAPI.hideMessage();
                const sCanonicalPath = oBindingContext.getCanonicalPath();
                if (sCanonicalPath.startsWith('/RetrofitHeadData')) {
                    // This is for retrofit head data detail page
                    return;
                }

                const oDataModel = await oBindingContext.requestObject(oBindingContext.getPath());

                this._initialWorkbenchTransportId =
                    (oDataModel.defaultWorkbenchTransportId as unknown as string) ?? null;
                this._initialCustomizingTransportId =
                    (oDataModel.defaultCustomizingTransportId as unknown as string) ?? null;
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
                        oDataModel.defaultWorkbenchTempTransportId,
                        oDataModel.defaultCustomizingTempTransportId,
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

        editFlow: {
            async onBeforeSave(): Promise<void> {
                const view = (this as unknown as { base: { getView(): View } }).base.getView();
                const oBindingContext = this.base
                    .getExtensionAPI()
                    .getBindingContext() as import('sap/ui/model/odata/v4/Context').default;
                if (!oBindingContext) {
                    return;
                }

                const oDataModel = await oBindingContext.requestObject();

                if (
                    !this.isChanged(
                        oDataModel.defaultWorkbenchTransportId,
                        oDataModel.defaultCustomizingTransportId,
                    )
                ) {
                    return; // no change -> allow save
                }
                const i18nModel = view.getModel('i18n') as ResourceModel;
                const bundleOrPromise = i18nModel?.getResourceBundle?.();
                const bundle =
                    bundleOrPromise instanceof Promise ? await bundleOrPromise : bundleOrPromise;
                const title = bundle?.getText('informationTitle') || 'Information';
                const text = bundle.getText('confirmSave');
                await new Promise<void>((resolve, reject) => {
                    MessageBox.confirm(text, {
                        id: 'confirmSaveDialog',
                        title,
                        actions: [MessageBox.Action.OK, MessageBox.Action.CANCEL],
                        onClose: action => {
                            if (action === MessageBox.Action.OK) {
                                resolve();
                            } else {
                                reject(new Error('Save cancelled by user'));
                            }
                        },
                    });
                });
            },
        },
    };

    public isChanged(currentWorkbench: string | null, currentCustomizing: string | null): boolean {
        const wChanged = this._initialWorkbenchTransportId !== (currentWorkbench ?? null);
        const cChanged = this._initialCustomizingTransportId !== (currentCustomizing ?? null);
        const wChangedToNull =
            currentWorkbench === null && this._initialWorkbenchTransportId !== null;
        const cChangedToNull =
            currentCustomizing === null && this._initialCustomizingTransportId !== null;

        return (wChanged && !wChangedToNull) || (cChanged && !cChangedToNull);
    }

    public onProjectLinkPress(projectID: string): void {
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
        this.hideMessage();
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
        this.hideMessage();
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

    public async showChangeTracking(): Promise<void> {
        if (!this._showChangeTrackingDialog) {
            // @ts-expect-error Fiori Elements runtime injects base
            this._showChangeTrackingDialog = await this.base.getExtensionAPI().loadFragment({
                id: DialogFragment.CHANGE_TRACKING.id,
                name: DialogFragment.CHANGE_TRACKING.name,
                controller: this,
            });
        }
        this._showChangeTrackingDialog.open();
    }

    public async closeChangeTracking(): Promise<void> {
        this._showChangeTrackingDialog.close();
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
    private hideMessage(): void {
        // @ts-expect-error Fiori Elements runtime injects base
        const oExtensionAPI = this.base.getExtensionAPI();
        oExtensionAPI.hideMessage();
    }
}
