sap.ui.define(
    [
        "sap/ui/core/mvc/Controller"
    ],
    function(BaseController) {
      "use strict";
  
      return BaseController.extend("app.project1.controller.App", {
        onInit: function() {
          
          const oStartupParams = this.getOwnerComponent().getComponentData()?.startupParameters;
          const oRouter = this.getOwnerComponent().getRouter();
          if (oStartupParams?.BusinessPartnerID) {
            const id = oStartupParams.BusinessPartnerID[0]; // Value is an array
            oRouter.initialize(); // Ensure router is ready
            oRouter.navTo("RouteView2", { BusinessPartnerID: id }, true);
          } else {
            oRouter.initialize(); // default flow
          }
        }
      });
    }
  );
  