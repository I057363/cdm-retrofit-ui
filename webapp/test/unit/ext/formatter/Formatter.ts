import formatter from 'com/sap/calm/imp/cdm/retrofit/ui/ext/formatter/Formatter';
import TransportRequestStatus from 'com/sap/calm/imp/cdm/retrofit/ui/ext/enum/TransportRequestStatus';
import { ValueState } from 'sap/ui/core/library';
import FeatureStatus from 'com/sap/calm/imp/cdm/retrofit/ui/ext/enum/FeatureStatus';
import RetrofitCategory from 'com/sap/calm/imp/cdm/retrofit/ui/ext/enum/RetrofitCategory';
import RetrofitStatus from 'com/sap/calm/imp/cdm/retrofit/ui/ext/enum/RetrofitStatus';

QUnit.module('Formatter Unit Test', {
    before: () => {},
});

QUnit.test('formatTransportStateText returns i18n text for known status', function (assert) {
    const originalText = formatter.oBundle.getText;
    formatter.oBundle.getText = function (key: string) {
        return key;
    };

    assert.equal(
        formatter.formatTransportStateText(TransportRequestStatus.MODIFIABLE),
        'IMP-CDM-TRANSPORT-MODIFIABLE',
        'Returns correct i18n key for MODIFIABLE'
    );
    assert.equal(
        formatter.formatTransportStateText(TransportRequestStatus.RELEASED),
        'IMP-CDM-TRANSPORT-RELEASED',
        'Returns correct i18n key for RELEASED'
    );

    formatter.oBundle.getText = originalText;
});

QUnit.test('formatTransportStateText returns empty string for unknown status', function (assert) {
    assert.equal(
        formatter.formatTransportStateText('UNKNOWN_STATUS' as TransportRequestStatus),
        '',
        'Returns empty string for unknown status'
    );
});

QUnit.test(
    'formatTransportValueState returns correct ValueState for known status',
    function (assert) {
        assert.equal(
            formatter.formatTransportValueState(TransportRequestStatus.MODIFIABLE),
            ValueState.Information,
            'Returns Information for MODIFIABLE'
        );
        assert.equal(
            formatter.formatTransportValueState(TransportRequestStatus.RELEASED),
            ValueState.Success,
            'Returns Success for RELEASED'
        );
    }
);

QUnit.test('formatTransportValueState returns Information for unknown status', function (assert) {
    assert.equal(
        formatter.formatTransportValueState('UNKNOWN_STATUS' as TransportRequestStatus),
        ValueState.Information,
        'Returns Information for unknown status'
    );
});

QUnit.test('formatFeatureStatusText returns i18n key for known status', function (assert) {
    const originalText = formatter.oBundle.getText;
    formatter.oBundle.getText = function (key: string) {
        return key;
    };

    assert.equal(
        formatter.formatFeatureStatusText(FeatureStatus.CREATED),
        'IMP-CDM-IN-SPECIFICATION',
        'Returns correct i18n key for CREATED'
    );
    assert.equal(
        formatter.formatFeatureStatusText(FeatureStatus.IN_REALIZATION),
        'IMP-CDM-IN_IMPLEMENTATION',
        'Returns correct i18n key for IN_REALIZATION'
    );
    assert.equal(
        formatter.formatFeatureStatusText(FeatureStatus.IN_TESTING),
        'IMP-CDM-IN_TESTING',
        'Returns correct i18n key for IN_TESTING'
    );
    assert.equal(
        formatter.formatFeatureStatusText(FeatureStatus.SUCCESSFULLY_TESTED),
        'IMP-TKM-TEST-SUCCESS',
        'Returns correct i18n key for IN_TESTING'
    );
    assert.equal(
        formatter.formatFeatureStatusText(FeatureStatus.APPROVED_FOR_DEPLOYMENT),
        'IMP-CDM-READY_FOR_PRODUCTION',
        'Returns correct i18n key for APPROVED_FOR_DEPLOYMENT'
    );
    assert.equal(
        formatter.formatFeatureStatusText(FeatureStatus.CONFIRMED),
        'IMP-CDM-DEPLOYED',
        'Returns correct i18n key for CONFIRMED'
    );
    assert.equal(
        formatter.formatFeatureStatusText(FeatureStatus.NOT_PLANNED),
        'IMP-CDM-NOT_PLANNED',
        'Returns correct i18n key for NOT_PLANNED'
    );
    assert.equal(
        formatter.formatFeatureStatusText('UNKNOWN_STATUS'),
        '',
        'Returns empty string for unknown status'
    );

    formatter.oBundle.getText = originalText;
});

QUnit.test('returns correct ValueState for all known FeatureStatus', function (assert) {
    assert.equal(
        formatter.formatFeatureStatusState(FeatureStatus.CREATED),
        ValueState.Information,
        'CREATED returns Information'
    );
    assert.equal(
        formatter.formatFeatureStatusState(FeatureStatus.IN_REALIZATION),
        ValueState.Information,
        'IN_REALIZATION returns Information'
    );
    assert.equal(
        formatter.formatFeatureStatusState(FeatureStatus.IN_TESTING),
        ValueState.Information,
        'IN_TESTING returns Information'
    );
    assert.equal(
        formatter.formatFeatureStatusState(FeatureStatus.SUCCESSFULLY_TESTED),
        ValueState.Information,
        'SUCCESSFULLY_TESTED returns Information'
    );
    assert.equal(
        formatter.formatFeatureStatusState(FeatureStatus.APPROVED_FOR_DEPLOYMENT),
        ValueState.Information,
        'APPROVED_FOR_DEPLOYMENT returns Information'
    );
    assert.equal(
        formatter.formatFeatureStatusState(FeatureStatus.CONFIRMED),
        ValueState.Success,
        'CONFIRMED returns Success'
    );
    assert.equal(
        formatter.formatFeatureStatusState(FeatureStatus.NOT_PLANNED),
        ValueState.Information,
        'NOT_PLANNED returns Information'
    );
});

QUnit.test('returns ValueState.None for unknown FeatureStatus', function (assert) {
    assert.equal(
        formatter.formatFeatureStatusState('UNKNOWN_STATUS'),
        ValueState.None,
        'Unknown status returns None'
    );
});

QUnit.test('formatFeatureTitle returns formatted string when title exists', function (assert) {
    assert.equal(
        formatter.formatFeatureTitle('MyTitle', 'ID123'),
        'MyTitle (ID123)',
        'Returns formatted string with title and id'
    );
    assert.equal(
        formatter.formatFeatureTitle('', 'ID123'),
        '',
        'Returns empty string when title is missing'
    );
});

QUnit.test('formatRetrofitCategoryText returns i18n key for known category', function (assert) {
    assert.equal(
        formatter.formatRetrofitCategoryText(RetrofitCategory.MANUAL),
        'Manual',
        'Returns correct i18n key for MANUAL'
    );
    assert.equal(
        formatter.formatRetrofitCategoryText('UNKNOWN_CATEGORY' as RetrofitCategory),
        '',
        'Returns empty string for unknown category'
    );
});

QUnit.test('formatRetrofitCategoryState returns correct ValueState', function (assert) {
    assert.equal(
        formatter.formatRetrofitCategoryState(RetrofitCategory.MANUAL),
        ValueState.Error,
        'Returns Error for MANUAL'
    );
    assert.equal(
        formatter.formatRetrofitCategoryState('UNKNOWN_CATEGORY' as RetrofitCategory),
        ValueState.Information,
        'Returns Information for unknown category'
    );
});

QUnit.test('formatRetrofitStatusText returns i18n key for known status', function (assert) {
    assert.equal(
        formatter.formatRetrofitStatusText(RetrofitStatus.OPEN),
        'Open',
        'Returns correct i18n key for OPEN'
    );
    assert.equal(
        formatter.formatRetrofitStatusText('UNKNOWN_STATUS' as RetrofitStatus),
        '',
        'Returns empty string for unknown status'
    );
});

QUnit.test('formatRetrofitStatusState returns correct ValueState', function (assert) {
    assert.equal(
        formatter.formatRetrofitStatusState(RetrofitStatus.OPEN),
        ValueState.None,
        'Returns None for OPEN'
    );
    assert.equal(
        formatter.formatRetrofitStatusState('UNKNOWN_STATUS' as RetrofitStatus),
        ValueState.Information,
        'Returns Information for unknown status'
    );
});
