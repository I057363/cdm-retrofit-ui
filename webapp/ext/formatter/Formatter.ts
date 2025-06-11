import FeatureStatus from '../enum/FeatureStatus';
import TransportRequestStatus from '../enum/TransportRequestStatus';
import { ValueState } from 'sap/ui/core/library';
import UnifiedResourceBundle from '../../model/UnifiedResourceBundle';

const FEATURE_STATUS_ID_2_TXT_KEY: Map<string, string> = new Map([
    [FeatureStatus.CREATED, 'IMP-CDM-IN-SPECIFICATION'],
    [FeatureStatus.IN_REALIZATION, 'IMP-CDM-IN_IMPLEMENTATION'],
    [FeatureStatus.IN_TESTING, 'IMP-CDM-IN_TESTING'],
    [FeatureStatus.SUCCESSFULLY_TESTED, 'IMP-TKM-TEST-SUCCESS'],
    [FeatureStatus.APPROVED_FOR_DEPLOYMENT, 'IMP-CDM-READY_FOR_PRODUCTION'],
    [FeatureStatus.CONFIRMED, 'IMP-CDM-DEPLOYED'],
    [FeatureStatus.NOT_PLANNED, 'IMP-CDM-NOT_PLANNED'],
]);

const FEATURE_STATUS_ID_2_STATE: Map<string, ValueState> = new Map([
    [FeatureStatus.CREATED, ValueState.Information],
    [FeatureStatus.IN_REALIZATION, ValueState.Information],
    [FeatureStatus.IN_TESTING, ValueState.Information],
    [FeatureStatus.SUCCESSFULLY_TESTED, ValueState.Information],
    [FeatureStatus.APPROVED_FOR_DEPLOYMENT, ValueState.Information],
    [FeatureStatus.CONFIRMED, ValueState.Success],
    [FeatureStatus.NOT_PLANNED, ValueState.Information],
]);

const TRANSPORT_STATUS_I18N_MAPPING = new Map([
    [TransportRequestStatus.MODIFIABLE, 'IMP-CDM-TRANSPORT-MODIFIABLE'],
    [TransportRequestStatus.RELEASED, 'IMP-CDM-TRANSPORT-RELEASED'],
]);

const TRANSPORT_INVERTED_STATUS_STATE_MAPPING = new Map([
    [TransportRequestStatus.MODIFIABLE, ValueState.Information],
    [TransportRequestStatus.RELEASED, ValueState.Success],
]);

export default {
    oBundle: new UnifiedResourceBundle(),

    formatTransportStateText(status: TransportRequestStatus): string {
        const statusI18n = TRANSPORT_STATUS_I18N_MAPPING.get(status);
        if (statusI18n) {
            return this.oBundle.getText(statusI18n);
        }
        return '';
    },

    formatTransportValueState(status: TransportRequestStatus): ValueState {
        const valueState = TRANSPORT_INVERTED_STATUS_STATE_MAPPING.get(status);
        return valueState ?? ValueState.Information;
    },

    formatFeatureStatusText: function (featureStatusId: string): string {
        if (!FEATURE_STATUS_ID_2_TXT_KEY.has(featureStatusId)) {
            return '';
        }
        return this.oBundle.getText(FEATURE_STATUS_ID_2_TXT_KEY.get(featureStatusId));
    },

    formatFeatureStatusState: function (featureStatusId: string): string {
        if (!FEATURE_STATUS_ID_2_STATE.has(featureStatusId)) {
            return ValueState.None;
        }
        return FEATURE_STATUS_ID_2_STATE.get(featureStatusId);
    },

    formatFeatureTitle: function (featureTitle: string, featureDisplayId: string): string {
        if (featureTitle) {
            return this.oBundle.getText('featureTitle', [featureTitle, featureDisplayId]);
        } else {
            return '';
        }
    },

    formatDummyMainPageTitle: function (): string {
        return 'Retrofit Cockpit';
    },
};
