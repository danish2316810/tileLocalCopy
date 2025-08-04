/**
 * eslint-disable @sap/ui5-jsdocs/no-jsdoc
 */

sap.ui.define([
        "sap/ui/core/UIComponent",
        "sap/ui/Device",
        "app/project1/model/models"
    ],
    function (UIComponent, Device, models) {
        "use strict";

        return UIComponent.extend("app.project1.Component", {
            metadata: {
                manifest: "json"
            },

            /**
             * The component is initialized by UI5 automatically during the startup of the app and calls the init method once.
             * @public
             * @override
             */
            init: function () {
                
                UIComponent.prototype.init.apply(this, arguments);

                
                this.getRouter().initialize();

                
    //             this.setModel(models.createDeviceModel(), "device");
    //             const oStartupParams = this.getComponentData()?.startupParameters;
    //   const oRouter = this.getRouter();

    //   if (oStartupParams?.BusinessPartnerID) {
    //     const id = oStartupParams.BusinessPartnerID[0]; 
    //     oRouter.initialize(); 
    //     oRouter.navTo("ObjectPage", { BusinessPartnerID: id }, true);
    //   } else {
    //     oRouter.initialize(); 
    //   }
            }
        });
    }
);