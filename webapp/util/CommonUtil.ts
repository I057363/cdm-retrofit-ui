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

    public static onTransportIdLinkPressed(
        controller: ControllerExtension,
        transportId: string
    ): void {
        const navigationContext = controller
            .getView()
            .getModel(ModelName.FEATURE_SERVICE_UI_MODEL)
            ?.bindContext('/getCTSTransportNavigationUrl(...)') as ODataContextBinding;

        navigationContext
            .setParameter('transportId', transportId)
            .invoke()
            .then(
                () => {
                    // open new tab with return value {url: urlToOpen}
                    const url = (
                        navigationContext?.getBoundContext()?.getObject() as { url: string }
                    )?.url;
                    if (url) {
                        URLHelper.redirect(url, true);
                    } else {
                        Messaging.showMessageBox(
                            'ErrorTitle',
                            'transportIdLinkErrorMessage',
                            this.oBundle
                        );
                    }
                },
                () => {
                    Messaging.showMessageBox(
                        'ErrorTitle',
                        'transportIdLinkErrorMessage',
                        this.oBundle
                    );
                }
            );
    }
}
