import BaseComponent from 'sap/fe/core/AppComponent';
import JSONModel from 'sap/ui/model/json/JSONModel';

/**
 * @namespace com.sap.calm.imp.cdm.retrofit.ui
 */
export default class Component extends BaseComponent {
    public static metadata = {
        manifest: 'json',
    };

    /**
     * The component is initialized by UI5 automatically during the startup of the app and calls the init method once.
     * @public
     * @override
     */
    public init(): void {
        super.init();
        this.prepareOpenRetrofitCountFilterModel();
    }

    private prepareOpenRetrofitCountFilterModel(): void {
        const data = {
            items: [
                { key: 'Yes', desc: 'Yes_Desc' },
                { key: 'No', desc: 'No_Desc' },
            ],
        };
        const oModel = new JSONModel(data);
        this.setModel(oModel, 'openRetrofitCountFilterModel');
    }
}
