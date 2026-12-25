
sap.ui.define([
    "sap/m/App",
    "sap/m/Page",
    "sap/m/VBox",
    "sap/m/Title",
    "sap/m/Text",
    "sap/m/Button",
    "sap/m/Panel",
    "sap/m/ObjectStatus",
    "sap/m/TextArea",
    "sap/ui/layout/Grid",
    "sap/ui/model/json/JSONModel"
], function (App, Page, VBox, Title, Text, Button, Panel, ObjectStatus, TextArea, Grid, JSONModel) {
    "use strict";

    // Initialize the UI model
    const oModel = new JSONModel({
        user: "Loading...",
        request: "",
        status: "",
        state: "None",
        response: "",
        busy: false
    });

    // Call the supermarket REST API
    async function callApi(sResource) {
        const sUrl = "/supermarket/" + sResource;
        oModel.setProperty("/request", "GET " + sUrl);
        oModel.setProperty("/status", "Loading...");
        oModel.setProperty("/state", "None");
        oModel.setProperty("/response", "");
        oModel.setProperty("/busy", true);

        try {
            const oResponse = await fetch(sUrl, {
                method: "GET",
                credentials: "same-origin",
                headers: {
                    "Accept": "application/json"
                }
            });

            const sBody = await oResponse.text();
            let sFormattedBody = sBody;
            try {
                sFormattedBody = JSON.stringify(
                    JSON.parse(sBody),
                    null,
                    4
                );
            } catch (oError) {
                // Keep the original response body.
            }

            const mStatusTexts = {
                200: "OK",
                400: "Bad Request",
                401: "Unauthorized",
                403: "Forbidden",
                404: "Not Found",
                500: "Internal Server Error",
                502: "Bad Gateway",
                503: "Service Unavailable"
            };

            oModel.setProperty(
                "/status",
                oResponse.status + " " + (oResponse.statusText || mStatusTexts[oResponse.status] || "")
            );

            oModel.setProperty("/state", oResponse.ok ? "Success" : "Error");
            oModel.setProperty("/response", sFormattedBody);
        } catch (oError) {
            oModel.setProperty("/status", "Request failed");
            oModel.setProperty("/state", "Error");
            oModel.setProperty("/response", oError.message);
        } finally {
            oModel.setProperty("/busy", false);
        }
    }

    // Retrieve the authenticated user
    async function loadCurrentUser() {
        try {
            const oResponse = await fetch(
                "/supermarket/CurrentUser", {
                    credentials: "same-origin",
                    headers: {"Accept": "application/json"}
                }
            );
            if (!oResponse.ok) {
                throw new Error("Unable to retrieve user");
            }
            const oData = await oResponse.json();
            oModel.setProperty("/user", oData[0]?.userId || "Unknown");
        } catch (oError) {
            oModel.setProperty("/user", "Unknown");
        }
    }

    // Create a reusable product card
    function createProductCard(sId, sEmoji, sTitle, sResource) {
        return new Panel(sId + "Panel", {
            content: [
                new VBox(sId + "Content", {
                    alignItems: "Center",
                    items: [
                        new Title(sId + "Emoji", {
                            text: sEmoji,
                            titleStyle: "H1"
                        }).addStyleClass(
                            "sapUiSmallMarginBottom"
                        ),
                        new Title(sId + "Title", {text: sTitle, level: "H3"}),
                        new Text(sId + "Endpoint", {text: "GET /" + sResource}).addStyleClass(
                            "sapUiSmallMarginBottom"
                        ),
                        new Button(sId + "Button", {
                            text: "Get Products",
                            type: "Emphasized",
                            enabled: "{= !${/busy} }",
                            press: function () {
                                callApi(sResource);
                            }
                        })
                    ]
                })
            ]
        });
    }

    // Create the main page
    const oPage = new Page("supermarketPage", {
        title: "Supermarket - IAS & AMS",
        headerContent: [
            new ObjectStatus("currentUser", {
                icon: "sap-icon://person-placeholder",
                text: "{/user}"
            })
        ],

        content: [
            new VBox("mainContent", {
                items: [
                    new Title("productsTitle", {
                        text: "Products",
                        level: "H2"
                    }),
                    new Text("productsDescription", {
                        text: "Select a product to test " +
                              "your API access permissions."
                    }).addStyleClass(
                        "sapUiSmallMarginBottom"
                    ),

                    // Product cards
                    new Grid("productGrid", {
                        defaultSpan: "XL4 L4 M4 S12",
                        hSpacing: 1,
                        vSpacing: 1,
                        content: [
                            createProductCard(
                                "banana",
                                "🍌",
                                "Bananas",
                                "bananas"
                            ),

                            createProductCard(
                                "bread",
                                "🍞",
                                "Bread",
                                "breads"
                            ),

                            createProductCard(
                                "beer",
                                "🍺",
                                "Beer",
                                "beers"
                            )
                        ]
                    }),

                    // API response panel
                    new Panel("responsePanel", {
                        headerText: "API Response",
                        busy: "{/busy}",
                        content: [
                            new VBox("responseContent", {
                                items: [
                                    new Text("requestUrl", {
                                        text: "{/request}"
                                    }),
                                    new ObjectStatus(
                                        "responseStatus", {
                                            text: "{/status}",
                                            state: "{/state}"
                                        }
                                    ).addStyleClass(
                                        "sapUiSmallMarginTopBottom"
                                    ),
                                    new TextArea("responseBody", {
                                        value: "{/response}",
                                        width: "100%",
                                        rows: 12,
                                        editable: false
                                    })
                                ]
                            })
                        ]
                    }).addStyleClass(
                        "sapUiMediumMarginTop"
                    )
                ]
            }).addStyleClass("sapUiMediumMargin")
        ]
    });

    // Initialize the application
    const oApp = new App("supermarketApp", {
        pages: [oPage]
    });

    oApp.setModel(oModel);
    oApp.placeAt("content");
    // Load the authenticated user
    loadCurrentUser();
});