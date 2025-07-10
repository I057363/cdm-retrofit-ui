import ControllerExtension from 'sap/ui/core/mvc/ControllerExtension';
import Event from 'sap/ui/base/Event';
import MultiComboBox from 'sap/m/MultiComboBox';
import FilterOperator from 'sap/ui/model/FilterOperator';
import Constants from '../../constant/Constants';
import ModelHelper from '../../model/ModelHelper';

/**
 * @namespace com.sap.calm.imp.cdm.retrofit.ui.ext.controller
 */

export default class RetrofitProjectsList extends ControllerExtension {
    private static isFirstLoad = true;
    static overrides = {
        onAfterRendering: function () {
            RetrofitProjectsList.isFirstLoad = true;
        },

        routing: {
            onAfterBinding: function () {
                if (RetrofitProjectsList.isFirstLoad) {
                    const api = this.base.getExtensionAPI();
                    if (api) {
                        api.setFilterValues(
                            Constants.OPEN_RETROFIT_COUNT_FILTER,
                            FilterOperator.GT,
                            [0]
                        );
                    }
                    RetrofitProjectsList.isFirstLoad = false;
                }
            },
        },
    };
    /**
     * Handles selection change for the Open Retrofits MultiComboBox filter.
     * @param oEvent The selectionChange event object.
     */
    public onOpenRetrofitsFilterSelectionChanged(oEvent: Event): void {
        const sourceControl = oEvent.getSource();
        if (sourceControl instanceof MultiComboBox) {
            const selectedProjectKeys = sourceControl.getSelectedKeys();
            // @ts-expect-error Fiori Elements runtime injects base
            const api = this.base.getExtensionAPI();
            if (api) {
                const { operator, value } = ModelHelper.getOpenRetrofitFilter(selectedProjectKeys);
                api.setFilterValues(Constants.OPEN_RETROFIT_COUNT_FILTER, operator, value);
            }
        }
    }
}
