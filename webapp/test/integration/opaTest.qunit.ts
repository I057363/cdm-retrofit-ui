sap.ui.define(
    [
        'sap/ui/test/Opa5',
        'sap/ui/test/gherkin/opa5TestHarness',
        'com/sap/calm/imp/cdm/retrofit/ui/test/integration/steps/Steps',
        'com/sap/calm/imp/cdm/retrofit/ui/test/integration/pages/Common',
        'com/sap/calm/imp/cdm/retrofit/ui/test/integration/pages/ProjectListPage',
        'com/sap/calm/imp/cdm/retrofit/ui/test/integration/pages/ProjectDetailPage',
    ],
    function (Opa5, opa5TestHarness, Steps, Common, ProjectListPage, ProjectDetailPage) {
        'use strict';

        Opa5.extendConfig({
            timeout: 60,
            arrangements: new Common(),
        });

        Opa5.createPageObjects({
            onProjectListPage: ProjectListPage,
            onProjectDetailPage: ProjectDetailPage,
        });

        // const aFeatures = ['integration.features.ProjectList'];
        // aFeatures.forEach(f => {
        //     opa5TestHarness.test({
        //         featurePath: 'com/sap/calm/imp/cdm/retrofit/ui/test/' + f,
        //         steps: Steps,
        //         generateMissingSteps: true,
        //     });
        // });

        const bFeatures = ['integration.features.ProjectDetail'];
        bFeatures.forEach(f => {
            opa5TestHarness.test({
                featurePath: 'com/sap/calm/imp/cdm/retrofit/ui/test/' + f,
                steps: Steps,
                generateMissingSteps: true,
            });
        });
    }
);
