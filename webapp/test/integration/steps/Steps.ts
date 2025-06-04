import StepDefinitions from 'sap/ui/test/gherkin/StepDefinitions';
import RetrofitOverviewSteps from './RetrofitOverviewSteps';
import CommonSteps from './CommonSteps';

/**
 * Each specific step implementation should be registered in this class.
 */
export default class Steps extends StepDefinitions {
    public init() {
        RetrofitOverviewSteps.register(this);
        CommonSteps.register(this);
    }
}
