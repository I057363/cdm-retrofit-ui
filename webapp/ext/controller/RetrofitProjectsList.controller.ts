import ControllerExtension from 'sap/ui/core/mvc/ControllerExtension';
import MultiComboBox from 'sap/m/MultiComboBox';
import Constants from '../../constant/Constants';
import ControlIds from '../../constant/ControlIds';

/**
 * @namespace com.sap.calm.imp.cdm.retrofit.ui.ext.controller
 */

export default class RetrofitProjectsList extends ControllerExtension {
    static overrides = {
        onAfterRendering: function () {
            this.setDefaultFilterValues();
        },
    };

    private setDefaultFilterValues(): void {
        const oFilterControl = this.getView().byId(ControlIds.OPEN_RETROFIT_COUNT_FILTER_ID);
        if (oFilterControl instanceof MultiComboBox) {
            const aSelectedKeys = oFilterControl.getSelectedKeys();
            if (aSelectedKeys.length === 0) {
                // This means no value stored in variant or app state, so give default value 'yes'
                oFilterControl.setSelectedKeys([Constants.YES_OPTION]);
            }
        }
    }
}
