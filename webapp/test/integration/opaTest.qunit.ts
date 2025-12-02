sap.ui.define(
    [
        'sap/ui/test/Opa5',
        'sap/ui/test/gherkin/opa5TestHarness',
        'com/sap/calm/imp/cdm/retrofit/ui/test/integration/steps/Steps',
        'com/sap/calm/imp/cdm/retrofit/ui/test/integration/pages/Common',
        'com/sap/calm/imp/cdm/retrofit/ui/test/integration/pages/ProjectListPage',
        'com/sap/calm/imp/cdm/retrofit/ui/test/integration/pages/ProjectDetailPage',
        'com/sap/calm/imp/cdm/retrofit/ui/test/integration/pages/ProjectRetrofitObjectPage',
    ],
    function (
        Opa5,
        opa5TestHarness,
        Steps,
        Common,
        ProjectListPage,
        ProjectDetailPage,
        ProjectRetrofitObjectPage,
    ) {
        'use strict';

        Opa5.extendConfig({
            timeout: 60,
            arrangements: new Common(),
            autoWait: true,
        });

        Opa5.createPageObjects({
            onProjectListPage: ProjectListPage,
            onProjectDetailPage: ProjectDetailPage,
            onProjectRetrofitObjectPage: ProjectRetrofitObjectPage,
        });

        const aFeatures = [
            'integration.features.ProjectList',
            'integration.features.ProjectDetailDisplay',
            'integration.features.ProjectDetailEdit',
            'integration.features.ProjectRetrofitObjectDisplay',
            'integration.features.ProjectRetrofitObjectEdit',
            'integration.features.ProjectHistory',
        ];
        aFeatures.forEach(f => {
            opa5TestHarness.test({
                featurePath: 'com/sap/calm/imp/cdm/retrofit/ui/test/' + f,
                steps: Steps,
                generateMissingSteps: true,
            });
        });
    },
);
