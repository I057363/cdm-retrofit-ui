/* eslint-disable */
// @ts-nocheck

sap.ui.define(() => {
    'use strict';

    return {
        name: 'QUnit test suite for com.sap.calm.imp.cdm.retrofit.ui',
        defaults: {
            page: 'ui5://test-resources/com/sap/calm/imp/cdm/retrofit/ui/Test.qunit.html?testsuite={suite}&test={name}',
            qunit: {
                version: 2,
            },
            sinon: {
                version: 4,
            },
            ui5: {
                theme: 'sap_horizon',
            },
            loader: {
                paths: {
                    'com/sap/calm/imp/cdm/retrofit/ui': '../',
                },
            },
        },
        tests: {
            'unit/unitTest': {
                title: 'Unit Tests',
            },
            'integration/opaTest': {
                title: 'OPA Integration Tests',
            },
        },
    };
});
