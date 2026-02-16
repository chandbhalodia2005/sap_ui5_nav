sap.ui.define([
    "sap/ui/core/mvc/Controller"
], function (Controller) {
    "use strict";

    return Controller.extend("nav.controller.Overview", {

        onItemPress: function (oEvent) {
            // Get the selected item
            var oItem = oEvent.getSource();
            
            // Get customer ID from binding context
            var sCustomerId = oItem.getBindingContext().getProperty("ID");
            
            // Navigate to detail with mandatory parameter
            this.getOwnerComponent().getRouter().navTo("detail", {
                customerId: sCustomerId
            });
        }
    });
});