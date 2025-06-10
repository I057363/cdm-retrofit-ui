import ListReport from 'sap/fe/test/ListReport';

const customPageDefinitions = {
    actions: {},
    assertions: {},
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
