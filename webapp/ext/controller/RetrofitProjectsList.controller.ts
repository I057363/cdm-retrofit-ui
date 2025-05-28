import ControllerExtension from 'sap/ui/core/mvc/ControllerExtension';
import Event from 'sap/ui/base/Event';
import MultiComboBox from 'sap/m/MultiComboBox';
import FilterOperator from 'sap/ui/model/FilterOperator';
/**
 * @namespace com.sap.calm.imp.cdm.retrofit.ui.ext.controller.RetrofitProjectsList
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
        api.setFilterValues('openRetrofitCount', FilterOperator.BT, 0);
    }
}
