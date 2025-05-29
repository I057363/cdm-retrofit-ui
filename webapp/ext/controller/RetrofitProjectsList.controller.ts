import ControllerExtension from 'sap/ui/core/mvc/ControllerExtension';
import Event from 'sap/ui/base/Event';
import MultiComboBox from 'sap/m/MultiComboBox';
import FilterOperator from 'sap/ui/model/FilterOperator';
import Constants from '../../constant/Constants';

/**
 * @namespace com.sap.calm.imp.cdm.retrofit.ui.ext.controller
 */

export default class RetrofitProjectsList extends ControllerExtension {
    static overrides = {};
    /**
     * Handles selection change for the Open Retrofits MultiComboBox filter.
     * @param oEvent The selectionChange event object.
     */
    public onOpenRetrofitsFilterSelectionChanged(oEvent: Event): void {
        //log the event for debugging purposes
        console.log('Open Retrofits filter selection changed 111');
        const oSource = oEvent.getSource() as MultiComboBox;
        const aSelectedKeys = oSource.getSelectedKeys();
        const api = this.base.getExtensionAPI();
        if (aSelectedKeys.length === 2 || aSelectedKeys.length === 0) {
            //should show all projects
            api.setFilterValues('openRetrofitCount', FilterOperator.All, []);
        } else if (aSelectedKeys.length === 1) {
            const value = aSelectedKeys[0];
            if (value === Constants.NO_OPTION) {
                api.setFilterValues('openRetrofitCount', FilterOperator.EQ, [0]);
            } else if (value === Constants.YES_OPTION) {
                api.setFilterValues('openRetrofitCount', FilterOperator.GT, [0]);
            }
        }
    }
}
