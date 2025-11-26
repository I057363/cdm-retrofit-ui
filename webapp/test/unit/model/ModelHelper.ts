import ModelHelper from 'com/sap/calm/imp/cdm/retrofit/ui/model/ModelHelper';
import FeatureStatus from '../../../ext/enum/FeatureStatus';
import TransportRequestStatus from '../../../ext/enum/TransportRequestStatus';

QUnit.module('ModelHelper Unit Tests');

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
