import formatter from 'com/sap/calm/imp/cdm/retrofit/ui/ext/formatter/Formatter';
import TransportRequestStatus from 'com/sap/calm/imp/cdm/retrofit/ui/ext/enum/TransportRequestStatus';
import { ValueState } from 'sap/ui/core/library';
import FeatureStatus from 'com/sap/calm/imp/cdm/retrofit/ui/ext/enum/FeatureStatus';
import RetrofitCategory from 'com/sap/calm/imp/cdm/retrofit/ui/ext/enum/RetrofitCategory';
import RetrofitStatus from 'com/sap/calm/imp/cdm/retrofit/ui/ext/enum/RetrofitStatus';
import ImplementationStatus from 'com/sap/calm/imp/cdm/retrofit/ui/ext/enum/ImplementationStatus';
import RetrofitCategoryReason from 'com/sap/calm/imp/cdm/retrofit/ui/ext/enum/RetrofitCategoryReason';

QUnit.module('Formatter Unit Test', {
    before: () => {},
});

QUnit.test('formatTransportId returns empty string for UUID', function (assert) {
    assert.equal(
        formatter.formatTransportId('123e4567-e89b-12d3-a456-426614174000'),
        '',
        'Returns empty string for UUID',
    );
    assert.equal(
        formatter.formatTransportId('O11K12345'),
        'O11K12345',
        'Returns original ID for non-UUID',
    );
});

QUnit.test('formatTransportStateText returns i18n text for known status', function (assert) {
    const originalText = formatter.oBundle.getText;
    formatter.oBundle.getText = function (key: string) {
        return key;
    };

    assert.equal(
        formatter.formatTransportStateText(
            TransportRequestStatus.MODIFIABLE,
            'TR123',
            'TARGET_TENANT',
            '34039b10-c97d-5c5e-b0c3-333333333333',
        ),
        'IMP-CDM-TRANSPORT-MODIFIABLE',
        'Returns correct i18n key for MODIFIABLE',
    );
    assert.equal(
        formatter.formatTransportStateText(
            TransportRequestStatus.RELEASED,
            'TR123',
            'TARGET_TENANT',
            '34039b10-c97d-5c5e-b0c3-333333333333',
        ),
        'IMP-CDM-TRANSPORT-RELEASED',
        'Returns correct i18n key for RELEASED',
    );

    formatter.oBundle.getText = originalText;
});

QUnit.test('formatTransportStateText returns empty string for unknown status', function (assert) {
    assert.equal(
        formatter.formatTransportStateText(
            'UNKNOWN_STATUS' as TransportRequestStatus,
            'TR123',
            'TARGET_TENANT',
            '34039b10-c97d-5c5e-b0c3-333333333333',
        ),
        '',
        'Returns empty string for unknown status',
    );
});

QUnit.test(
    'formatTransportStateText returns failed message for creation failed',
    function (assert) {
        const originalText = formatter.oBundle.getText;
        formatter.oBundle.getText = function (key: string) {
            return key;
        };

        assert.equal(
            formatter.formatTransportStateText(
                null,
                TransportRequestStatus.CREATION_FAILED,
                'MW5.100',
                '34039b10-c97d-5c5e-b0c3-333333333333',
            ),
            'IMP-CDM-TRANSPORT-CREATIONFAILED',
            'Returns correct i18n key for CREATION_FAILED',
        );

        formatter.oBundle.getText = originalText;
    },
);

QUnit.test('formatTransportStateText returns schedules status for temp TR ID', function (assert) {
    const originalText = formatter.oBundle.getText;
    formatter.oBundle.getText = function (key: string) {
        return key;
    };

    assert.equal(
        formatter.formatTransportStateText(
            null,
            '80c4f687-10d7-4273-9644-f2bf1ebcf93b',
            'MW5.100',
            '34039b10-c97d-5c5e-b0c3-333333333333',
        ),
        'IMP-CDM-TRANSPORT-CREATIONPENDING',
        'Returns correct i18n key for schedules status',
    );

    formatter.oBundle.getText = originalText;
});

QUnit.test(
    'formatTransportValueState returns correct ValueState for known status',
    function (assert) {
        assert.equal(
            formatter.formatTransportValueState(TransportRequestStatus.MODIFIABLE, null),
            ValueState.Information,
            'Returns Information for MODIFIABLE',
        );
        assert.equal(
            formatter.formatTransportValueState(TransportRequestStatus.RELEASED, null),
            ValueState.Error,
            'Returns Error for RELEASED',
        );
        assert.equal(
            formatter.formatTransportValueState(TransportRequestStatus.CREATION_PENDING, null),
            ValueState.None,
            'Returns None for CREATION_PENDING',
        );
        assert.equal(
            formatter.formatTransportValueState(null, TransportRequestStatus.CREATION_FAILED),
            ValueState.Error,
            'Returns Error for CREATION_FAILED',
        );
        assert.equal(
            formatter.formatTransportValueState(null, '0165bb92-7c80-461e-acfe-831624400'),
            ValueState.None,
            'Returns None for tempTransportId',
        );
        assert.equal(
            formatter.formatTransportValueState(
                TransportRequestStatus.MODIFIABLE,
                TransportRequestStatus.CREATION_FAILED,
            ),
            ValueState.Information,
            'Returns Information as high priority of status',
        );
    },
);

QUnit.test('formatTransportValueState returns Information for unknown status', function (assert) {
    assert.equal(
        formatter.formatTransportValueState('UNKNOWN_STATUS' as TransportRequestStatus, null),
        ValueState.Information,
        'Returns Information for unknown status',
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
        'Returns correct i18n key for CREATED',
    );
    assert.equal(
        formatter.formatFeatureStatusText(FeatureStatus.IN_REALIZATION),
        'IMP-CDM-IN_IMPLEMENTATION',
        'Returns correct i18n key for IN_REALIZATION',
    );
    assert.equal(
        formatter.formatFeatureStatusText(FeatureStatus.IN_TESTING),
        'IMP-CDM-IN_TESTING',
        'Returns correct i18n key for IN_TESTING',
    );
    assert.equal(
        formatter.formatFeatureStatusText(FeatureStatus.SUCCESSFULLY_TESTED),
        'IMP-TKM-TEST-SUCCESS',
        'Returns correct i18n key for IN_TESTING',
    );
    assert.equal(
        formatter.formatFeatureStatusText(FeatureStatus.APPROVED_FOR_DEPLOYMENT),
        'IMP-CDM-READY_FOR_PRODUCTION',
        'Returns correct i18n key for APPROVED_FOR_DEPLOYMENT',
    );
    assert.equal(
        formatter.formatFeatureStatusText(FeatureStatus.CONFIRMED),
        'IMP-CDM-DEPLOYED',
        'Returns correct i18n key for CONFIRMED',
    );
    assert.equal(
        formatter.formatFeatureStatusText(FeatureStatus.NOT_PLANNED),
        'IMP-CDM-NOT_PLANNED',
        'Returns correct i18n key for NOT_PLANNED',
    );
    assert.equal(
        formatter.formatFeatureStatusText('UNKNOWN_STATUS'),
        '',
        'Returns empty string for unknown status',
    );

    formatter.oBundle.getText = originalText;
});

QUnit.test('returns correct ValueState for all known FeatureStatus', function (assert) {
    assert.equal(
        formatter.formatFeatureStatusState(FeatureStatus.CREATED),
        ValueState.Information,
        'CREATED returns Information',
    );
    assert.equal(
        formatter.formatFeatureStatusState(FeatureStatus.IN_REALIZATION),
        ValueState.Information,
        'IN_REALIZATION returns Information',
    );
    assert.equal(
        formatter.formatFeatureStatusState(FeatureStatus.IN_TESTING),
        ValueState.Information,
        'IN_TESTING returns Information',
    );
    assert.equal(
        formatter.formatFeatureStatusState(FeatureStatus.SUCCESSFULLY_TESTED),
        ValueState.Error,
        'SUCCESSFULLY_TESTED returns Error',
    );
    assert.equal(
        formatter.formatFeatureStatusState(FeatureStatus.APPROVED_FOR_DEPLOYMENT),
        ValueState.Error,
        'APPROVED_FOR_DEPLOYMENT returns Error',
    );
    assert.equal(
        formatter.formatFeatureStatusState(FeatureStatus.CONFIRMED),
        ValueState.Error,
        'CONFIRMED returns Error',
    );
    assert.equal(
        formatter.formatFeatureStatusState(FeatureStatus.NOT_PLANNED),
        ValueState.Error,
        'NOT_PLANNED returns Error',
    );
});

QUnit.test('returns ValueState.None for unknown FeatureStatus', function (assert) {
    assert.equal(
        formatter.formatFeatureStatusState('UNKNOWN_STATUS'),
        ValueState.None,
        'Unknown status returns None',
    );
});

QUnit.test('formatFeatureTitle returns formatted string when title exists', function (assert) {
    assert.equal(
        formatter.formatFeatureTitle('MyTitle', 'ID123'),
        'MyTitle (ID123)',
        'Returns formatted string with title and id',
    );
    assert.equal(
        formatter.formatFeatureTitle('', 'ID123'),
        '',
        'Returns empty string when title is missing',
    );
});

QUnit.test('formatRetrofitCategoryText returns i18n key for known category', function (assert) {
    assert.equal(
        formatter.formatRetrofitCategoryText(RetrofitCategory.MANUAL),
        'Manual',
        'Returns correct i18n key for MANUAL',
    );
    assert.equal(
        formatter.formatRetrofitCategoryText(RetrofitCategory.AUTOMATIC),
        'Automatic',
        'Returns correct i18n key for AUTOMATIC',
    );
    assert.equal(
        formatter.formatRetrofitCategoryText('UNKNOWN_CATEGORY' as RetrofitCategory),
        '',
        'Returns empty string for unknown category',
    );
});

QUnit.test('formatRetrofitCategoryState returns correct ValueState', function (assert) {
    assert.equal(
        formatter.formatRetrofitCategoryState(RetrofitCategory.MANUAL),
        ValueState.Error,
        'Returns Error for MANUAL',
    );
    assert.equal(
        formatter.formatRetrofitCategoryState(RetrofitCategory.AUTOMATIC),
        ValueState.Success,
        'Returns Success for AUTOMATIC',
    );
    assert.equal(
        formatter.formatRetrofitCategoryState('UNKNOWN_CATEGORY' as RetrofitCategory),
        ValueState.Information,
        'Returns Information for unknown category',
    );
});

QUnit.test('formatRetrofitCategoryReasonText returns i18n key for known reason', function (assert) {
    assert.equal(
        formatter.formatRetrofitCategoryReasonText(RetrofitCategoryReason.NO_LOCK_ENTRIES),
        'No lock entries found',
        'Returns correct i18n key for NO_LOCK_ENTRIES',
    );
    assert.equal(
        formatter.formatRetrofitCategoryReasonText(RetrofitCategoryReason.HAS_CSOL_CONFLICTS),
        'CSOL conflicts found',
        'Returns correct i18n key for HAS_CSOL_CONFLICTS',
    );
    assert.equal(
        formatter.formatRetrofitCategoryReasonText(
            RetrofitCategoryReason.CATEGORIZATION_RESULT_CHANGED,
        ),
        'Categorization result changed',
        'Returns correct i18n key for CATEGORIZATION_RESULT_CHANGED',
    );
    assert.equal(
        formatter.formatRetrofitCategoryReasonText('UNKNOWN_REASON' as RetrofitCategoryReason),
        '',
        'Returns empty string for unknown reason',
    );
});

QUnit.test(
    'formatRetrofitStatusText returns correct text for all known statuses',
    function (assert) {
        assert.equal(
            formatter.formatRetrofitStatusText(RetrofitStatus.WAIT_FOR_CATEGORIZATION),
            'Waiting for Categorization',
            'Returns correct text for WAIT_FOR_CATEGORIZATION',
        );
        assert.equal(
            formatter.formatRetrofitStatusText(RetrofitStatus.OPEN),
            'Open',
            'Returns correct text for OPEN',
        );
        assert.equal(
            formatter.formatRetrofitStatusText(RetrofitStatus.CATEGORIZATION_ERROR),
            'Categorization Error',
            'Returns correct text for CATEGORIZATION_ERROR',
        );
        assert.equal(
            formatter.formatRetrofitStatusText(RetrofitStatus.RETROFIT_STARTED),
            'Retrofit Started',
            'Returns correct text for RETROFIT_STATED',
        );
        assert.equal(
            formatter.formatRetrofitStatusText(RetrofitStatus.RETROFIT_ERROR),
            'Retrofit Error',
            'Returns correct text for RETROFIT_ERROR',
        );
        assert.equal(
            formatter.formatRetrofitStatusText(RetrofitStatus.RETROFITTED),
            'Retrofitted',
            'Returns correct text for RETROFITTED',
        );
        assert.equal(
            formatter.formatRetrofitStatusText(RetrofitStatus.MANUALLY_RETROFITTED),
            'Manually Retrofitted',
            'Returns correct text for MANUALLY_RETROFITTED',
        );
        assert.equal(
            formatter.formatRetrofitStatusText(RetrofitStatus.PARTIALLY_RETROFITTED),
            'Partially Retrofitted',
            'Returns correct text for PARTIALLY_RETROFITTED',
        );
        assert.equal(
            formatter.formatRetrofitStatusText('UNKNOWN_STATUS' as RetrofitStatus),
            '',
            'Returns empty string for unknown status',
        );
    },
);

QUnit.test('formatRetrofitStatusText returns empty string for unknown status', function (assert) {
    assert.equal(
        formatter.formatRetrofitStatusText('UNKNOWN_STATUS' as RetrofitStatus),
        '',
        'Returns empty string for unknown status',
    );
});

QUnit.test(
    'formatRetrofitStatusState returns correct ValueState for all known statuses',
    function (assert) {
        assert.equal(
            formatter.formatRetrofitStatusState(RetrofitStatus.OPEN),
            ValueState.None,
            'Returns None for OPEN',
        );
        assert.equal(
            formatter.formatRetrofitStatusState(RetrofitStatus.WAIT_FOR_CATEGORIZATION),
            ValueState.None,
            'Returns None for WAIT_FOR_CATEGORIZATION',
        );
        assert.equal(
            formatter.formatRetrofitStatusState(RetrofitStatus.CATEGORIZATION_ERROR),
            ValueState.Error,
            'Returns Error for CATEGORIZATION_ERROR',
        );
        assert.equal(
            formatter.formatRetrofitStatusState(RetrofitStatus.RETROFIT_STARTED),
            ValueState.Information,
            'Returns Information for RETROFIT_STARTED',
        );
        assert.equal(
            formatter.formatRetrofitStatusState(RetrofitStatus.RETROFIT_ERROR),
            ValueState.Error,
            'Returns Error for RETROFIT_ERROR',
        );
        assert.equal(
            formatter.formatRetrofitStatusState(RetrofitStatus.RETROFITTED),
            ValueState.Success,
            'Returns Success for RETROFITTED',
        );
        assert.equal(
            formatter.formatRetrofitStatusState(RetrofitStatus.MANUALLY_RETROFITTED),
            ValueState.Success,
            'Returns Success for MANUALLY_RETROFITTED',
        );
        assert.equal(
            formatter.formatRetrofitStatusState(RetrofitStatus.PARTIALLY_RETROFITTED),
            ValueState.Information,
            'Returns Information for PARTIALLY_RETROFITTED',
        );
    },
);

QUnit.test('formatRetrofitStatusState returns Information for unknown status', function (assert) {
    assert.equal(
        formatter.formatRetrofitStatusState('UNKNOWN_STATUS' as RetrofitStatus),
        ValueState.Information,
        'Returns Information for unknown status',
    );
});

QUnit.test('wrappingTexts concatenates two strings with a line break', function (assert) {
    assert.equal(
        formatter.wrappingTexts('foo', 'bar'),
        'foo\nbar',
        'Concatenates two non-empty strings with a line break',
    );
    assert.equal(formatter.wrappingTexts('', 'bar'), '\nbar', 'Handles empty first string');
    assert.equal(formatter.wrappingTexts('foo', ''), 'foo\n', 'Handles empty second string');
    assert.equal(formatter.wrappingTexts('', ''), '\n', 'Handles both strings empty');
    assert.equal(
        formatter.wrappingTexts(undefined, undefined),
        'undefined\nundefined',
        'Handles undefined values',
    );
});

QUnit.test('formatImplementationStatusText returns correct i18n text', function (assert) {
    assert.equal(
        formatter.formatImplementationStatusText(ImplementationStatus.OPEN),
        'Open',
        'Returns correct text for OPEN',
    );
    assert.equal(
        formatter.formatImplementationStatusText(ImplementationStatus.IMPLEMENTED),
        'Implemented',
        'Returns correct text for IMPLEMENTED',
    );
    assert.equal(
        formatter.formatImplementationStatusText(ImplementationStatus.NOT_IMPLEMENTED),
        'Not Implemented',
        'Returns correct text for NOT_IMPLEMENTED',
    );
    assert.equal(
        formatter.formatImplementationStatusText('UNKNOWN_STATUS' as ImplementationStatus),
        '',
        'Returns empty string for unknown status',
    );
});

QUnit.test('formatImplementationStatusState returns correct ValueState', function (assert) {
    assert.equal(
        formatter.formatImplementationStatusState(ImplementationStatus.OPEN),
        ValueState.None,
        'Returns None for OPEN',
    );
    assert.equal(
        formatter.formatImplementationStatusState(ImplementationStatus.IMPLEMENTED),
        ValueState.Success,
        'Returns Success for IMPLEMENTED',
    );
    assert.equal(
        formatter.formatImplementationStatusState(ImplementationStatus.NOT_IMPLEMENTED),
        ValueState.Success,
        'Returns Success for NOT_IMPLEMENTED',
    );
    assert.equal(
        formatter.formatImplementationStatusState('UNKNOWN_STATUS' as ImplementationStatus),
        ValueState.None,
        'Returns None for unknown status',
    );
});

QUnit.test(
    'featureNoAuthVisible returns true only when id exists and title is null/undefined',
    function (assert) {
        assert.equal(
            formatter.featureNoAuthVisible('123e4567-e89b-12d3-a456-426614174000', null),
            true,
            'True when id exists and title is null',
        );
        assert.equal(
            formatter.featureNoAuthVisible('123e4567-e89b-12d3-a456-426614174000', undefined),
            true,
            'True when id exists and title is undefined',
        );
        assert.equal(
            formatter.featureNoAuthVisible(null, null),
            false,
            'False when id is null (title null)',
        );
        assert.equal(
            formatter.featureNoAuthVisible('123e4567-e89b-12d3-a456-426614174000', ''),
            false,
            'False when id exists and title empty string',
        );
        assert.equal(
            formatter.featureNoAuthVisible('123e4567-e89b-12d3-a456-426614174000', 'Feature A'),
            false,
            'False when id exists and title exists',
        );
    },
);

QUnit.test('featureLinkVisible returns true only when id and title both exist', function (assert) {
    assert.equal(
        formatter.featureLinkVisible('123e4567-e89b-12d3-a456-426614174000', 'Title A'),
        true,
        'True when id and title both exist',
    );
    assert.equal(formatter.featureLinkVisible(null, 'Title A'), false, 'False when id is null');
    assert.equal(
        formatter.featureLinkVisible(undefined, 'Title A'),
        false,
        'False when id is undefined',
    );
    assert.equal(
        formatter.featureLinkVisible('123e4567-e89b-12d3-a456-426614174000', null),
        false,
        'False when title is null',
    );
    assert.equal(
        formatter.featureLinkVisible('123e4567-e89b-12d3-a456-426614174000', undefined),
        false,
        'False when title is undefined',
    );
    assert.equal(
        formatter.featureLinkVisible('123e4567-e89b-12d3-a456-426614174000', ''),
        true,
        'True when title is empty string (empty string counts as existing, only null/undefined treated missing)',
    );
});
