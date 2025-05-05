sap.ui.require(
    [
        'sap/fe/test/JourneyRunner',
        'com/sap/calm/imp/cdm/retrofit/ui/test/integration/FirstJourney',
		'com/sap/calm/imp/cdm/retrofit/ui/test/integration/pages/RetrofitProjectsList',
		'com/sap/calm/imp/cdm/retrofit/ui/test/integration/pages/RetrofitProjectsObjectPage'
    ],
    function(JourneyRunner, opaJourney, RetrofitProjectsList, RetrofitProjectsObjectPage) {
        'use strict';
        var JourneyRunner = new JourneyRunner({
            // start index.html in web folder
            launchUrl: sap.ui.require.toUrl('com.sap.calm.imp.cdm.retrofit.ui') + '/index.html'
        });

       
        JourneyRunner.run(
            {
                pages: { 
					onTheRetrofitProjectsList: RetrofitProjectsList,
					onTheRetrofitProjectsObjectPage: RetrofitProjectsObjectPage
                }
            },
            opaJourney.run
        );
    }
);