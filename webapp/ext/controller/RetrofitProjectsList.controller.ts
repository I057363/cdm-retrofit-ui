import ControllerExtension from 'sap/ui/core/mvc/ControllerExtension';
import Event from 'sap/ui/base/Event';
import MultiComboBox from 'sap/m/MultiComboBox';
import FilterOperator from 'sap/ui/model/FilterOperator';
import Constants from '../../constant/Constants';

/**
 * @namespace com.sap.calm.imp.cdm.retrofit.ui.ext.controller
 */

export default class RetrofitProjectsList extends ControllerExtension {
    static overrides = {
        onInit(this: RetrofitProjectsList) {
            // @ts-expect-error Fiori Elements runtime injects base
            const api = this.base.getExtensionAPI();
            if (api) {
                api.setFilterValues(Constants.OPEN_RETROFIT_COUNT_FILTER, FilterOperator.GT, [0]);
            }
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
                if (selectedProjectKeys.length === 2 || selectedProjectKeys.length === 0) {
                    api.setFilterValues(
                        Constants.OPEN_RETROFIT_COUNT_FILTER,
                        FilterOperator.All,
                        []
                    );
                } else if (selectedProjectKeys.length === 1) {
                    const value = selectedProjectKeys[0];
                    if (value === Constants.NO_OPTION) {
                        api.setFilterValues(
                            Constants.OPEN_RETROFIT_COUNT_FILTER,
                            FilterOperator.EQ,
                            [0]
                        );
                    } else if (value === Constants.YES_OPTION) {
                        api.setFilterValues(
                            Constants.OPEN_RETROFIT_COUNT_FILTER,
                            FilterOperator.GT,
                            [0]
                        );
                    }
                }
            }
        }
    }
}
