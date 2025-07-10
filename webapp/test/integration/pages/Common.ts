import OpaBuilder from 'sap/ui/test/OpaBuilder';
import MultiComboBox from 'sap/m/MultiComboBox';
import Opa5 from 'sap/ui/test/Opa5';

export default class Common extends Opa5 {
    iStartMyApp(): void {
        this.iStartMyUIComponent({
            componentConfig: {
                name: 'com.sap.calm.imp.cdm.retrofit.ui',
                async: true,
                manifest: true,
            },
        });
    }
    iTearDownMyApp(): void {
        // this.iTeardownMyUIComponent();
        this.iTeardownMyApp();
        // this.iTeardownMyAppFrame();
    }
    selectMultiComboBoxItems(selectId: string, selectedKeys: string[]): this {
        OpaBuilder.create(this)
            .hasType('sap.m.MultiComboBox')
            .hasId(new RegExp(selectId))
            .do(function (oMultiComboBox) {
                const combo = oMultiComboBox as MultiComboBox;
                combo.setSelectedKeys(selectedKeys);
                combo.fireSelectionChange({});
            })
            .success('set selected keys for MultiComboBox with id: ' + selectId)
            .error("can't find MultiComboBox with id: " + selectId)
            .execute();
        return this;
    }
    checkMultiComboBoxSelectedKeys(selectId: string, expectedKeys: string[]): this {
        OpaBuilder.create(this)
            .hasType('sap.m.MultiComboBox')
            .hasId(new RegExp(selectId))
            .do(function (oMultiComboBox) {
                const combo = oMultiComboBox as MultiComboBox;
                const selectedKeys = combo.getSelectedKeys();
                if (
                    JSON.stringify(selectedKeys.sort()) !==
                    JSON.stringify((expectedKeys || []).sort())
                ) {
                    throw new Error(
                        `MultiComboBox selected keys mismatch. Expected: ${JSON.stringify(
                            expectedKeys
                        )}, Actual: ${JSON.stringify(selectedKeys)}`
                    );
                }
            })
            .success('checked selected keys for MultiComboBox with id: ' + selectId)
            .error("can't find MultiComboBox with id: " + selectId)
            .execute();
        return this;
    }
}
