import Opa5 from 'sap/ui/test/Opa5';
import OpaBuilder from 'sap/ui/test/OpaBuilder';
import Table from 'sap/m/Table';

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
            .has((oTable: Table) => oTable.getItems().length > 0)
            .success('There is non-empty table')
            .error('No non-empty table found')
            .execute();
    }
}
