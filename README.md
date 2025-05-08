# CDM Retrofit UI

Welcome to the **Fiori Elements** based CALM Build CDM Retrofit UI Application using the _List Report_ pattern.

[![Build Status](https://gkecalm.jaas-gcp.cloud.sap.corp/buildStatus/icon?job=CALMBuild%2Fcdm-retrofit-ui%2Fmain)](https://gkecalm.jaas-gcp.cloud.sap.corp/job/CALMBuild/job/cdm-retrofit-ui/job/main/)
[![Quality Gate Status](https://sonar.tools.sap/api/project_badges/measure?project=CALMBuild-cdm-retrofit-ui&metric=alert_status&token=sqb_a2acf76e3231924f6ee7435e9dc8f14c15e4cbae)](https://sonar.tools.sap/dashboard?id=CALMBuild-cdm-retrofit-ui)

Check out our [documentation website](https://pages.github.tools.sap/CALMBuild/cdm-transport-cockpit-doc/docs) for more infos.

## Contacts

PO: @I338711 (harvey.ren@sap.com)

Scrum Master: @I066222 (yingle.cai@sap.com)

Architect: @I071842 (eric.jiang@sap.com)

Distribution List: DL_660D096CF211B40134BAC609@global.corp.sap

## Start Locally

You can use npm scripts to get started quickly. Use `npm i` to install the required dev tooling first.

-   `npm start`, to start the app with DwC middleware connecting to the backend in Dev EU10-004
-   `npm run start-local`, to start the user interface with DwC middleware against locally running backend
-   `npm run start-mock`, to start the app locally with the mockserver
-   `npm run start-testsuite`, to run both unit and OPA tests in browser with the mockserver
-   `npm run start-opa`, to run OPA tests in browser with the mockserver
-   `npm run start-ut`, to run unit tests in browser with the mockserver
-   `npm run ci-it-frontend`, to run both unit and OPA tests via [UI5 test runner](https://www.npmjs.com/package/ui5-test-runner) in CLI with the mockserver like how it runs in pipeline

## Using Mockserver

We use ui5 custom middleware `sap-fe-mockserver` to mock the backend OData service. We can find the metadata path and mock data path configuration in `ui5-mock.yaml` file, normally we configure them under `webapp/localService`. Regarding mockserver API, see https://github.com/SAP/open-ux-odata/blob/main/docs/MockserverAPI.md.

To get the latest metadata file from your backend transport cockpit service:

1. Under the root folder of the backend project `cdm-transport-cockpit`, run `cds build --production --opts contentLocalizedEdmx=true`.
2. Copy the generated metadata file `RetrofitService.xml` from `srv/src/main/resources/edmx` folder to override the same file under this UI project's `webapp/localService` folder.
