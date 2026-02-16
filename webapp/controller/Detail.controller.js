sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/m/MessageBox",
    "sap/ui/core/routing/History"
], function (Controller, MessageBox,History) {
    "use strict";

    return Controller.extend("nav.controller.Detail", {

        onInit: function () {
            var oRouter = this.getOwnerComponent().getRouter();
            oRouter.getRoute("detail").attachPatternMatched(this._onObjectMatched, this);
        },

        _onObjectMatched: function (oEvent) {
            // Get the mandatory parameter
            var sCustomerId = oEvent.getParameter("arguments").customerId;
            
            // Get model and customers
            var oModel = this.getView().getModel();
            var aCustomers = oModel.getProperty("/Customers");
            
            // Find customer by ID
            var iIndex = aCustomers.findIndex(function(c) {
                return c.ID === sCustomerId;
            });
            
            // VALIDATION: Check if customer exists
            if (iIndex !== -1) {
                // Customer found - bind view
                this.getView().bindElement("/Customers/" + iIndex);
            } else {
                // Customer NOT found - show error and navigate back
                this._showNotFoundError(sCustomerId);
            }
        },

        _showNotFoundError: function (sCustomerId) {
            var oBundle = this.getView().getModel("i18n").getResourceBundle();
            
            MessageBox.error(
                oBundle.getText("customerNotFoundText"), {
                    title: oBundle.getText("customerNotFoundTitle"),
                    details: "Customer ID: " + sCustomerId,
                    onClose: function () {
                        // Navigate back to overview
                        this.getOwnerComponent().getRouter().navTo("overview");
                    }.bind(this)
                }
            );
        },

        // onNavBack: function () {
        //     this.getOwnerComponent().getRouter().navTo("overview");
        // }
         onNavBack: function () {
            var oHistory = History.getInstance();
            var sPreviousHash = oHistory.getPreviousHash();

            if (sPreviousHash !== undefined) {
                // There is a previous page in the browser history - navigate back
                window.history.go(-1);
            } else {
                // No previous page exists - navigate to home route
                var oRouter = this.getOwnerComponent().getRouter();
                oRouter.navTo("overview", {}, true);
            }
        }
    });
});