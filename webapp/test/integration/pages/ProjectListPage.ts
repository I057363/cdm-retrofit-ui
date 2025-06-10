import ListReport from 'sap/fe/test/ListReport';
import Table from 'sap/m/Table';
import OpaBuilder from 'sap/ui/test/OpaBuilder';

const customPageDefinitions = {
    actions: {
        iDoSomething() {},
    },
    assertions: {
        iShouldSeeDummyRetrofitProjectList() {
            return OpaBuilder.create(this)
                .hasType('sap.m.Table')
                .has((oTable: Table) => oTable.getItems().length > 0)
                .success('There is non-empty table')
                .error('No non-empty table found')
                .execute();
        },
    },
};

const onProjectListPage = new ListReport(
    // @ts-expect-error: ignore the type error, this is a valid usage in the context of Fiori Elements
    {
        appId: 'com.sap.calm.imp.cdm.retrofit.ui',
        componentId: 'RetrofitProjectsList',
        entitySet: 'RetrofitProjects',
    },
    customPageDefinitions
);

export default onProjectListPage;
