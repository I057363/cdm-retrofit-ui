import ObjectPage from 'sap/fe/test/ObjectPage';

const customPageDefinitions = {
    actions: {},
    assertions: {},
};

const onProjectDetailPage = new ObjectPage(
    // @ts-expect-error: ignore the type error, this is a valid usage in the context of Fiori Elements
    {
        appId: 'com.sap.calm.imp.cdm.retrofit.ui',
        componentId: 'RetrofitProjectsObjectPage',
        entitySet: 'RetrofitProjects',
    },
    customPageDefinitions
);

export default onProjectDetailPage;
