import ListReport from 'sap/fe/test/ListReport';
import OpaBuilder from 'sap/ui/test/OpaBuilder';
import Opa5 from 'sap/ui/test/Opa5';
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
    customPageDefinitions,
);

export function iNavigateToRetrofitAppFromOtherApp(projectId: string): void {
    // Pass projectId as startup parameter (?projectId=GUID) so controller startup logic applies hidden filter
    const encodedId = encodeURIComponent(projectId);
    this.iStartMyAppInAFrame(`flpSandbox.html#retrofit-tile?projectId=${encodedId}`);

    // Assert that list loads and contains only rows with matching projectId (at least one)
    OpaBuilder.create(this)
        .hasType('sap.m.ColumnListItem')
        .success((aItems: unknown[]) => {
            const matches = aItems.filter(item => {
                const listItem = item as {
                    getBindingContext?: () => { getProperty?: (p: string) => unknown };
                };
                const ctx = listItem.getBindingContext?.();
                return ctx?.getProperty?.('projectId') === projectId;
            });
            Opa5.assert.ok(matches.length > 0, 'Found rows for projectId: ' + projectId);
            const nonMatches = aItems.filter(item => {
                const listItem = item as {
                    getBindingContext?: () => { getProperty?: (p: string) => unknown };
                };
                const ctx = listItem.getBindingContext?.();
                return ctx?.getProperty?.('projectId') !== projectId;
            });
            Opa5.assert.ok(
                nonMatches.length === 0,
                'List only shows rows for projectId (no other projectIds present)',
            );
        })
        .error('List rows not found to verify projectId filtering: ' + projectId)
        .execute();
}

export default onProjectListPage;
