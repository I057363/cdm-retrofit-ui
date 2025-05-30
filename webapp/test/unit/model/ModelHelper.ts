import ModelHelper from 'com/sap/calm/imp/cdm/retrofit/ui/model/ModelHelper';
import Constants from 'com/sap/calm/imp/cdm/retrofit/ui/constant/Constants';
import FilterOperator from 'sap/ui/model/FilterOperator';
import UnifiedResourceBundle from '../../../model/UnifiedResourceBundle';
import JSONModel from 'sap/ui/model/json/JSONModel';

QUnit.module('ModelHelper Unit Tests', {
    before: () => {},
    beforeEach: () => {},

    afterEach: () => {},
});

QUnit.test('getOpenRetrofitCountFilterData returns correct JSONModel structure', function (assert) {
    const mockBundle = {
        getText(key: string) {
            if (key === 'yesOption') return 'Yes';
            if (key === 'noOption') return 'No';
            return key;
        },
    } as UnifiedResourceBundle;

    const oModel = ModelHelper.getOpenRetrofitCountFilterData(mockBundle);
    assert.ok(oModel instanceof JSONModel, 'Returned object is a JSONModel');

    const data = oModel.getData();
    assert.ok(Array.isArray(data.items), 'items is array');
    assert.equal(data.items.length, 2, 'items has 2 entries');
    assert.deepEqual(data.selectedKeys, [Constants.YES_OPTION], 'selectedKeys default to YES');
    assert.equal(data.items[0].key, Constants.YES_OPTION, 'First key is YES');
    assert.equal(data.items[0].desc, 'Yes', 'First desc is Yes');
    assert.equal(data.items[1].key, Constants.NO_OPTION, 'Second key is NO');
    assert.equal(data.items[1].desc, 'No', 'Second desc is No');
});

QUnit.test('getOpenRetrofitFilter returns correct operator/value for YES', function (assert) {
    const result = ModelHelper.getOpenRetrofitFilter([Constants.YES_OPTION]);
    assert.equal(result.operator, FilterOperator.GT, 'Operator is GT for YES');
    assert.equal(result.value, 0, 'Value is 0');
});

QUnit.test('getOpenRetrofitFilter returns correct operator/value for NO', function (assert) {
    const result = ModelHelper.getOpenRetrofitFilter([Constants.NO_OPTION]);
    assert.equal(result.operator, FilterOperator.EQ, 'Operator is EQ for NO');
    assert.equal(result.value, 0, 'Value is 0');
});

QUnit.test('getOpenRetrofitFilter returns GE for multiple keys', function (assert) {
    const result = ModelHelper.getOpenRetrofitFilter([Constants.YES_OPTION, Constants.NO_OPTION]);
    assert.equal(result.operator, FilterOperator.GE, 'Operator is GE for multiple keys');
    assert.equal(result.value, 0, 'Value is 0');
});

QUnit.test('getOpenRetrofitFilter returns GE for empty keys', function (assert) {
    const result = ModelHelper.getOpenRetrofitFilter([]);
    assert.equal(result.operator, FilterOperator.GE, 'Operator is GE for empty keys');
    assert.equal(result.value, 0, 'Value is 0');
});
