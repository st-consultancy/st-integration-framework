sap.ui.define([
    "sap/m/App",
    "sap/m/Page",
    "sap/m/Panel",
    "sap/m/Button",
    "sap/m/VBox",
    "sap/m/Label",
    "sap/m/Input",
    "sap/m/TextArea",
    "sap/m/ObjectStatus",
    "sap/ui/layout/Grid"
], function (App, Page, Panel, Button, VBox, Label, Input, TextArea, ObjectStatus, Grid) {
    "use strict";

    function createTestPanel(id, title, route, defaultPath) {
        const pathInput = new Input(id + "-path", {
            value: defaultPath,
            width: "100%"
        });
        const status = new ObjectStatus(id + "-status", {
            text: "Not tested",
            state: "None"
        });
        const responseArea = new TextArea(id + "-response", {
            width: "100%",
            rows: 15,
            editable: false
        });
        const testButton = new Button(id + "-test", {
            text: "Execute API Call",
            type: "Emphasized",

            press: async function () {
                testButton.setEnabled(false);
                status.setText("Processing...");
                status.setState("None");
                responseArea.setValue("");

                try {
                    const path = pathInput.getValue().replace(/^\/+/, "");
                    const response = await fetch(route + path, {
                        method: "GET",
                        cache: "no-store",
                        headers: {"Accept": "application/json"}
                    });

                    const body = await response.text();
                    status.setText("HTTP " + response.status);
                    status.setState(response.ok ? "Success" : "Error");

                    try {
                        responseArea.setValue(
                            JSON.stringify(JSON.parse(body), null, 4)
                        );
                    } catch {
                        responseArea.setValue(body);
                    }

                } catch (error) {
                    status.setText("Request failed");
                    status.setState("Error");
                    responseArea.setValue(error.message);
                } finally {
                    testButton.setEnabled(true);
                }
            }
        });

        return new Panel(id + "-panel", {
            headerText: title,
            content: [
                new VBox(id + "-container", {
                    items: [
                        new Label(id + "-path-label", {
                            text: "API Resource Path",
                            labelFor: pathInput
                        }),
                        pathInput,
                        testButton,
                        status,
                        new Label(id + "-response-label", {
                            text: "API Response",
                            labelFor: responseArea
                        }),
                        responseArea
                    ]
                })
            ]
        });
    }

    const page = new Page("demo-page", {
        title: "Principal Propagation Demo - XSUAA",
        content: [
            new Grid("demo-grid", {
                defaultSpan: "XL6 L6 M6 S12",
                content: [
                    createTestPanel(
                        "user",
                        "User Principal Propagation",
                        "/api/user/",
                        "CurrentPrincipal"
                    ),
                    createTestPanel(
                        "tech",
                        "Technical Principal Propagation",
                        "/api/tech/",
                        "CurrentPrincipal"
                    )
                ]
            })
        ]
    });

    new App("demo-app", {
        pages: [page]
    }).placeAt("content");
});