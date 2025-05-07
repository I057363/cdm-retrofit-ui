import formatter from 'com/sap/calm/imp/cdm/retrofit/ui/ext/formatter/Formatter';

QUnit.module('Formatter Unit Test', {
    before: () => {},
});

// Delete below dummy test after we have real test cases
QUnit.test('Dummy test', function (assert) {
    assert.equal(
        'Retrofit Cockpit',
        formatter.formatDummyMainPageTitle(),
        'Formatter function returns expected value'
    );
});
