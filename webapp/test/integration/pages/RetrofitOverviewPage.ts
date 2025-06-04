import Opa5 from 'sap/ui/test/Opa5';
import OpaBuilder from 'sap/ui/test/OpaBuilder';
import typeTable from 'sap/m/Table';
import dataTableUtils from 'sap/ui/test/gherkin/dataTableUtils';
interface TableFields {
    projectId: string;
    targetTenant: string;
    projectName: string;
    openRetrofitCount: number;
}
export default class RetrofitOverviewPage extends Opa5 {
    iStartMyApp(): void {
        this.iStartMyUIComponent({
            componentConfig: {
                name: 'com.sap.calm.imp.cdm.retrofit.ui',
                async: true,
                manifest: true,
            },
        });
    }

    iShouldSeeDummyRetrofitProjectList() {
        return OpaBuilder.create(this)
            .hasType('sap.m.Table')
            .has((oTable: typeTable) => oTable.getItems().length > 0)
            .success('There is non-empty table')
            .error('No non-empty table found')
            .execute();
    }
    iShouldSeeTableWithNLines(data: string[]): this {
        const tableContents = dataTableUtils.toTable(data) as TableFields[];
        OpaBuilder.create(this)
            .hasType('sap.m.Table')
            .has((oTable: typeTable) => {
                const actualLength = oTable.getItems().length;
                return actualLength === tableContents.length;
            })
            .success(
                `The table has ${tableContents.length} items and matches the provided data length`
            )
            .error(
                'The items in the Table is incorrect, or count does not match expected/data length'
            )
            .execute();
        return this;
    }
}
