import ControllerExtension from 'sap/ui/core/mvc/ControllerExtension';
import MultiComboBox from 'sap/m/MultiComboBox';
import Constants from '../../constant/Constants';
import ControlIds from '../../constant/ControlIds';
import Filter from 'sap/ui/model/Filter';
import FilterOperator from 'sap/ui/model/FilterOperator';
import CollectionBindingInfo from 'sap/fe/macros/CollectionBindingInfo';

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
        onBeforeRendering: async function (): Promise<void> {
            const oStartupParameters = this.base
                .getAppComponent()
                .getComponentData().startupParameters;

            if (!oStartupParameters?.projectId) {
                return;
            } else {
                this.startupProjectId = oStartupParameters.projectId;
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

            if (aContexts?.length == 0) {
                console.log(
                    '[RetrofitProjectsList] No matching project found for id=' +
                        oStartupParameters.projectId,
                );
                return;
            }

            if (aContexts?.length == 1) {
                const sProjectId = aContexts[0].getProperty('projectId');
                const sTargetTenant = aContexts[0].getProperty('targetTenant');
                console.log(
                    `[RetrofitProjectsList] Unique project found: ID=${sProjectId}, TargetTenant=${sTargetTenant}`,
                );

                this.base.getExtensionAPI().routing.navigateToRoute('RetrofitProjectsObjectPage', {
                    key: `projectId=${sProjectId},targetTenant='${sTargetTenant}',IsActiveEntity=true`,
                });
            } else {
                this.projectIdInStartupParams = oStartupParameters.projectId;
                console.log(
                    `[RetrofitProjectsList] Multiple projects found for id=${oStartupParameters.projectId}, remain on list (consider applying hidden filter).`,
                );
                sap.ui.require(
                    ['com/sap/calm/imp/cdm/retrofit/ui/ext/formatter/OpenRetrofitsFilterFormatter'],
                    () => this.setDefaultFilterValues(),
                );
            }
        },

        onAfterRendering: async function (): Promise<void> {
            // This is to make sure the resource of 'OpenRetrofitsFilterFormatter' must be loaded successfully first before setting default values.
            // Otherwise, the operator of formatOptions defined in 'OpenRetrofitsFilter.fragment.xml' might be undefined due to delays in loading
            sap.ui.require(
                ['com/sap/calm/imp/cdm/retrofit/ui/ext/formatter/OpenRetrofitsFilterFormatter'],
                () => this.setDefaultFilterValues(),
            );
        },
    };

    // @ts-expect-error: The error TS6133 ("'setDefaultFilterValues' is declared but its value is never read") occurs
    // because TypeScript does not recognize that the method is being used via the static overrides object, which is a UI5 pattern and not standard TypeScript usage.
    private setDefaultFilterValues(): void {
        const oFilterControl = this.getView().byId(ControlIds.OPEN_RETROFIT_COUNT_FILTER_ID);

        if (!(oFilterControl instanceof MultiComboBox)) return;

        const selected = oFilterControl.getSelectedKeys();

        if (this.projectIdInStartupParams) {
            if (selected.length > 0) {
                oFilterControl.setSelectedKeys([]);
            }
            return;
        }
        if (selected.length === 0) {
            oFilterControl.setSelectedKeys([Constants.YES_OPTION]);
        }
    }

    public onTableRefresh(event: TableRefreshEvent): void {
        if (!this.projectIdInStartupParams) {
            return;
        }

        const collectionBindingInfoAPI = event.getParameter('collectionBindingInfo');

        //Add a filter
        const filter = new Filter({
            path: 'projectId',
            operator: FilterOperator.EQ,
            value1: this.projectIdInStartupParams,
        });
        collectionBindingInfoAPI.addFilter(filter);
    }
}
