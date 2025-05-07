import StepDefinitions from 'sap/ui/test/gherkin/StepDefinitions';
import DummyPage from '../pages/DummyPage';

const onDummyPage = new DummyPage();

// This is a dummy step, delete it when we have production code
export default class DummySteps {
    public static register(steps: StepDefinitions) {
        steps.register(/^I open the application$/, function () {
            onDummyPage.iStartMyApp();
        });

        steps.register(/^I should see a dummy retrofit project list$/, function () {
            onDummyPage.iShouldSeeDummyRetrofitProjectList();
        });
    }
}
