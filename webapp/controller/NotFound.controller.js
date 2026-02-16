sap.ui.define([
    "sap/ui/core/mvc/Controller"
], function (Controller) {
    "use strict";

    return Controller.extend("nav.controller.NotFound", {

        onNavBack: function () {
            // Navigate back to overview
            this.getOwnerComponent().getRouter().navTo("overview");
        }
    });
});