sap.ui.define(
    [
        'sap/ui/test/Opa5',
        'sap/ui/test/gherkin/opa5TestHarness',
        'com/sap/calm/imp/cdm/retrofit/ui/test/integration/steps/Steps',
    ],
    function (Opa5, opa5TestHarness, Steps) {
        'use strict';

        Opa5.extendConfig({
            timeout: 60,
        });

        const aFeatures = ['integration.features.RetrofitOverview'];
        aFeatures.forEach(f => {
            opa5TestHarness.test({
                featurePath: 'com/sap/calm/imp/cdm/retrofit/ui/test/' + f,
                steps: Steps,
                generateMissingSteps: true,
            });
        });
    }
);
