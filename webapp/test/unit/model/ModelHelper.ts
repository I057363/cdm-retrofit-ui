import ModelHelper from 'com/sap/calm/imp/cdm/retrofit/ui/model/ModelHelper';
import Constants from 'com/sap/calm/imp/cdm/retrofit/ui/constant/Constants';
import FilterOperator from 'sap/ui/model/FilterOperator';
import UnifiedResourceBundle from '../../../model/UnifiedResourceBundle';
import JSONModel from 'sap/ui/model/json/JSONModel';
import FeatureStatus from '../../../ext/enum/FeatureStatus';
import TransportRequestStatus from '../../../ext/enum/TransportRequestStatus';

QUnit.module('ModelHelper Unit Tests');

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

QUnit.test('return false if defaultFeatureStatus is CONFIRMED', function (assert) {
    const result = ModelHelper.isDefaultTargetStatusNotOk(
        FeatureStatus.CONFIRMED,
        'NOT_RELEASED',
        'NOT_RELEASED',
    );
    assert.strictEqual(result, true, 'Return false when feature is CONFIRMED');
});

QUnit.test('return false if defaultWorkbenchTrStatus is RELEASED', function (assert) {
    const result = ModelHelper.isDefaultTargetStatusNotOk(
        'NOT_CONFIRMED',
        TransportRequestStatus.RELEASED,
        'NOT_RELEASED',
    );
    assert.strictEqual(result, true, 'Return false when workbench transport is RELEASED');
});

QUnit.test('return false if defaultCustomizingTrStatus is RELEASED', function (assert) {
    const result = ModelHelper.isDefaultTargetStatusNotOk(
        'NOT_CONFIRMED',
        'NOT_RELEASED',
        TransportRequestStatus.RELEASED,
    );
    assert.strictEqual(result, true, 'Return false when customizing transport is RELEASED');
});

QUnit.test('return false if all three are matched', function (assert) {
    const result = ModelHelper.isDefaultTargetStatusNotOk(
        FeatureStatus.CONFIRMED,
        TransportRequestStatus.RELEASED,
        TransportRequestStatus.RELEASED,
    );
    assert.strictEqual(result, true, 'Returns false when all three are matched');
});

QUnit.test('return false if two are matched', function (assert) {
    const result = ModelHelper.isDefaultTargetStatusNotOk(
        FeatureStatus.CONFIRMED,
        TransportRequestStatus.RELEASED,
        'NOT_RELEASED',
    );
    assert.strictEqual(result, true, 'Return false when two are matched');
});

QUnit.test('return true if none are matched', function (assert) {
    const validFeatureStatuses = [
        FeatureStatus.CREATED,
        FeatureStatus.IN_REALIZATION,
        FeatureStatus.IN_TESTING,
    ];
    for (const status of validFeatureStatuses) {
        const result = ModelHelper.isDefaultTargetStatusNotOk(
            status,
            'NOT_RELEASED',
            'NOT_RELEASED',
        );
        assert.strictEqual(result, false, `Return true when feature is ${status}`);
    }
});

QUnit.test('return true if all are null', function (assert) {
    const result = ModelHelper.isDefaultTargetStatusNotOk(null, null, null);
    assert.strictEqual(result, false, 'Return true when all are null');
});

QUnit.test('return true if all are undefined', function (assert) {
    const result = ModelHelper.isDefaultTargetStatusNotOk(undefined, undefined, undefined);
    assert.strictEqual(result, false, 'Return true when all are undefined');
});

QUnit.test('return true if default feature title is undefined', function (assert) {
    const result = ModelHelper.isDefaultTargetNotMaintained(
        undefined,
        'TR001',
        'TR002',
        undefined,
        undefined,
    );
    assert.strictEqual(result, true, 'Return true when default feature title is undefined');
});

QUnit.test('return true if default workbench TR is undefined', function (assert) {
    const result = ModelHelper.isDefaultTargetNotMaintained(
        'FT001',
        undefined,
        'TR002',
        undefined,
        undefined,
    );
    assert.strictEqual(result, true, 'Return true when default workbench TR is undefined');
});

QUnit.test('return true if default customizing TR is undefined', function (assert) {
    const result = ModelHelper.isDefaultTargetNotMaintained(
        'FT001',
        'TR001',
        undefined,
        undefined,
        undefined,
    );
    assert.strictEqual(result, true, 'Return true when default customizing TR is undefined');
});

QUnit.test(
    'return false if default feature, default workbench TR, and default customizing TR are defined',
    function (assert) {
        const result = ModelHelper.isDefaultTargetNotMaintained(
            'FT001',
            'TR001',
            'TR002',
            undefined,
            undefined,
        );
        assert.strictEqual(result, false, 'Return false when all default values are defined');
    },
);

QUnit.test(
    'return false if default feature, default workbench temp TR, and default customizing temp TR are defined',
    function (assert) {
        const result = ModelHelper.isDefaultTargetNotMaintained(
            'FT001',
            undefined,
            undefined,
            'TR001',
            'TR002',
        );
        assert.strictEqual(result, false, 'Return false when all default values are defined');
    },
);

QUnit.test(
    'return true if default feature, default workbench TR, and default workbench temp TR are not defined',
    function (assert) {
        const result = ModelHelper.isDefaultTargetNotMaintained(
            'FT001',
            undefined,
            'TR001',
            undefined,
            'TR002',
        );
        assert.strictEqual(
            result,
            true,
            'Return true when default workbench TR values are not defined',
        );
    },
);

QUnit.test(
    'return true if default feature,  default customizing TR, and default customizing temp TR are not defined',
    function (assert) {
        const result = ModelHelper.isDefaultTargetNotMaintained(
            'FT001',
            'TR001',
            undefined,
            'TR002',
            undefined,
        );
        assert.strictEqual(
            result,
            true,
            'Return true when default customizing TR values are not defined',
        );
    },
);
