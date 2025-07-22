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
        if (oFilterControl instanceof MultiComboBox) {
            const aSelectedKeys = oFilterControl.getSelectedKeys();
            if (aSelectedKeys.length === 0) {
                // This means no value stored in variant or app state, so give default value 'yes'
                oFilterControl.setSelectedKeys([Constants.YES_OPTION]);
            }
        }
    }
}
