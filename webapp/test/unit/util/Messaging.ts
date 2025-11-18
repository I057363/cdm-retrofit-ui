import Messaging from 'com/sap/calm/imp/cdm/retrofit/ui/util/Messaging';
import UnifiedResourceBundle from 'com/sap/calm/imp/cdm/retrofit/ui/model/UnifiedResourceBundle';
import MessageBox from 'sap/m/MessageBox';
import type * as sinon from 'sinon';

QUnit.module('Messaging Unit Test');

QUnit.test(
    'showMessageBox should call MessageBox.error with expected arguments',
    function (assert) {
        // Arrange
        const errorKey = 'ERROR_KEY';
        const titleKey = 'TITLE_KEY';
        const sandbox = (this as unknown as { _oSandbox: sinon.SinonSandbox })._oSandbox;

        const messageBoxStub = sandbox.stub(MessageBox, 'error');

        // Minimal stub of UnifiedResourceBundle implementing getText
        const bundle: UnifiedResourceBundle = {
            getText: (key: string) => `i18n:${key}`,
        } as unknown as UnifiedResourceBundle;

        // Act
        Messaging.showMessageBox(titleKey, errorKey, bundle);

        // Assert
        assert.ok(messageBoxStub.calledOnce, 'MessageBox.error was called once');
        const args = messageBoxStub.getCall(0).args;
        assert.strictEqual(
            args[0],
            `i18n:${errorKey}`,
            'Error message text resolved via resource bundle',
        );
        assert.ok(args[1], 'Options object passed as second argument');
        assert.strictEqual(
            args[1].title,
            `i18n:${titleKey}`,
            'Title text resolved via resource bundle',
        );
        assert.deepEqual(args[1].actions, [MessageBox.Action.OK], 'Actions contains only OK');
        assert.strictEqual(
            args[1].initialFocus,
            MessageBox.Action.OK,
            'Initial focus is set to OK action',
        );
    },
);
