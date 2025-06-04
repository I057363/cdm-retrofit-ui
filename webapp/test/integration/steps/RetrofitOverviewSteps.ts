import StepDefinitions from 'sap/ui/test/gherkin/StepDefinitions';
import RetrofitOverviewPage from '../pages/RetrofitOverviewPage';
import Common from '../pages/Common';

const onRetrofitOverviewPage = new RetrofitOverviewPage();
const common = new Common();
export default class RetrofitOverviewSteps {
    public static register(steps: StepDefinitions) {
        steps.register(/^I am on the Retrofit overview page$/, function () {
            onRetrofitOverviewPage.iStartMyApp();
        });

        steps.register(/^I should see a retrofit project list$/, function () {
            onRetrofitOverviewPage.iShouldSeeDummyRetrofitProjectList();
        });

        steps.register(
            /^I select the filter '(.*)' with below items$/,
            function (filterId: string, selectedItems: string[]) {
                const headers: string[] = selectedItems;
                common.selectMultiComboBoxItems(filterId, headers);
            }
        );
    }
}
