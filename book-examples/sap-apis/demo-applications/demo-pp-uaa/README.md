# demo-pp-uaa

## Overview

`demo-pp-uaa` is a lightweight SAPUI5 application designed to demonstrate user and technical principal propagation when consuming APIs from SAP BTP.

The application uses a standalone SAP Application Router with the Authorization and Trust Management service (XSUAA) for authentication and the SAP BTP Destination service for backend connectivity.

Both user and technical principal propagation can be tested from a single page.

The application supports API consumption directly from backend systems or through SAP API Management.

## Architecture

The application consists of the following components:

- **SAPUI5:** Provides a user interface for executing API requests and displaying responses.
- **SAP Application Router:** Handles user authentication and routes API requests to the configured destinations.
- **XSUAA:** Provides authentication and OAuth 2.0 token issuance.
- **Destination service:** Manages backend connectivity and authentication configurations.

The application does not require SAP Build Work Zone or the HTML5 Application Repository.

## Prerequisites

- SAP BTP subaccount with the Cloud Foundry environment enabled
- Authorization and Trust Management service (XSUAA), application plan
- Destination service, lite plan
- Node.js and npm
- Cloud Foundry CLI
- Cloud Foundry MultiApps CLI plugin
- Cloud MTA Build Tool (MBT)

## Project Structure

```text
demo-pp-uaa/
├── approuter/
│   ├── webapp/
│   │   ├── index.html
│   │   └── app.js
│   ├── package.json
│   ├── package-lock.json
│   └── xs-app.json
├── mta.yaml
├── xs-security.json
├── .gitignore
└── README.md
```

## Deployment

From the project root directory, execute:

```bash
mbt build
```

Deploy the generated MTA archive:

```bash
cf deploy mta_archives/demo-pp-uaa-standalone_1.0.0.mtar
```

## Destination Configuration

The application uses two destinations:

| Destination Name      | Purpose                         |
|-----------------------|---------------------------------|
| `APIM_DemoUAA_UserPP` | User principal propagation      |
| `APIM_DemoUAA_TechPP` | Technical principal propagation |

The destination URLs and authentication methods depend on the target backend system and the integration scenario.

Refer to the corresponding chapter of the book for detailed destination configurations and security requirements.

## Usage

1. Open the application URL in a web browser.
2. Authenticate using your business user credentials.
3. Execute the API call in either the User Principal Propagation or Technical Principal Propagation panel.
4. Review the HTTP status code and API response.

When calling an Identity API, the response can be used to verify the identity and type of the authenticated principal in the backend system.

## Book Reference

This application accompanies the book *SAP APIs* and is reused across multiple chapters:

| Chapter    | Integration Scenario                                  | 
|------------|-------------------------------------------------------|
| Chapter 11 | API integration with SAP S/4HANA on-premise           |
| Chapter 12 | API integration with SAP S/4HANA Cloud Public Edition |
| Chapter 13 | API integration between SAP BTP applications          |

Chapter-specific configurations and additional demonstration artifacts