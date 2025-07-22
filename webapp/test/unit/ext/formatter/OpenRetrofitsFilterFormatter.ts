import OpenRetrofitsFilterFormatter from 'com/sap/calm/imp/cdm/retrofit/ui/ext/formatter/OpenRetrofitsFilterFormatter';
import Filter from 'sap/ui/model/Filter';
import Constants from 'com/sap/calm/imp/cdm/retrofit/ui/constant/Constants';
import FilterOperator from 'sap/ui/model/FilterOperator';

QUnit.module('OpenRetrofitsFilterFormatter Unit Test');

QUnit.test('formatFilter returns correct Filter for YES_OPTION', function (assert) {
    // Given
    // When
    const actFilter = OpenRetrofitsFilterFormatter.formatFilter([Constants.YES_OPTION]);
    // Then
    assert.deepEqual(
        actFilter,
        new Filter(Constants.OPEN_RETROFIT_COUNT_FILTER, FilterOperator.GT, 0),
        'Correct value for YES'
    );
});

QUnit.test('formatFilter returns correct Filter for NO_OPTION', function (assert) {
    // Given
    // When
    const actFilter = OpenRetrofitsFilterFormatter.formatFilter([Constants.NO_OPTION]);
    // Then
    assert.deepEqual(
        actFilter,
        new Filter(Constants.OPEN_RETROFIT_COUNT_FILTER, FilterOperator.EQ, 0),
        'Correct value for NO'
    );
});

QUnit.test('formatFilter returns correct Filter for YES_OPTION and NO_OPTION', function (assert) {
    // Given
    // When
    const actFilter1 = OpenRetrofitsFilterFormatter.formatFilter([
        Constants.YES_OPTION,
        Constants.NO_OPTION,
    ]);
    const actFilter2 = OpenRetrofitsFilterFormatter.formatFilter([]);
    // Then
    assert.deepEqual(
        actFilter1,
        new Filter(Constants.OPEN_RETROFIT_COUNT_FILTER, FilterOperator.GE, 0),
        'Correct value for YES and NO'
    );
    assert.deepEqual(
        actFilter2,
        new Filter(Constants.OPEN_RETROFIT_COUNT_FILTER, FilterOperator.GE, 0),
        'Correct value for YES and NO (empty case)'
    );
});

QUnit.test('formatFilter filters out invalid values', function (assert) {
    // Given
    // When
    const actFilter = OpenRetrofitsFilterFormatter.formatFilter([
        'invalid',
        Constants.YES_OPTION,
        '0',
        Constants.NO_OPTION,
    ]);
    assert.deepEqual(
        actFilter,
        new Filter(Constants.OPEN_RETROFIT_COUNT_FILTER, FilterOperator.GE, 0),
        'Invalid values are filtered out'
    );
});
