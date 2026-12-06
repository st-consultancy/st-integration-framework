# Chapter 4 – SAP API Management Developer Hub

This directory contains supplementary resources and configuration examples for Chapter 4 of the book *SAP APIs*.

The following settings can be used to reproduce the Example Company Developer Hub demonstrated in the book.

## Available Resources

| Resource | Description |
| --- | --- |
| [Beeceptor-GroceryAPI_v1.zip](Beeceptor-GroceryAPI_v1.zip) | Exported API proxy for Classic API Management used in the chapter exercises. |
| `logo.png` | Example Company logo used for Developer Hub customization. |
| `banner-background.png` | Background image used for the Developer Hub banner. |

## API Proxy for Classic API Management

The `Beeceptor-GroceryAPI_v1.zip` archive contains the Grocery API proxy demonstrated in this chapter. You can import the API proxy into your own Classic API Management environment instead of creating it manually.

1. Download the [Beeceptor-GroceryAPI_v1.zip](Beeceptor-GroceryAPI_v1.zip) archive.
2. Open API Management in SAP Integration Suite and import the ZIP archive as an API proxy.
3. Review and adjust the environment-specific configurations, including the target endpoint and API provider, where applicable.
4. Save, deploy, and test the API proxy.
5. Create and publish the corresponding API product in the Developer Hub by following the instructions in Chapter 4.

## Developer Hub Customization

Open the Developer Hub and select **Site Editor** to customize its appearance. Use the following settings as a reference.

| Property            | Value           |
| ------------------- | --------------- |
| Site Name           | Example Company |
| Sit Logo            | logo.png  |
| Header Bar Color    | `#FFFFFF` |
| Header Text Color   | `#142D5C` |
| Selection Bar Color | `#142D5C` |
| Banner Image        | banner-background.png |
| Banner Title        | Developer Center |
| Banner Subtitle     | Build innovative applications with our APIs |
| Banner Text Color   | `#FFFFFF`  |
| Banner Search Box Color         | `#39BDF5` |
| Footer Bar Color                | `#142D5C` |
| Footer Text Color               | `#DCE6F5` | 
| Footer On Hover Link Text Color | `#39BDF5` |

## Notes

- Refer to Chapter 4 for the detailed configuration instructions.
- Review and adapt environment-specific configurations before deploying the API proxy.
- The settings and resources are intended for demonstration and educational purposes.
- The available customization options may vary depending on the Developer Hub version.

---

Part of the book examples provided through the open-source **ST Integration Framework**, maintained by ST Consultancy B.V.