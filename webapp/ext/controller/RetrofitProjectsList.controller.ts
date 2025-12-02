import ControllerExtension from 'sap/ui/core/mvc/ControllerExtension';
import Constants from '../../constant/Constants';
import ControlIds from '../../constant/ControlIds';
import Filter from 'sap/ui/model/Filter';
import FilterOperator from 'sap/ui/model/FilterOperator';
import CollectionBindingInfo from 'sap/fe/macros/CollectionBindingInfo';
import VariantManagement from 'sap/ui/fl/variants/VariantManagement';

// Add a typed event interface for the table refresh
interface TableRefreshEvent extends Event {
    getParameter(name: 'collectionBindingInfo'): CollectionBindingInfo;
}
/**
 * @namespace com.sap.calm.imp.cdm.retrofit.ui.ext.controller
 */

export default class RetrofitProjectsList extends ControllerExtension {
    private projectIdInStartupParams: string | undefined;

    static overrides = {
        onAfterRendering: function (): void {
            if (!this.projectIdInStartupParams) {
                this.setDefaultFilterValues();
            }
        },
        onBeforeRendering: async function (): Promise<void> {
            const oStartupParameters = this.base
                .getAppComponent()
                .getComponentData().startupParameters;
            this.projectIdInStartupParams = oStartupParameters.projectId;
            if (!this.projectIdInStartupParams) {
                return;
            }

            const aFilters = [
                new Filter({
                    path: 'projectId',
                    operator: FilterOperator.EQ,
                    value1: oStartupParameters.projectId,
                }),
            ];

            const oBinding = this.getView()
                .getModel()
                .bindList('/RetrofitProjects', undefined, undefined, aFilters, {
                    $$groupId: '$direct',
                });
            const aContexts = await oBinding.requestContexts();

            if (aContexts?.length === 0) {
                return;
            }

            if (aContexts?.length === 1) {
                const sProjectId = aContexts[0].getProperty('projectId');
                const sTargetTenant = aContexts[0].getProperty('targetTenant');

                this.base.getExtensionAPI().routing.navigateToRoute('RetrofitProjectsObjectPage', {
                    key: `projectId=${sProjectId},targetTenant='${sTargetTenant}',IsActiveEntity=true`,
                });
            }
        },
    };

    // @ts-expect-error: The error TS6133 ("'setDefaultFilterValues' is declared but its value is never read") occurs
    // because TypeScript does not recognize that the method is being used via the static overrides object, which is a UI5 pattern and not standard TypeScript usage.
    private setDefaultFilterValues(): void {
        const oPageVariantManagement = this.getView().byId(
            ControlIds.LIST_REPORT_VARIANT_MANAGEMENT_ID,
        ) as VariantManagement & { getStandardVariantKey(): string };
        // via debugging, so far the standard variant key is same as control id, so use it as fallback
        const standardOrFallbackKey =
            oPageVariantManagement?.getStandardVariantKey() ||
            ControlIds.LIST_REPORT_VARIANT_MANAGEMENT_ID;
        if (oPageVariantManagement.getCurrentVariantKey() === standardOrFallbackKey) {
            // This is standard variant, give default value
            // @ts-expect-error Fiori Elements runtime injects base
            this.base
                .getExtensionAPI()
                .setFilterValues('hasOpenRetrofit', FilterOperator.EQ, Constants.YES_OPTION);
        }
    }

    public onTableRefresh(event: TableRefreshEvent): void {
        if (!this.projectIdInStartupParams) {
            return;
        }

        const collectionBindingInfoAPI = event.getParameter('collectionBindingInfo');

        // Add a filter
        const filter = new Filter({
            path: 'projectId',
            operator: FilterOperator.EQ,
            value1: this.projectIdInStartupParams,
        });
        collectionBindingInfoAPI.addFilter(filter);
    }
}
