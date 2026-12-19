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
    "sap/ui/layout/Grid",
    "sap/m/HBox",
    "sap/m/FlexItemData"
], function (App, Page, Panel, Button, VBox, Label, Input, TextArea, ObjectStatus, Grid, HBox, FlexItemData) {
    "use strict";

    function createTestPanel(id, title, route, defaultPath) {
        const pathInput = new Input(id + "-path", {
            value: defaultPath || "CurrentPrincipal",
            width: "100%",
            layoutData: new FlexItemData(id + "-path-layout", {
                growFactor: 1,
                baseSize: "0%"
            })
        });

        const status = new ObjectStatus(id + "-status", {
            text: "",
            state: "None"
        });

        const response = new TextArea(id + "-response", {
            width: "100%",
            rows: 8,
            growing: true,
            growingMaxLines: 20,
            editable: false
        });

        const executeButton = new Button(id + "-execute", {
            text: "Execute API Call",
            type: "Emphasized",

            press: async function () {
                status.setText("Loading...");
                status.setState("None");
                response.setValue("");

                try {
                    const result = await fetch(route + pathInput.getValue(), {
                        method: "GET",
                        cache: "no-store",
                        headers: {"Accept": "application/json"}
                    });

                    status.setText("HTTP " + result.status);
                    status.setState(result.ok ? "Success" : "Error");
                    const body = await result.text();

                    try {
                        const json = JSON.parse(body);
                        response.setValue(JSON.stringify(json.value ?? json, null, 2));
                    } catch {
                        response.setValue(body);
                    }
                } catch (error) {
                    status.setText("Request failed");
                    status.setState("Error");
                    response.setValue(error.message);
                }
            }
        }).addStyleClass("sapUiTinyMarginBegin");

        return new Panel(id + "-panel", {
            headerText: title,
            width: "100%",

            content: [
                new VBox(id + "-content", {
                    width: "100%",

                    items: [
                        new Label(id + "-path-label", {
                            text: "API Resource Path",
                            labelFor: pathInput.getId()
                        }),

                        new HBox(id + "-request-row", {
                            width: "100%",
                            alignItems: "Center",
                            items: [
                                pathInput,
                                executeButton
                            ]
                        }),

                        new HBox(id + "-response-row", {
                            alignItems: "Center",
                            items: [
                                new Label(id + "-response-label", {
                                    text: "API Response"
                                }),
                                status.addStyleClass(
                                    "sapUiTinyMarginBegin"
                                )
                            ]
                        }).addStyleClass("sapUiTinyMarginTop"),

                        response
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
                hSpacing: 0.5,
                vSpacing: 0.5,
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