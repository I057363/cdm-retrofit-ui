import Filter from 'sap/ui/model/Filter';
import ModelHelper from '../../model/ModelHelper';
import Constants from '../../constant/Constants';

export default {
    formatFilter: function (values: string[]): Filter {
        const { operator, value } = ModelHelper.getOpenRetrofitFilter(
            values
                ? values.filter(v => v === Constants.YES_OPTION || v === Constants.NO_OPTION)
                : []
        );
        return new Filter(Constants.OPEN_RETROFIT_COUNT_FILTER, operator, value);
    },
};
