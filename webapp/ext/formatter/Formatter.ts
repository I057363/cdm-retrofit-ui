import FeatureStatus from '../enum/FeatureStatus';
import TransportRequestStatus from '../enum/TransportRequestStatus';
import { ValueState } from 'sap/ui/core/library';
import UnifiedResourceBundle from '../../model/UnifiedResourceBundle';
import RetrofitCategory from '../enum/RetrofitCategory';
import RetrofitCategoryReason from '../enum/RetrofitCategoryReason';
import RetrofitStatus from '../enum/RetrofitStatus';
import ImplementationStatus from '../enum/ImplementationStatus';
import CommonUtil from '../../util/CommonUtil';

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
    [FeatureStatus.SUCCESSFULLY_TESTED, ValueState.Error],
    [FeatureStatus.APPROVED_FOR_DEPLOYMENT, ValueState.Error],
    [FeatureStatus.CONFIRMED, ValueState.Error],
    [FeatureStatus.NOT_PLANNED, ValueState.Error],
]);

const TRANSPORT_STATUS_I18N_MAPPING = new Map([
    [TransportRequestStatus.MODIFIABLE, 'IMP-CDM-TRANSPORT-MODIFIABLE'],
    [TransportRequestStatus.RELEASED, 'IMP-CDM-TRANSPORT-RELEASED'],
    [TransportRequestStatus.CREATION_PENDING, 'IMP-CDM-TRANSPORT-CREATIONPENDING'],
    [TransportRequestStatus.CREATION_FAILED, 'IMP-CDM-TRANSPORT-CREATIONFAILED'],
]);

const TRANSPORT_INVERTED_STATUS_STATE_MAPPING = new Map([
    [TransportRequestStatus.MODIFIABLE, ValueState.Information],
    [TransportRequestStatus.RELEASED, ValueState.Error],
    [TransportRequestStatus.CREATION_FAILED, ValueState.Error],
    [TransportRequestStatus.CREATION_PENDING, ValueState.None],
]);

const RETROFIT_CATEGORY_TEXT_MAPPING = new Map([
    [RetrofitCategory.MANUAL, 'retrofit.category.manual'],
    [RetrofitCategory.AUTOMATIC, 'retrofit.category.automatic'],
]);

const RETROFIT_CATEGORY_STATE_MAPPING = new Map([
    [RetrofitCategory.MANUAL, ValueState.Error],
    [RetrofitCategory.AUTOMATIC, ValueState.Success],
]);

const RETROFIT_CATEGORY_REASON_TEXT_MAPPING = new Map([
    [RetrofitCategoryReason.NO_LOCK_ENTRIES, 'retrofit.categoryReason.000'],
    [RetrofitCategoryReason.HAS_CSOL_CONFLICTS, 'retrofit.categoryReason.001'],
    [RetrofitCategoryReason.SAP_NOTE_INSIDE, 'retrofit.categoryReason.002'],
    [RetrofitCategoryReason.PFCG_ROLE_OBJECTS, 'retrofit.categoryReason.003'],
    [RetrofitCategoryReason.BW_OBJECTS, 'retrofit.categoryReason.004'],
    [RetrofitCategoryReason.RECATEGORIZATION_FAILED, 'retrofit.categoryReason.005'],
    [RetrofitCategoryReason.CATEGORIZATION_RESULT_CHANGED, 'retrofit.categoryReason.006'],
    [RetrofitCategoryReason.IMPORT_TOC_FAILED, 'retrofit.categoryReason.007'],
    [
        RetrofitCategoryReason.ADJUST_ORIGINAL_SYSTEM_FOR_OBJECT_FAILED,
        'retrofit.categoryReason.008',
    ],
    [RetrofitCategoryReason.COPY_OBJECT_TO_TARGET_TR_FAILED, 'retrofit.categoryReason.009'],
]);

const RETROFIT_STATUS_MAPPING = new Map([
    [RetrofitStatus.WAIT_FOR_CATEGORIZATION, 'retrofit.status.waitForCategorization'],
    [RetrofitStatus.OPEN, 'retrofit.status.open'],
    [RetrofitStatus.CATEGORIZATION_ERROR, 'retrofit.status.categorizationError'],
    [RetrofitStatus.RETROFIT_STARTED, 'retrofit.status.retrofitStarted'],
    [RetrofitStatus.RETROFIT_ERROR, 'retrofit.status.retrofitError'],
    [RetrofitStatus.RETROFITTED, 'retrofit.status.retrofitted'],
    [RetrofitStatus.MANUALLY_RETROFITTED, 'retrofit.status.manuallyRetrofitted'],
    [RetrofitStatus.PARTIALLY_RETROFITTED, 'retrofit.status.partiallyRetrofitted'],
]);

const RETROFIT_STATUS_STATE_MAPPING = new Map([
    [RetrofitStatus.OPEN, ValueState.None],
    [RetrofitStatus.WAIT_FOR_CATEGORIZATION, ValueState.None],
    [RetrofitStatus.CATEGORIZATION_ERROR, ValueState.Error],
    [RetrofitStatus.RETROFIT_STARTED, ValueState.Information],
    [RetrofitStatus.RETROFIT_ERROR, ValueState.Error],
    [RetrofitStatus.RETROFITTED, ValueState.Success],
    [RetrofitStatus.MANUALLY_RETROFITTED, ValueState.Success],
    [RetrofitStatus.PARTIALLY_RETROFITTED, ValueState.Information],
]);

const IMPLEMENTATION_STATUS_MAPPING = new Map([
    [ImplementationStatus.OPEN, 'retrofitObject.ImplementationStatus.Open'],
    [ImplementationStatus.IMPLEMENTED, 'retrofitObject.ImplementationStatus.Implemented'],
    [ImplementationStatus.NOT_IMPLEMENTED, 'retrofitObject.ImplementationStatus.NotImplemented'],
]);

const IMPLEMENTATION_STATUS_STATE_MAPPING = new Map([
    [ImplementationStatus.OPEN, ValueState.None],
    [ImplementationStatus.IMPLEMENTED, ValueState.Success],
    [ImplementationStatus.NOT_IMPLEMENTED, ValueState.Success],
]);

export default {
    oBundle: new UnifiedResourceBundle(),

    formatTransportId(transportId: string): string {
        //if transportId is uuid, return empty
        if (CommonUtil.isUUID(transportId)) {
            return '';
        }
        return transportId;
    },

    formatTransportStateText(
        status: TransportRequestStatus,
        tempTransportId: string,
        targetTenant: string,
        defTargetFeatureId: string,
    ): string {
        if (status) {
            const statusI18n = TRANSPORT_STATUS_I18N_MAPPING.get(status);
            return statusI18n ? this.oBundle.getText(statusI18n) : '';
        }

        if (tempTransportId === TransportRequestStatus.CREATION_FAILED) {
            return this.oBundle.getText(
                TRANSPORT_STATUS_I18N_MAPPING.get(TransportRequestStatus.CREATION_FAILED),
                targetTenant || '',
            );
        }
        if (CommonUtil.isUUID(tempTransportId) && !!defTargetFeatureId) {
            return this.oBundle.getText(
                TRANSPORT_STATUS_I18N_MAPPING.get(TransportRequestStatus.CREATION_PENDING),
            );
        }
        return '';
    },

    formatTransportValueState(status: TransportRequestStatus, tempTransportId: string): ValueState {
        if (status) {
            const valueState = TRANSPORT_INVERTED_STATUS_STATE_MAPPING.get(status);
            return valueState ?? ValueState.Information;
        }

        if (tempTransportId === TransportRequestStatus.CREATION_FAILED) {
            return ValueState.Error;
        }
        if (tempTransportId) {
            return ValueState.None;
        }
        return ValueState.Information;
    },

    formatFeatureStatusText: function (featureStatusId: string): string {
        if (!FEATURE_STATUS_ID_2_TXT_KEY.has(featureStatusId)) {
            return '';
        }
        return this.oBundle.getText(FEATURE_STATUS_ID_2_TXT_KEY.get(featureStatusId));
    },

    formatFeatureStatusState: function (featureStatusId: string): string {
        return FEATURE_STATUS_ID_2_STATE.get(featureStatusId) || ValueState.None;
    },

    formatFeatureTitle: function (featureTitle: string, featureDisplayId: string): string {
        if (featureTitle) {
            return this.oBundle.getText('featureTitle', [featureTitle, featureDisplayId]);
        } else {
            return '';
        }
    },

    formatRetrofitCategoryText(category: string): string {
        const categoryText = RETROFIT_CATEGORY_TEXT_MAPPING.get(category as RetrofitCategory);
        if (categoryText) {
            return this.oBundle.getText(categoryText);
        }
        return '';
    },

    formatRetrofitCategoryState(category: string): ValueState {
        const valueState = RETROFIT_CATEGORY_STATE_MAPPING.get(category as RetrofitCategory);
        return valueState ?? ValueState.Information;
    },

    formatRetrofitCategoryReasonText(reason: string): string {
        const reasonText = RETROFIT_CATEGORY_REASON_TEXT_MAPPING.get(
            reason as RetrofitCategoryReason,
        );
        if (reasonText) {
            return this.oBundle.getText(reasonText);
        }
        return '';
    },

    formatRetrofitStatusText(status: RetrofitStatus): string {
        const statusI18n = RETROFIT_STATUS_MAPPING.get(status);
        if (statusI18n) {
            return this.oBundle.getText(statusI18n);
        }
        return '';
    },

    formatRetrofitStatusState(status: RetrofitStatus): ValueState {
        const valueState = RETROFIT_STATUS_STATE_MAPPING.get(status);
        return valueState ?? ValueState.Information;
    },

    wrappingTexts(text1: string, text2: string): string {
        return `${text1}\n${text2}`;
    },

    formatImplementationStatusText(status: ImplementationStatus): string {
        const statusI18n = IMPLEMENTATION_STATUS_MAPPING.get(status);
        if (statusI18n) {
            return this.oBundle.getText(statusI18n);
        }
        return '';
    },

    formatImplementationStatusState(status: ImplementationStatus): ValueState {
        const valueState = IMPLEMENTATION_STATUS_STATE_MAPPING.get(status);
        return valueState ?? ValueState.None;
    },

    // Visibility helpers for target feature title column
    featureNoAuthVisible(
        targetTransportFeatureId: string,
        targetTransportFeatureTitle: string,
    ): boolean {
        // Show 'not authorized' text when id exists and title is null/undefined
        return (
            targetTransportFeatureId !== null &&
            targetTransportFeatureId !== undefined &&
            (targetTransportFeatureTitle === null || targetTransportFeatureTitle === undefined)
        );
    },

    featureLinkVisible(
        targetTransportFeatureId: string,
        targetTransportFeatureTitle: string,
    ): boolean {
        // Show link when id exists and title exists
        return (
            targetTransportFeatureId !== null &&
            targetTransportFeatureId !== undefined &&
            targetTransportFeatureTitle !== null &&
            targetTransportFeatureTitle !== undefined
        );
    },
};
