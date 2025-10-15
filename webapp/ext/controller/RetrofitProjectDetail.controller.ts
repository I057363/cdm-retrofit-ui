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

/**
 * @namespace com.sap.calm.imp.cdm.retrofit.ui.ext.controller
 */

export default class RetrofitProjectDetail extends ControllerExtension {
    private _createFeatureDialog?: Dialog;
    private _createTransportDialog?: Dialog;
    private _rejectDialog?: Dialog;
    // Ensure we only inject the default status filter once per controller instance
    private _defaultStatusApplied = false;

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

    // Custom minimal event interface to avoid relying on full sap.ui.base.Event typings
    public onBeforeRebindRetrofitItemsTable(oEvent: {
        getParameter?: (name: string) => unknown;
        getParameters?: (name: string) => unknown;
    }): void {
        // Apply a default filter status = 'Open' only once and only if user hasn't already set a status filter
        if (this._defaultStatusApplied) {
            return; // already injected
        }

        try {
            const collectionBindingInfo = oEvent?.getParameter
                ? oEvent.getParameter('collectionBindingInfo')
                : oEvent?.getParameters?.('collectionBindingInfo');
            if (!collectionBindingInfo) {
                return; // Can't proceed without binding info API
            }

            interface CollectionBindingInfoAPI {
                addFilter?(f: Filter): void;
                getFilters?(): Filter[];
                filters?: Filter[];
            }
            const api = collectionBindingInfo as unknown as CollectionBindingInfoAPI;

            // Try to detect existing status filter (defensive: inspect internal structure if available)
            type MaybeFilter = Filter & {
                sPath?: string;
                path?: string;
                aFilters?: MaybeFilter[];
                filters?: MaybeFilter[];
            };
            const existingFilters: MaybeFilter[] =
                (api.getFilters?.() as MaybeFilter[]) || (api.filters as MaybeFilter[]) || [];
            const inspect = (filterObj: MaybeFilter | undefined): boolean => {
                if (!filterObj) return false;
                if (filterObj.sPath === 'status' || filterObj.path === 'status') {
                    return true;
                }
                const nested = filterObj.aFilters || filterObj.filters;
                return Array.isArray(nested) && nested.some(inspect);
            };
            const hasStatusFilter = existingFilters.some(inspect);
            if (hasStatusFilter) {
                this._defaultStatusApplied = true; // don't try again next time
                return;
            }

            const oStatusFilter = new Filter({
                filters: [
                    new Filter({
                        path: 'status',
                        operator: FilterOperator.EQ,
                        value1: RetrofitStatus.OPEN,
                    }),
                    new Filter({
                        path: 'status',
                        operator: FilterOperator.EQ,
                        value1: RetrofitStatus.WAIT_FOR_CATEGORIZATION,
                    }),
                    new Filter({
                        path: 'status',
                        operator: FilterOperator.EQ,
                        value1: RetrofitStatus.RETROFIT_ERROR,
                    }),
                    new Filter({
                        path: 'status',
                        operator: FilterOperator.EQ,
                        value1: RetrofitStatus.CATEGORIZATION_ERROR,
                    }),
                    new Filter({
                        path: 'status',
                        operator: FilterOperator.EQ,
                        value1: RetrofitStatus.PARTIALLY_RETROFITTED,
                    }),
                    new Filter({
                        path: 'status',
                        operator: FilterOperator.EQ,
                        value1: RetrofitStatus.RETROFIT_STARTED,
                    }),
                ],
                and: false, // OR
            });
            if (api.addFilter) {
                api.addFilter(oStatusFilter);
            } else {
                // Fallback: push into filters array if API doesn't offer addFilter
                if (Array.isArray(api.filters)) {
                    api.filters.push(oStatusFilter);
                }
            }
            this._defaultStatusApplied = true;
        } catch {
            // Fail silently; we don't want to block binding if FE internal signature changes
            // console.debug('Failed to inject default status filter', e);
        }
    }
}
