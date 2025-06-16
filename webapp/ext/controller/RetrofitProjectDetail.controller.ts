import ControllerExtension from 'sap/ui/core/mvc/ControllerExtension';
import CommonUtil from '../../util/CommonUtil';
import SemanticObjects from '../../constant/SemanticObjects';
import Context from 'sap/ui/model/odata/v4/Context';
import MessageType from 'sap/ui/core/message/MessageType';
import Message from 'sap/ui/core/message/Message';

/**
 * @namespace com.sap.calm.imp.cdm.retrofit.ui.ext.controller
 */

export default class RetrofitProjectDetail extends ControllerExtension {
    static overrides = {
        routing: {
            async onAfterBinding(oBindingContext: Context): Promise<void> {
                // Since the field 'targetProjectId' is not part of keys or visible field on object page, FE will not load it automatically when odata query is executed.
                // However, we need it in navigation mapping (see CDS) so explicitly request it here.
                oBindingContext.requestProperty(['targetProjectId']);
                const oExtensionAPI = this.base.getExtensionAPI();
                // const oTableAPI = oExtensionAPI.byId(
                //     'fe::table::toDefaultTransports::LineItem::RetrofitDefaultTransports'
                // );
                const oWarningMessage = new Message({
                    type: MessageType.Warning,
                    message: oExtensionAPI
                        .getModel('i18n')
                        .getResourceBundle()
                        .getText('defaultRetrofitTargetError'),
                });

                // this.message = oBookingTableAPI.addMessage(oWarningMessage);
                oExtensionAPI.showMessages([oWarningMessage]);
                // oTableAPI.showMessages(oWarningMessage);
            },
        },
    };

    public onProjectLinkPress(projectID): void {
        const params = { route: 'project-display', guid: projectID };
        CommonUtil.onInternalAppLinkPress(SemanticObjects.PROJECT, params);
    }

    public onFeatureLinkPress(featureId): void {
        const params = { featureId: featureId };
        CommonUtil.onInternalAppLinkPress(SemanticObjects.FEATURE, params);
    }

    public onTransportLinkPress(transportId): void {
        // TODO: Implement the transport link press logic
        alert(transportId);
    }
}
