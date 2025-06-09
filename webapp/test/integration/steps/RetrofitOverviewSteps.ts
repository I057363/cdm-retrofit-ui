import StepDefinitions from 'sap/ui/test/gherkin/StepDefinitions';
import RetrofitOverviewPage from '../pages/RetrofitOverviewPage';

const onRetrofitOverviewPage = new RetrofitOverviewPage();
export default class RetrofitOverviewSteps {
    public static register(steps: StepDefinitions) {
        steps.register(/^I am on the Retrofit overview page$/, function () {
            onRetrofitOverviewPage.iStartMyApp();
        });

        // steps.register(/^I should see a retrofit project list$/, function () {
        //     onRetrofitOverviewPage.iShouldSeeDummyRetrofitProjectList();
        // });

        steps.register(
            /^I should see Retrofit overview page with the table contents$/,
            function (tableContents) {
                onRetrofitOverviewPage.iShouldSeeTableContentMatches(tableContents);
            }
        );

        steps.register(/^I search for '(.*)'$/, function (value: string) {
            onRetrofitOverviewPage.iSearchItems(value);
        });
    }
}
