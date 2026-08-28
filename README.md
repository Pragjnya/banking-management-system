# Banking Management System

A role-based banking management application implementing a Maker-Checker workflow for secure fund transfers.

## Features

### Maker
- View and manage beneficiaries
- Create fund transfer requests
- Transfer amount validation based on transaction limit
- View personal transfer history
- Track transfer status

### Checker
- View pending transfer requests
- Approve transfers within approval limits
- Reject transfers with a mandatory rejection reason
- Cannot approve or reject their own transfers
- View personal approval and rejection history

### Admin
- View complete system audit history
- Track activities performed by all users

## Audit Trail

The system records important user actions, including:

- Transfer creation
- Transfer approval
- Transfer rejection

Each audit record stores the user, action type, entity, status, remarks, and related transfer information.

## Roles

The application currently uses predefined users and roles instead of implementing full authentication.

- ADMIN
- MAKER
- CHECKER

The frontend simulates login by allowing a user to select their predefined account.

## Business Rules

- Only Makers can create transfers.
- A Maker cannot exceed their transaction limit.
- Only Checkers can approve or reject transfers.
- A Checker cannot approve a transfer above their approval limit.
- A user cannot approve or reject their own transfer.
- Only pending transfers can be approved or rejected.
- A rejection reason is mandatory.
- All important transfer actions are recorded in the audit trail.

## Technology Stack

### Backend
- Java 17
- Spring Boot
- Spring Data JPA
- Hibernate
- MySQL
- Maven

### Frontend
- HTML
- CSS
- JavaScript

## API Base URL

`http://localhost:8085`

## Current API Modules

### Beneficiaries
- Create beneficiary
- Get beneficiaries by user

### Transfers
- Create transfer
- Get pending transfers
- Approve transfer
- Reject transfer

### Audit
- Get complete audit history
- Get user-specific audit history

## Project Structure

```text
banking-management-system/
├── src/
│   └── main/
│       ├── java/
│       │   └── com/banking/management/
│       └── resources/
│           └── application.properties
├── frontend/
│   ├── index.html
│   ├── css/
│   │   └── style.css
│   └── js/
│       ├── api.js
│       ├── app.js
│       ├── maker.js
│       ├── checker.js
│       └── admin.js
├── pom.xml
└── README.md