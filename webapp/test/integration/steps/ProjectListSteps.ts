import StepDefinitions from 'sap/ui/test/gherkin/StepDefinitions';

// This is a dummy step, delete it when we have production code
export default class ProjectListSteps {
    public static register(steps: StepDefinitions) {
        steps.register(/^I open the application$/, (Given, When, Then) => {
            Given.iStartMyApp();
        });

        steps.register(
            /^I should see a dummy retrofit project list$/,
            function (Given, When, Then) {
                // Call custom APIs
                Then.onProjectListPage.iShouldSeeDummyRetrofitProjectList();
                // Call FE test APIs
                // When.onProjectListPage.onFilterBar().iChangeFilterField('targetTenant', 'I19.100');
                Then.onProjectListPage.onTable().iCheckRows(3);
            }
        );
    }
}
