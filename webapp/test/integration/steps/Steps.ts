import StepDefinitions from 'sap/ui/test/gherkin/StepDefinitions';
import DummySteps from './DummySteps';

/**
 * Each specific step implementation should be registered in this class.
 */
export default class Steps extends StepDefinitions {
    public init() {
        // Remove below dummy step registration after we have real step definitions
        DummySteps.register(this);
        // Add more step definitions (i.e. one step definition for one feature file) registration below
    }
}
