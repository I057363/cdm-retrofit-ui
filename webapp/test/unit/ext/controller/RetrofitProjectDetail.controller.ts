import RetrofitProjectDetail from 'com/sap/calm/imp/cdm/retrofit/ui/ext/controller/RetrofitProjectDetail.controller';
import CommonUtil from 'com/sap/calm/imp/cdm/retrofit/ui/util/CommonUtil';
import SemanticObjects from 'com/sap/calm/imp/cdm/retrofit/ui/ext/enum/SemanticObjects';

QUnit.module('RetrofitProjectDetail Controller Link Press Unit Test');

QUnit.test('onProjectLinkPress should call CommonUtil.onInternalAppLinkPress with project guid', function (assert) {
    const controller = Object.create(RetrofitProjectDetail.prototype) as RetrofitProjectDetail;
    const stub = this._oSandbox.stub(CommonUtil, 'onInternalAppLinkPress').resolves();
    const projectGuid = '81d586ca-10da-58f1-8155-ba3f087f2314';
    controller.onProjectLinkPress(projectGuid);
    assert.ok(
        stub.calledWith(SemanticObjects.PROJECT, { guid: projectGuid }),
        'Called with correct semantic object and guid param'
    );
});

QUnit.test('onFeatureLinkPress should call CommonUtil.onInternalAppLinkPress with featureId', function (assert) {
    const controller = Object.create(RetrofitProjectDetail.prototype) as RetrofitProjectDetail;
    const stub = this._oSandbox.stub(CommonUtil, 'onInternalAppLinkPress').resolves();
    const featureId = '91e586ca-20da-58f1-8155-000000002314';
    controller.onFeatureLinkPress(featureId);
    assert.ok(
        stub.calledWith(SemanticObjects.FEATURE, { featureId }),
        'Called with correct semantic object and featureId param'
    );
});

QUnit.test('onTransportLinkPress should call CommonUtil.onTransportIdLinkPressed with transportId', function (assert) {
    const controller = Object.create(RetrofitProjectDetail.prototype) as RetrofitProjectDetail;
    const stub = this._oSandbox.stub(CommonUtil, 'onTransportIdLinkPressed').resolves();
    const transportId = 'TRK123456';
    controller.onTransportLinkPress(transportId);
    assert.ok(
        stub.calledWith(controller, transportId),
        'Called with controller instance and transportId'
    );
});
