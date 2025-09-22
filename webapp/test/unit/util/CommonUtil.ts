import CommonUtil from 'com/sap/calm/imp/cdm/retrofit/ui/util/CommonUtil';
import UshellContainer from 'sap/ushell/Container';
import { URLHelper } from 'sap/m/library';
import JSONModel from 'sap/ui/model/json/JSONModel';
import Messaging from 'com/sap/calm/imp/cdm/retrofit/ui/util/Messaging';
import ControllerExtension from 'sap/ui/core/mvc/ControllerExtension';
import Fragment from 'sap/ui/core/Fragment';

QUnit.module('CommonUtil Unit Test', {
    before: () => {},
});

QUnit.test('should call Navigation.navigate with correct parameters', async function (assert) {
    const featureId = 'testFeatureId';
    const params = {}; // Add appropriate params if needed

    const mockNavigate = this._oSandbox.stub();
    this._oSandbox
        .stub(UshellContainer, 'getServiceAsync')
        .withArgs('Navigation')
        .returns(Promise.resolve({ navigate: mockNavigate })); //return the navigation service
    await CommonUtil.onInternalAppLinkPress(featureId, params);

    assert.ok(
        mockNavigate.calledWith({
            target: {
                semanticObject: 'testFeatureId',
                action: 'display',
            },
            params: {},
        }),
        'Navigation service navigate method was called with correct parameters'
    );
    assert.ok(mockNavigate.calledOnce, 'Navigation service navigate method was called once');
});

QUnit.test('onTransportIdLinkPressed should redirect to new URL', async function (assert) {
    const mockModel = new JSONModel();
    const mockView = {
        getModel: this._oSandbox.stub().returns(mockModel),
    };
    const oController = {
        getView: this._oSandbox.stub().returns(mockView),
    } as ControllerExtension;
    this._oSandbox.stub(mockModel, 'bindContext').returns({
        setParameter: this._oSandbox.stub().returnsThis(),
        invoke: this._oSandbox.stub().returns(Promise.resolve()),
        getBoundContext: this._oSandbox.stub().returnsThis(),
        getObject: this._oSandbox.stub().returns({ url: 'testUrl' }),
    });

    const redirectStub = this._oSandbox.stub(URLHelper, 'redirect');
    const transportId = 'transportId';
    await CommonUtil.onTransportIdLinkPressed(oController, transportId);

    assert.ok(
        redirectStub.calledWith('testUrl', true),
        'URLHelper.redirect was called with the correct URL and target'
    );
    assert.ok(redirectStub.calledOnce, 'URLHelper.redirect was called Once');
});

QUnit.test(
    'onTransportIdLinkPressed should show message box with error message',
    async function (assert) {
        const mockModel = new JSONModel();
        const mockView = {
            getModel: this._oSandbox.stub().returns(mockModel),
        };
        const oController = {
            getView: this._oSandbox.stub().returns(mockView),
        } as ControllerExtension;
        this._oSandbox.stub(mockModel, 'bindContext').returns({
            setParameter: this._oSandbox.stub().returnsThis(),
            invoke: this._oSandbox.stub().returns(Promise.resolve()),
            getBoundContext: this._oSandbox.stub().returnsThis(),
            getObject: this._oSandbox.stub().returns({ url: '' }),
        });
        const messageBox = this._oSandbox.stub(Messaging, 'showMessageBox');
        const transportId = 'transportId';
        await CommonUtil.onTransportIdLinkPressed(oController, transportId);
        assert.ok(messageBox.calledOnce, 'Messaging.messageBox was called Once');
    }
);

QUnit.test('isUUID should return boolean to valid UUID', function (assert) {
    const validUUID = '123e4567-e89b-12d3-a456-426614174000';
    const result = CommonUtil.isUUID(validUUID);
    assert.ok(result, 'isUUID should return true for valid UUID');

    const invalidUUID = 'invalid-uuid';
    const resultInvalid = CommonUtil.isUUID(invalidUUID);
    assert.notOk(resultInvalid, 'isUUID should return false for invalid UUID');
});

QUnit.test('createDialog should load fragment and add as dependent', async function (assert) {
    const mockDialog = {};
    const mockView = {
        getController: this._oSandbox.stub(),
        addDependent: this._oSandbox.stub(),
    };
    this._oSandbox.stub(Fragment, 'load').returns(Promise.resolve(mockDialog));

    const id = 'testDialogId';
    const name = 'test.DialogFragment';

    const result = await CommonUtil.createDialog(id, name, mockView as any);

    assert.strictEqual(result, mockDialog, 'Returned dialog should be the loaded fragment');
    assert.ok(mockView.addDependent.calledWith(mockDialog), 'Dialog should be added as dependent');
    assert.ok(
        (Fragment.load as any).calledWith({
            id,
            name,
            controller: mockView.getController(),
        }),
        'Fragment.load called with correct parameters'
    );
});

QUnit.test('createDialog should handle array result from Fragment.load', async function (assert) {
    const mockDialog = {};
    const mockView = {
        getController: this._oSandbox.stub(),
        addDependent: this._oSandbox.stub(),
    };
    this._oSandbox.stub(Fragment, 'load').returns(Promise.resolve([mockDialog]));

    const id = 'testDialogId';
    const name = 'test.DialogFragment';

    const result = await CommonUtil.createDialog(id, name, mockView as any);

    assert.strictEqual(result, mockDialog, 'Returned dialog should be the first element of array');
    assert.ok(mockView.addDependent.calledWith(mockDialog), 'Dialog should be added as dependent');
});
