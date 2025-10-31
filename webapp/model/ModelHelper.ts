import Constants from '../constant/Constants';
import FilterOperator from 'sap/ui/model/FilterOperator';
import UnifiedResourceBundle from './UnifiedResourceBundle';
import JSONModel from 'sap/ui/model/json/JSONModel';
import FeatureStatus from '../ext/enum/FeatureStatus';
import TransportRequestStatus from '../ext/enum/TransportRequestStatus';

/**
 *@namespace com.sap.calm.imp.cdm.retrofit.ui.model
 */
export default class ModelHelper {
    public static getOpenRetrofitCountFilterData(oBundle: UnifiedResourceBundle): JSONModel {
        const data = {
            items: [
                { key: Constants.YES_OPTION, desc: oBundle.getText('yesOption') },
                { key: Constants.NO_OPTION, desc: oBundle.getText('noOption') },
            ],
        };
        return new JSONModel(data);
    }

    public static getOpenRetrofitFilter(selectedProjectKeys: string[]): {
        operator: FilterOperator;
        value: number;
    } {
        let operator = FilterOperator.GE;
        if (selectedProjectKeys && selectedProjectKeys.length === 1) {
            operator =
                selectedProjectKeys[0] === Constants.YES_OPTION
                    ? FilterOperator.GT
                    : FilterOperator.EQ;
        }
        return { operator, value: 0 };
    }

    public static isDefaultTargetStatusNotOk(
        defaultFeatureStatus: string,
        defaultWorkbenchTrStatus: string,
        defaultCustomizingTrStatus: string,
    ): boolean {
        const isFeatureConfirmed = FeatureStatus.CONFIRMED === defaultFeatureStatus;
        const isWorkbenchReleased = TransportRequestStatus.RELEASED === defaultWorkbenchTrStatus;
        const isCustomizingReleased =
            TransportRequestStatus.RELEASED === defaultCustomizingTrStatus;

        return isFeatureConfirmed || isWorkbenchReleased || isCustomizingReleased;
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
