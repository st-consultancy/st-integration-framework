# Chapter 7 – API Error Monitoring in Classic API Management

This directory contains supplementary implementation artifacts for Chapter 7 of the book *SAP APIs*.

## Available Resources

| Artifact | Description |
| --- | --- |
| [Book_SAP_APIs_Chapter_07.zip](./Book_SAP_APIs_Chapter_07.zip)      | SAP Cloud Integration package containing the REST API for receiving error logs, populating message processing log (MPL) properties, and storing detailed error reports in a data store. |
| [SAPS4H_GWSAMPLE_Classic_v1.zip](./SAPS4H_GWSAMPLE_Classic_v1.zip)  | Updated Classic API Management proxy from Chapter 6, including the policies for collecting and sending API error logs to SAP Cloud Integration. |

## Cloud Integration

1. Download `Book_SAP_APIs_Chapter_07.zip`.
2. Open the design workspace in SAP Integration Suite and import the integration package.
3. Review the imported artifacts and adjust the environment-specific configurations.
4. Deploy the relevant artifacts to Cloud Integration and test the REST API as described in Chapter 7.

## Classic API Management

1. Download `SAPS4H_GWSAMPLE_Classic_v1.zip`.
2. Open API Management in SAP Integration Suite and import the ZIP archive as an API proxy.
3. Review the API provider, target endpoint, policies, and authentication settings, where applicable.
4. Save, deploy, and test the API proxy by following the instructions in Chapter 7.

## Notes

- Refer to Chapter 7 for detailed configuration instructions and prerequisites.
- Adjust environment-specific settings and configure any required dependencies before deployment.
- The artifacts are intended for demonstration and educational purposes. Review and adapt them before using them in productive environments.

---

Part of the book examples provided through the open-source **ST Integration Framework**, maintained by ST Consultancy B.V.