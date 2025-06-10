import BaseComponent from 'sap/fe/core/AppComponent';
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
        // call the base component's init function
        sap.ui.loader.config({
            paths: {
                'com/sap/calm/x/shared/ui': sap.ui.require.toUrl(
                    'com/sap/calm/imp/cdm/retrofit/ui/resources/com/sap/calm/x/shared/ui/'
                ),
            },
        });
        super.init();
        this.oBundle = new UnifiedResourceBundle(this);
        this.prepareOpenRetrofitCountFilterModel();
    }

    private prepareOpenRetrofitCountFilterModel(): void {
        const oModel = ModelHelper.getOpenRetrofitCountFilterData(this.oBundle);
        this.setModel(oModel, ModelName.OPEN_RETROFIT_COUNT_FILTER_MODEL);
    }

    public getUnifiedResourceBundle(): UnifiedResourceBundle {
        return this.oBundle;
    }
}
