import BaseComponent from 'sap/fe/core/AppComponent';
import JSONModel from 'sap/ui/model/json/JSONModel';
import UnifiedResourceBundle from './model/UnifiedResourceBundle';
import ModelName from './constant/ModelName';
import ModelHelper from './model/ModelHelper';

/**
 * @namespace com.sap.calm.imp.cdm.retrofit.ui
 */
export default class Component extends BaseComponent {
    public static metadata = {
        manifest: 'json',
    };

    public oBundle: UnifiedResourceBundle;

    /**
     * The component is initialized by UI5 automatically during the startup of the app and calls the init method once.
     * @public
     * @override
     */
    public init(): void {
        super.init();
        this.oBundle = new UnifiedResourceBundle(this);
        this.prepareOpenRetrofitCountFilterModel();
    }

    private prepareOpenRetrofitCountFilterModel(): void {
        const data = ModelHelper.getOpenRetrofitCountFilterData(this.oBundle);
        const oModel = new JSONModel(data);
        this.setModel(oModel, ModelName.OPEN_RETROFIT_COUNT_FILTER_MODEL);
    }
}
