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
            }
        );
    }
}
