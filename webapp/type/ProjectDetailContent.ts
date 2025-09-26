import { StringExpression } from 'sap/ui/model/odata/ODataMetaModel';

type ProjectDetailContent = {
    defaultWorkbenchTempTransportId: string;
    defaultWorkbenchTransportId: string;
    defaultWorkbenchCreationErrorMessage: string;
    defaultCustomizingTempTransportId: string;
    defaultCustomizingTransportId: string;
    defaultCustomizingCreationErrorMessage: StringExpression;
};

export default ProjectDetailContent;
