sap.ui.define([
    "sap/ui/core/UIComponent",
    "sap/ui/core/routing/History"
], function (UIComponent, History) {
    "use strict";

    return UIComponent.extend("nav.Component", {

        metadata: {
            manifest: "json"
        },

        init: function () {
            // Call parent init
            UIComponent.prototype.init.apply(this, arguments);

            // Get router
            var oRouter = this.getRouter();

            // Attach to bypassed event (invalid hash)
            oRouter.attachBypassed(this._onBypassed, this);

            // Attach to route matched event (valid hash)
            oRouter.attachRouteMatched(this._onRouteMatched, this);

            // Initialize router
            oRouter.initialize();
        },

        _onBypassed: function (oEvent) {
            // Get the invalid hash
            var sHash = oEvent.getParameter("hash");
            
            // Log for debugging
            console.log("Invalid hash:", sHash);

            // Get i18n model
            var oBundle = this.getModel("i18n").getResourceBundle();
            
            // Get NotFound view and update description with invalid hash
            var oNotFoundTarget = this.getRouter().getTarget("notFound");
            oNotFoundTarget.attachDisplay(function (oEvent) {
                var oView = oEvent.getParameter("view");
                var sMessage = oBundle.getText("notFoundDetails", [sHash]);
                oView.getContent()[0].getAggregation("content")[0].setDescription(sMessage);
            }, this);
        },

        _onRouteMatched: function (oEvent) {
            // Log for debugging
            var sRouteName = oEvent.getParameter("name");
            console.log("Route matched:", sRouteName);
        }
    });
});
