import UshellContainer from 'sap/ushell/Container';
import Navigation from 'sap/ushell/services/Navigation';
import { URLHelper } from 'sap/m/library';
import ODataContextBinding from 'sap/ui/model/odata/v4/ODataContextBinding';
import Messaging from '../util/Messaging';
import ModelName from '../constant/ModelName';
import UnifiedResourceBundle from '../model/UnifiedResourceBundle';
import ControllerExtension from 'sap/ui/core/mvc/ControllerExtension';

/**
 * @namespace com.sap.calm.imp.cdm.retrofit.ui.util
 */
export default class CommonUtil {
    static oBundle: UnifiedResourceBundle;

    public static async onInternalAppLinkPress(semanticObject, params): Promise<void> {
        const oNavigationService = await UshellContainer.getServiceAsync('Navigation');
        (oNavigationService as Navigation).navigate({
            target: {
                semanticObject: semanticObject,
                action: 'display',
            },
            params: params,
        });
    }

    public static async onTransportIdLinkPressed(
        controller: ControllerExtension,
        transportId: string
    ): Promise<void> {
        const navigationContext = controller
            .getView()
            .getModel(ModelName.FEATURE_SERVICE_UI_MODEL)
            ?.bindContext('/getCTSTransportNavigationUrl(...)') as ODataContextBinding;
        try {
            navigationContext.setParameter('transportId', transportId);
            await navigationContext.invoke();
            // open new tab with return value {url: urlToOpen}
            const url = (navigationContext?.getBoundContext()?.getObject() as { url: string })?.url;
            if (url) {
                URLHelper.redirect(url, true);
            } else {
                Messaging.showMessageBox('ErrorTitle', 'transportIdLinkErrorMessage', this.oBundle);
            }
        } catch {
            Messaging.showMessageBox('ErrorTitle', 'transportIdLinkErrorMessage', this.oBundle);
        }
    }
    public static isUUID(transportId: string): boolean {
        const uuidRegex =
            /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
        return uuidRegex.test(transportId);
    }
}
