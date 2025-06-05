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
const tableId =
    'com.sap.calm.imp.cdm.retrofit.ui::RetrofitProjectsList--fe::table::RetrofitProjects::LineItem-innerTable';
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
    iShouldSeeTableWithNLines(data: string[]) {
        const tableContents = dataTableUtils.toTable(data) as TableFields[];
        OpaBuilder.create(this)
            .hasId(new RegExp(tableId))
            .hasType('sap.m.Table')
            .has((oTable: typeTable) => {
                const actualLength = oTable.getItems().length;
                if (actualLength !== tableContents.length) {
                    throw new Error(
                        `Table row count mismatch: expected ${tableContents.length}, got ${actualLength}`
                    );
                }
                return true;
            })
            .execute();
    }

    iShouldSeeTableContentMatches(data: string[]) {
        const expectedRows = dataTableUtils.toTable(data) as TableFields[];
        OpaBuilder.create(this)
            .hasId(new RegExp(tableId))
            .hasType('sap.m.Table')
            .has((oTable: typeTable) => {
                const items = oTable.getItems();
                if (items.length !== expectedRows.length) {
                    throw new Error(
                        `Table row count mismatch: expected ${expectedRows.length}, got ${items.length}`
                    );
                }
                for (let i = 0; i < items.length; i++) {
                    const cells = items[i]?.getAggregation?.('cells');
                    const expected = expectedRows[i];
                    if (
                        cells[0].getText() !== expected.projectId ||
                        cells[1].getText() !== expected.targetTenant ||
                        cells[2].getText() !== expected.projectName ||
                        String(cells[3].getText()) !== String(expected.openRetrofitCount)
                    ) {
                        throw new Error(`Table content mismatch at row ${i + 1}`);
                    }
                }
                return true;
            })
            .execute();
    }
}
