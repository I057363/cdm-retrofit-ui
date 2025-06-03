import ResourceBundle from 'sap/base/i18n/ResourceBundle';
import Component from 'sap/ui/core/Component';
import ResourceModel from 'sap/ui/model/resource/ResourceModel';

/**
 * @namespace com.sap.calm.imp.cdm.retrofit.ui.model
 */
export default class UnifiedResourceBundle {
    private oBundle: ResourceBundle;

    constructor(oComponent: Component) {
        this.oBundle = (
            oComponent.getModel('i18n') as ResourceModel
        ).getResourceBundle() as ResourceBundle;
    }

    /**
     * Get text: try local bundle first, then library bundle
     */
    getText(sTextKey: string, aValues: string[] = undefined): string {
        return this.oBundle.getText(sTextKey, aValues, true);
    }
}
