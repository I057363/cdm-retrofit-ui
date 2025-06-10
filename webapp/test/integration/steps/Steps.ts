import StepDefinitions from 'sap/ui/test/gherkin/StepDefinitions';
import CommonSteps from './CommonSteps';
import ProjectListSteps from './ProjectListSteps';

/**
 * Each specific step implementation should be registered in this class.
 */
export default class Steps extends StepDefinitions {
    public init() {
        CommonSteps.register(this);
        ProjectListSteps.register(this);
    }
}
