sap.ui.define([
    "sap/ui/core/mvc/Controller"
],
function (Controller) {
    "use strict";

    return Controller.extend("app.project1.controller.View2", {
        onInit: function () {
            // var oRouter=this.getOwnerComponent().getRouter()
            // oRouter.getRoute("RouteView2").attachPatternMatched(this._routePaternMatch,this)
                let oRouter=this.getOwnerComponent().getRouter();
                oRouter.getRoute("RouteView2").attachPatternMatched(this.onRouteMatched,this)
        },
        onRouteMatched:function(oEvent){
            console.log(oEvent)
            let y=oEvent.mParameters.arguments.BusinessPartnerID;
            // let x=oEvent.getParemeter().arguments.id
            let sPath=`/BusinessPartnerSet('${y}')`
            //     /BusinessPartnerSet('0100000000')
            let sPath2="/BusinessPartnerSet('" + y + "')"
            let oView2=this.getView()
             oView2.bindElement(sPath)
        }
    });
});
