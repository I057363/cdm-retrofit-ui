import StepDefinitions from 'sap/ui/test/gherkin/StepDefinitions';
import Common from '../pages/Common';

const common = new Common();
export default class CommonSteps {
    public static register(steps: StepDefinitions) {
        steps.register(
            /^I select the filter '(.*)' with below items$/,
            function (filterId: string, selectedItems: string[]) {
                const headers: string[] = selectedItems;
                common.selectMultiComboBoxItems(filterId, headers);
            },
        );
        steps.register(/^I clear the filter '(.*)'$/, function (filterId: string) {
            const headers: string[] = [];
            common.selectMultiComboBoxItems(filterId, headers);
        });
        steps.register(
            /^I should see the filter '(.*)' with below items$/,
            function (filterId: string, selectedItems: string[]) {
                const headers: string[] = selectedItems;
                common.checkMultiComboBoxSelectedKeys(filterId, headers);
            },
        );

        steps.register(/^I should see the filter with empty value$/, function (filterId: string) {
            common.checkMultiComboBoxSelectedKeys(filterId, []);
        });
        steps.register(/^I press Edit button in page '(.*)'$/, function (pageName: string) {
            common.pressEditButton(pageName);
        });
        steps.register(/^I press Save button in page '(.*)'$/, function (pageName: string) {
            common.pressSaveButton(pageName);
        });
    }
}
