sap.ui.define([
    "sap/ui/core/mvc/Controller"
], (Controller) => {
    "use strict";

    return Controller.extend("userpp.controller.UserPP", {
        onInit() {
        },
        onSendRequest: async function () {
            const oResponseArea = this.byId("responseArea");
            const oStatus = this.byId("responseStatus");
            this.getView().setBusy(true);

            try {
                const response = await fetch("./api/CurrentPrincipal", {
                    method: "GET",
                    headers: {"Accept": "application/json"}
                });

                const responseText = await response.text();            
                oStatus.setText("HTTP " + response.status + " " + response.statusText);
                oStatus.setState(response.ok ? "Success" : "Error");
                oResponseArea.setValue(responseText);
            } catch (error) {
                oStatus.setText("Request failed");
                oStatus.setState("Error");
                oResponseArea.setValue(error.message);
            } finally {
                this.getView().setBusy(false);
            }
        },
        onClear: function () {
            this.byId("responseArea").setValue("");
            this.byId("responseStatus").setText("");
            this.byId("responseStatus").setState("None");
        }
    });
});