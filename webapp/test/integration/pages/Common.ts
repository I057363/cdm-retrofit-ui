import OpaBuilder from 'sap/ui/test/OpaBuilder';
import MultiComboBox from 'sap/m/MultiComboBox';
import Opa5 from 'sap/ui/test/Opa5';
import Press from 'sap/ui/test/actions/Press';

export default class Common extends Opa5 {
    iStartMyApp(): void {
        this.iStartMyAppInAFrame('flpSandbox.html#retrofit-tile');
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
                            expectedKeys,
                        )}, Actual: ${JSON.stringify(selectedKeys)}`,
                    );
                }
            })
            .success('checked selected keys for MultiComboBox with id: ' + selectId)
            .error("can't find MultiComboBox with id: " + selectId)
            .execute();
        return this;
    }
    pressEditButton(pageName: string): this {
        return this.waitFor({
            controlType: 'sap.m.Button',
            id: 'com.sap.calm.imp.cdm.retrofit.ui::RetrofitProjectsObjectPage--fe::StandardAction::Edit',
            actions: new Press(),
            errorMessage: 'Edit button not found or not clickable',
        });
    }
    pressSaveButton(pageName: string): this {
        return this.waitFor({
            controlType: 'sap.m.Button',
            id: 'com.sap.calm.imp.cdm.retrofit.ui::RetrofitProjectsObjectPage--fe::FooterBar::StandardAction::Save',
            actions: new Press(),
            errorMessage: 'Save button not found or not clickable',
        });
    }
}
