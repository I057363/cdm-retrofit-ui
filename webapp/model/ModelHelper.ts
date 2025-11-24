import FeatureStatus from '../ext/enum/FeatureStatus';
import TransportRequestStatus from '../ext/enum/TransportRequestStatus';

/**
 *@namespace com.sap.calm.imp.cdm.retrofit.ui.model
 */
export default class ModelHelper {
    public static isDefaultTargetStatusNotOk(
        defaultFeatureStatus: string,
        defaultWorkbenchTrStatus: string,
        defaultCustomizingTrStatus: string,
    ): boolean {
        //if defaultFeatureStatus  defaultWorkbenchTrStatus and defaultCustomizingTrStatus are all null, return false
        if (!defaultFeatureStatus && !defaultWorkbenchTrStatus && !defaultCustomizingTrStatus) {
            return false;
        }
        const isFeatureStatusNotOk =
            defaultFeatureStatus !== FeatureStatus.CREATED &&
            defaultFeatureStatus !== FeatureStatus.IN_REALIZATION &&
            defaultFeatureStatus !== FeatureStatus.IN_TESTING;
        const isWorkbenchReleased = TransportRequestStatus.RELEASED === defaultWorkbenchTrStatus;
        const isCustomizingReleased =
            TransportRequestStatus.RELEASED === defaultCustomizingTrStatus;

        return isFeatureStatusNotOk || isWorkbenchReleased || isCustomizingReleased;
    }

    public static isDefaultTargetNotMaintained(
        defaultTargetFeatureTitle: string,
        defaultTargetWorkbenchTr: string,
        defaultTargetCustomizingTr: string,
        defaultTargetWorkbenchTempTr: string,
        defaultTargetCustomizingTempTr: string,
    ): boolean {
        return (
            !defaultTargetFeatureTitle ||
            (!defaultTargetWorkbenchTr && !defaultTargetWorkbenchTempTr) ||
            (!defaultTargetCustomizingTr && !defaultTargetCustomizingTempTr)
        );
    }
}
