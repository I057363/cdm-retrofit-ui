import Constants from '../constant/Constants';
import FilterOperator from 'sap/ui/model/FilterOperator';
import UnifiedResourceBundle from './UnifiedResourceBundle';

/**
 *@namespace com.sap.calm.imp.cdm.retrofit.ui.model
 */
export default class ModelHelper {
    public static getOpenRetrofitCountFilterData(oBundle: UnifiedResourceBundle): object {
        return {
            items: [
                { key: Constants.YES_OPTION, desc: oBundle.getText('yesOption') },
                { key: Constants.NO_OPTION, desc: oBundle.getText('noOption') },
            ],
            selectedKeys: [Constants.YES_OPTION],
        };
    }

    public static getOpenRetrofitFilter(selectedProjectKeys: string[]): {
        operator: string;
        value: number;
    } {
        let operator = FilterOperator.GE;
        if (selectedProjectKeys.length === 1) {
            operator =
                selectedProjectKeys[0] === Constants.YES_OPTION
                    ? FilterOperator.GT
                    : FilterOperator.EQ;
        }
        return { operator, value: 0 };
    }
}
