import StepDefinitions from 'sap/ui/test/gherkin/StepDefinitions';
import RetrofitOverviewPage from '../pages/RetrofitOverviewPage';

const onRetrofitOverviewPage = new RetrofitOverviewPage();

export default class RetrofitOverviewSteps {
    public static register(steps: StepDefinitions) {
        steps.register(/^I am on the Retrofit overview page$/, function () {
            onRetrofitOverviewPage.iStartMyApp();
        });

        steps.register(/^I should see a dummy retrofit project list$/, function () {
            onRetrofitOverviewPage.iShouldSeeDummyRetrofitProjectList();
        });
    }
}
