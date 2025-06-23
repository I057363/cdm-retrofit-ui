import MessageBox from 'sap/m/MessageBox';
import UnifiedResourceBundle from '../model/UnifiedResourceBundle';

/**
 * @namespace com.sap.calm.imp.cdm.transport.cockpit.ui.util
 */
export default class Messaging {
    static showMessageBox(
        title: string,
        errorMsg: string,
        resourceBundle: UnifiedResourceBundle,
    ): void {
        MessageBox.error(resourceBundle.getText(errorMsg), {
            title: resourceBundle.getText(title),
            actions: [MessageBox.Action.OK],
            initialFocus: MessageBox.Action.OK,
        });
    }
}
