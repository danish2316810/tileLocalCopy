sap.ui.define([
    "sap/ui/core/mvc/Controller"
],
function (Controller) {
    "use strict";

    return Controller.extend("app.project1.controller.View1", {
        onInit: function () {

        },
        onRowSelect:function (oEvent) {
            var oSelectedItem = oEvent.getParameter("listItem");
            let aPath = oSelectedItem.getBindingContextPath();
            let sPath1=aPath.split("'")
            let sFinalPath=sPath1[sPath1.length-2]
            let oRouter=this.getOwnerComponent().getRouter()
            oRouter.navTo("RouteView2",{BusinessPartnerID:sFinalPath})
      
      
        }

    });
});
