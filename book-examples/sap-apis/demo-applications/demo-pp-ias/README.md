# demo-pp-ias

## Overview

`demo-pp-ias` is a lightweight SAPUI5 application designed to demonstrate user and technical principal propagation when consuming APIs from SAP BTP using SAP Cloud Identity Services – Identity Authentication (IAS).

The application uses a standalone SAP Application Router for user authentication and the SAP BTP Destination service for backend connectivity. Both user and technical principal propagation can be tested from a single page.

The application supports API consumption directly from backend applications or through SAP API Management. It does not require an application-specific XSUAA service instance, SAP Build Work Zone, or the HTML5 Application Repository.

## Architecture

- **SAPUI5:** Provides a user interface for executing API requests and displaying responses.
- **SAP Application Router:** Handles user authentication and routes API requests to the configured destinations.
- **Identity Authentication (IAS):** Authenticates users and issues OAuth 2.0 tokens.
- **Destination service:** Manages backend connectivity and authentication configurations.

The Application Router uses the IAS access token and mutual TLS (mTLS) to access the Destination service, avoiding an intermediate IAS-to-XSUAA token exchange.

Authorization for backend APIs is enforced by the API provider. For example, `demo-identity-ias` uses IAS and Authorization Management Service (AMS).

## Prerequisites

- SAP BTP subaccount with the Cloud Foundry environment enabled
- Trust relationship between the subaccount and SAP Cloud Identity Services
- Identity service entitlement, application plan
- Destination service entitlement, lite plan
- Node.js and npm
- Cloud Foundry CLI
- Cloud Foundry MultiApps CLI plugin
- Cloud MTA Build Tool (MBT)

## Project Structure

```text
demo-pp-ias/
├── approuter/
│   ├── webapp/
│   │   ├── index.html
│   │   └── app.js
│   ├── package.json
│   ├── package-lock.json
│   └── xs-app.json
├── ias-security.json
├── mta.yaml
├── .gitignore
└── README.md
```

## Deployment

### 1. Configure the Identity Service

The `ias-security.json` file defines the Identity service instance configuration.

Ensure that the `consumed-services` property references the Destination service instance and that the redirect URI matches the Application Router URL.

```json
{
    "display-name": "demo-pp-ias",
    "multi-tenant": false,
    "consumed-services": [
        {
            "service-instance-name": "demo-pp-ias-destination-service"
        }
    ],
    "oauth2-configuration": {
        "redirect-uris": [
            "https://<approuter-host>/login/callback"
        ],
        "token-policy": {
            "access-token-format": "jwt"
        }
    }
}
```

Replace `<approuter-host>` with the actual application hostname. If the route is not yet known, update the redirect URI after deployment.

### 2. Build and Deploy the Application

Log in to Cloud Foundry and select the target organization and space.

From the project root directory, execute:

```bash
cf target
mbt build
cf deploy mta_archives/demo-pp-ias_1.0.0.mtar
```

The MTA deployment creates and binds the following managed service instances:

| Service Instance | Service | Plan |
|---|---|---|
| `demo-pp-ias-auth` | identity | application |
| `demo-pp-ias-destination-service` | destination | lite |

### 3. Verify the Redirect URI

Retrieve the application route:

```bash
cf app demo-pp-ias-approuter
```

If necessary, update the redirect URI in `ias-security.json` and apply the configuration:

```bash
cf update-service demo-pp-ias-auth -c ias-security.json
cf service demo-pp-ias-auth
```

Wait until the service update completes successfully before testing the application.

Use the exact callback URI for your application. IAS wildcard matching rules differ from those of XSUAA.

## Service Binding and Route Configuration

The following settings enable IAS-based access to the Destination service:

| Configuration | Location |
|---|---|
| `consumed-services` | Identity service instance (`ias-security.json`) |
| `credential-type: X509_GENERATED` | Identity service binding (`mta.yaml`) |
| `token-type: [ias]` | Destination service binding (`mta.yaml`) |
| `authenticationType: ias` | Application Router routes (`xs-app.json`) |
| `destinationAuth: ias` | Destination-backed routes (`xs-app.json`) |

The `consumed-services` property must be configured at the Identity service instance level, rather than only in the binding parameters. The resulting IAS binding credentials must contain the consumed-service information required by the Application Router.

## Destination Configuration

The application uses two destinations:

| Destination Name      | Purpose                          |
|-----------------------|----------------------------------|
| `APIM_DemoIAS_UserPP` | User principal propagation       |
| `APIM_DemoIAS_TechPP` | Technical principal propagation  |

The destination URLs and authentication settings depend on the target API and integration scenario.

For direct integration with an IAS-protected API, configure the required application dependency in SAP Cloud Identity Services. The consumer application must be authorized to consume the API exposed by the provider application.

Typical authentication approaches are:

| Principal Type | Authentication Approach                                                    |
|----------------|----------------------------------------------------------------------------|
| User           | OAuth 2.0 JWT bearer token exchange or IAS dependency-based token exchange |
| Technical      | OAuth 2.0 Client Credentials                                               |

For dependency-based client credentials requests, the resource parameter identifies the provider through the dependency name, for example:

```text
urn:sap:identity:application:provider:name:identity-api
```

Configure the appropriate OAuth client authentication method (client secret or mTLS) according to the available IAS credentials.

Refer to the corresponding chapter of the book for detailed destination configurations and security requirements.

## Usage

1. Open the application URL in a web browser.
2. Authenticate using your business user credentials.
3. Enter the API resource path, for example, `CurrentPrincipal`.
4. Execute the API call in either the User Principal Propagation or Technical Principal Propagation panel.
5. Review the HTTP status code and API response.

When calling the Identity API provided by `demo-identity-ias`, the response can be used to verify the identity and type of the authenticated principal in the backend application.

## Troubleshooting

### Missing consumed-services in the IAS binding

If the Application Router fails to start with the following error:

```text
Route specifies destinationAuth: ias but IAS binding does not define any consumed-services
```

Verify that `consumed-services` is defined in `ias-security.json` and that the Identity service instance has been updated successfully.

If necessary, recreate the Identity service binding and restage the application. Check the generated binding credentials using:

```bash
cf env demo-pp-ias-approuter
```

Do not share private keys, client secrets, or other sensitive binding credentials.

### Redirect URI mismatch

If IAS rejects the OpenID Connect request because of a redirect URI mismatch, inspect the `redirect_uri` parameter in the authorization request using the browser's developer tools. Register the exact URI in `ias-security.json` and update the Identity service instance.

## Book Reference

This application accompanies the book *SAP APIs*, particularly Chapter 13, which demonstrates API integration between SAP BTP applications using XSUAA or IAS and AMS.

Chapter-specific configurations and additional demonstration artifacts are available in the corresponding chapter folders of this repository.

## Disclaimer

This application is intended for educational and demonstration purposes. It is not designed for productive use.

Do not store client secrets, passwords, API keys, or private keys in the source code repository.

## Author

Kevin Wang  
ST Consultancy B.V.  
https://www.st-consultancy.com