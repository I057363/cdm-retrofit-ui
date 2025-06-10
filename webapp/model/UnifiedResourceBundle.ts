import ResourceBundle from 'sap/base/i18n/ResourceBundle';
import ResourceModel from 'sap/ui/model/resource/ResourceModel';

/**
 * @namespace com.sap.calm.imp.cdm.retrofit.ui.model
 */
export default class UnifiedResourceBundle {
    private oBundle: ResourceBundle;
    private oLibBundle: ResourceBundle;

    constructor() {
        this.oBundle = new ResourceModel({
            bundleName: 'com.sap.calm.imp.cdm.retrofit.ui.i18n.i18n',
        }).getResourceBundle() as ResourceBundle;

        this.oLibBundle = new ResourceModel({
            bundleName: 'com.sap.calm.imp.cdm.retrofit.ui.i18n.shared-i18n.shared-i18n',
        }).getResourceBundle() as ResourceBundle;
    }
    /**
     * Get text: try local bundle first, then library bundle
     */
    getText(sTextKey: string, aValues: string[] = undefined): string {
        return (
            this.oBundle.getText(sTextKey, aValues, true) ||
            this.oLibBundle.getText(sTextKey, aValues)
        );
    }
}
