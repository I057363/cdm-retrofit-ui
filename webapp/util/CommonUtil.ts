import UshellContainer from 'sap/ushell/Container';
import Navigation from 'sap/ushell/services/Navigation';

/**
 * @namespace com.sap.calm.imp.cdm.retrofit.ui.util
 */
export default class CommonUtil {
    public static async onInternalAppLinkPress(semanticObject, params): Promise<void> {
        const oNavigationService = (await UshellContainer.getServiceAsync(
            'Navigation'
        )) as Navigation;
        oNavigationService.navigate({
            target: {
                semanticObject: semanticObject,
                action: 'display',
            },
            params: params,
        });
    }
}
