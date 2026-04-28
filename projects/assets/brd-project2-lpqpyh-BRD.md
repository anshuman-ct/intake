Loading the `pdf` skill, then extracting the PDF content into structured Markdown.
Extracting text from the PDF and converting it into structured Markdown.
# BUSINESS REQUIREMENT DOCUMENT (FUNCTIONAL REQUIREMENT SPECIFICATION)
## Client
**Public Services Delivery Division, Office of the Prime Minister**

## Prepared By
**Digital Service Transformation Division, Department of Digital Transformation, GovTech**

## BRD
**1199 Citizen Services, PSDD**

---

## Table of Contents
1. Introduction  
   1.1 Purpose  
   1.2 Definitions  
   1.3 Application Details  
2. Background  
   2.1 Background  
   2.2 Scope of Assignment  
   2.3 Objectives of Assignment  
   2.4 Current State  
   2.5 Desired Future State  
3. Functional Requirement Development  
   3.1 User Authentication and Role Based Access Control  
   3.2 Master Data Management  
   3.3 Dashboard  
   3.4 Call Monitoring  
   3.5 Call Activities  
   3.6 Email  
   3.7 FAQ  
   3.8 Information  
   3.9 Tasks  
   3.10 Agent Attendance  
   3.11 G2C Application Tracking  
   3.12 Notification and Audit Trails  
   3.13 Reports  
4. Data Migration Scope  
   4.1 Objective  
   4.2 Scope  
   4.3 Migration Methodologies  
   4.4 Validation and Testing  
5. Proposed Solution Architecture  
6. Time Schedule  
7. Prototype  
8. Business Requirements Document (BRD) Sign-Off  

---

## 1. Introduction

### 1.1 Purpose
The purpose of this Function Requirement Specification (FRS) document is to present a detailed description of the functional requirements for the **Customer Relationship Management (CRM)** system for the **Public Services Delivery Division, Prime Minister’s Office (PMO)**. It explains intended capabilities, appearance, and interactions with users in detail for software developers.

### 1.2 Definitions
| Term | Meaning |
|---|---|
| CRM | Customer Relationship Management |
| PMO | Prime Minister’s Office |
| FRS | Functional Requirement Specification |
| PSDD | Public Services Delivery Division |

### 1.3 Application Details
| Department Name | Agency Name | System Name |
|---|---|---|
| Public Service Delivery Division | Prime Minister’s Office | 1199 CRM |

---

## 2. Background

### 2.1 Background
The Public Services Delivery Division under the Prime Minister’s Office (PMO) is responsible for spearheading initiatives related to public service delivery and carrying out process streamlining to improve public service delivery and reduce turnaround time.

The **1199 Call Center** is the crucial first point of contact for all citizens seeking assistance with **G2C services**. Its efficiency impacts public satisfaction and overall success of government service delivery. While the center has implemented a robust telephone system, operational effectiveness can be enhanced through a comprehensive **Customer Relationship Management (CRM)** system. A well-designed CRM supports improved agent productivity, enhanced citizen service, and a more responsive and effective service delivery model.

### 2.2 Scope of Assignment
The scope includes:
1. Development of a **Customer Relationship Management**
2. **Migration** of the data

### 2.3 Objectives of Assignment
Objectives:
1. Bring about operational efficiency by improving data collection and entry
2. Improve coordination between agents and supervisor
3. Enable data-driven decision making

### 2.4 Current State
The current state of recording data is depicted in the document (figure shown in the BRD).

### 2.5 Desired Future State
A comprehensive web application system with a centralized database that ensures:
- Data quality and information processing
- Improved data sharing among agents
- Real-time access to accurate data, information, and FAQ
- Enhanced collaboration and optimized citizen interactions for improved service delivery and efficiency

---

## 3. Functional Requirement Development

To achieve the objectives, the CRM will be developed with the following functional requirements.

---

## 3.1 User Authentication and Role Based Access Control

### 3.1.1 General Description
This module verifies a user’s identity to ensure only authorized individuals access the system. It manages permissions based on assigned roles so individuals can access only relevant data and functionalities.

Functional requirements:
1. **Secure Login**: Users must securely log in using the given credentials logged in the system or **National Digital Identity (NDI)**.
2. **User Management**: Administrators can create, modify, or delete users.
3. **Role Management**: Administrators can create, modify, or delete roles.
4. **Permission Management**: Administrators can assign or modify permissions for each role (create, read, update, delete). Roles can be associated with one or more permissions.
5. **Role Assignment**: System administrator can assign users a role.

### 3.1.2 RBAC Matrix
The following table shows role-based control matrix.

| Role | Modules / Permissions Restricted Actions |
|---|---|
| **Supervisor / Chief** | **Tasks**: Can enter and assign tasks to agents. <br> **Information**: Can enter information. <br> **FAQ**: Can enter FAQ. <br> **Dashboard**: View dashboard. <br> **Call Activities**: Can enter call details; view call details; edit calls attended by agent; can escalate calls to other agents; cannot edit other agent call details. <br> **Email**: Can view emails assigned to agent; reply email; can escalate/assign emails to other agents; cannot view emails assigned to other agents. <br> **Tasks (escalation/assignment)**: Can view tasks assigned; can escalate/assign assigned tasks to other agents; cannot view emails assigned to other agents. <br> **Information**: Can view information (view only). <br> **API**: Can search status of application for G2C services. <br> **ICS Tasks**: View tasks assigned to ICS (view only). |
| **Agent** | **Dashboard**: View dashboard. <br> **Call Activities**: Can enter call details; view call details; edit calls attended by agent; can escalate calls to other agents; cannot edit other agent call details. <br> **Email**: Can view emails assigned to agent; reply email; can escalate/assign emails to other agents; cannot view emails assigned to other agents. <br> **Tasks**: Can view tasks assigned; can escalate/assign assigned tasks to other agents; cannot view emails assigned to other agents. <br> **Information**: Can view information (view only). <br> **API**: Can search status of application for G2C services (capability shown for API; restricted actions not further specified). <br> **ICS Tasks**: View tasks assigned to ICS (view only). |

---

## 3.2 Master Data Management

### 3.2.1 General Description
Master data management ensures:
- Accurate and centralized creation and usage of master data across the system
- Data consistency and accuracy for reporting and data dissemination

Functional requirements:
1. The system must allow authorized users with correct privileges to create and update data records.
2. The system must allow deactivation or archiving of records without permanent deletion to preserve historical data integrity and access to archived records.
3. The system must allow definition of hierarchies within master data entities (e.g., parent-child relationship between categories).
4. The system must not allow duplicate records within master data entities.
5. The system must validate data entries, provide error messages for invalid inputs, and alert users of duplicate records.

### 3.2.2 Process Flow (Process Steps)
1. The master data is created by an authorized user.

### 3.2.3 Input Form
| Field Name | Input Type | Validation | Remark |
|---|---|---|---|
| Code | Text | Required; Unique to a given master data |  |
| Name | Text | Required; Unique to a given master data |  |
| Description | Textarea | Optional |  |

### 3.2.4 Business Logic

#### Trigger
- Form entry by an authorized user with assigned privileges only.

#### Validation
1. **Mandatory Fields**: Ensure all mandatory fields are completed before submission.
2. **Unique Code**: System checks uniqueness of `Code` for a given master.
3. **Unique Name**: System checks uniqueness of `Name` for a given master.

#### Error Handling and Traceability
1. Missing required fields: display error message and prevent submission.
2. Duplicate code/name:
   - If code exists: display error and prevent submission.
   - If code and name combination is not unique: display error and prevent submission.
3. Confirmation message upon successful submission.

---

## 3.3 Dashboard

### 3.3.1 General Description
A dashboard provides a summary of different datasets with data visualization. The information and graphics of the dashboard are to be discussed during implementation. Basic features and functionalities include:

1. Provide call agents with dashboard featuring visual indicators for unresolved cases.
2. Notifications of tasks.
3. Supervisor/administrator dashboard overview and overall statistics.

A sample dashboard is shown in the BRD.

---

## 3.4 Call Monitoring

### 3.4.1 General Description
The current Avaya system lacks critical call monitoring functionality, limiting a supervisor’s ability to monitor and evaluate an agent’s performance. Without call monitoring, performance evaluation becomes subjective and unreliable, hindering identification and rectification of service issues.

Therefore, the Avaya system should include the feature of **call monitoring**.

---

## 3.5 Call Activities

### 3.5.1 General Description
The call activities module integrates with the current business phone system (**Avaya**) and provides key functionalities:

1. **Customer Interaction Management**: Search and view citizen history, including previous calls, issues, and resolutions for a holistic view of each citizen interaction.
2. **Call Logging and Recording**: Automatically record calls and identify the agent who answers them, capturing agent and citizen consent where required.
3. **Detailed Call Records**: Maintain comprehensive records capturing:
   - Timestamps
   - Call duration
   - Caller phone numbers
   - Call dispositions (e.g., query category, subcategories, resolution status like resolved, unresolved, transferred, etc.)
   This supports analytics and service improvement.

### 3.5.2 Process Flow

#### Process Steps for Recording Call Activities
**Pre-condition**
1. The Avaya telephony system must be integrated with the CRM.

**Call Activity**
1. An agent answers a phone call.
2. Record the call activity and the query of the citizen.

#### Functionality and Features
1. Search results show the last **10** call details or calls from the last **7 days**, whichever is more.
2. Provide filters for agents by:
   - citizens
   - issue type
   - call status (e.g., resolved, unresolved, pending, escalated)
3. Unresolved calls:
   - CRM displays them in a list with details allowing agents to call the citizen back.
   - An **assign** button allows delegation/reassignment of the call to another agent/supervisor based on expertise or availability.
4. Notifications:
   - When a call is assigned/delegated/reassigned, both the receiving agent and original agents are notified at every status update.
5. Notifications and reminders:
   - Unresolved call reminders are triggered when unresolved for a certain duration determined by the supervisor.

### 3.5.3 Input Form

The input form logic is divided into two types:

1. **Record caller details and queries**
2. **Search caller records**

| Field Name | Input Type | Validation | Remark |
|---|---|---|---|
| Phone No | Integer | Auto filled with caller number from Avaya system |  |
| Time Timestamp | Timestamp | Auto filled with caller time from Avaya system |  |
| Gender | Dropdown | Required; pull from masters |  |
| Query Category | Dropdown | Required; pull from masters |  |
| Query Type | Dropdown | Required; pull from masters |  |
| Remarks | Text Area | Optional |  |
| Status | Dropdown | Required; pull from masters |  |
| (Search) Phone No | Integer | Required |  |

### 3.5.4 Business Logic

#### Trigger
- Master-records form entry initiated by an authorized user with assigned privileges only.

#### Validation
1. Mandatory fields must be completed before submission.

#### Error Handling and Traceability
1. Missing required fields: show error and prevent submission.
2. Decimal and integer values:
   - values should be positive
   - if negative values are entered (even if optional), show error and prevent submission.

---

## 3.6 Email

### 3.6.1 General Description
The CRM integrates the official **Gmail** email within the system to improve communication and ensure citizen queries are addressed.

Current approach:
- Reliance on Gmail group email functionality where replies are CC’d to all members.
- Limitation: some emails may go unanswered.

Proposed approach:
- Enable agents to respond directly to citizen queries through the CRM, with communications managed centrally.
- Provide real-time visibility into ongoing correspondences and ensure emails are not overlooked.

### 3.6.2 Process Flow

**Pre-condition**
1. The CRM must be integrated with Gmail.

**Email Assignment and Reply**
1. An agent replies to an email assigned via the CRM.

#### Functionality and Features
1. The CRM assigns the received official 1199 email to agents using a **round-robin** fashion.
2. Provide basic email functionalities (e.g., read/unread).
3. Agents can reply to emails via the CRM.
4. CRM must capture records of emails to provide metrics such as:
   - response time
   - unresolved issues
   - (as stated in the document)
5. If an agent is on leave, the email must not be assigned to that agent.

### 3.6.3 Business Logic

| Category | Description |
|---|---|
| Logic | Email assignment to agents in round-robin manner. If the agent cannot answer, the agent can re-assign the email to another agent/supervisor. |

---

## 3.7 FAQ

### 3.7.1 General Description
To enhance internal communication and knowledge sharing among agents, the CRM includes:

1. **FAQ**: Central repository of frequently asked questions accessible to all agents.
   - Dynamic: agents can add and edit FAQs to keep information up-to-date.
2. **Noticeboard**: Virtual noticeboard where supervisors can post important announcements, updates, and relevant information.
   - Can be integrated with other relevant systems to ensure seamless information flow.
3. **Search functionality**: Robust search for FAQ and noticeboard content to enable quick access.

### 3.7.2 Process Flow

Process steps:
1. Adding an FAQ:
   - An authorized user can add FAQ questions and answers.

Functionality and features:
1. FAQ should include a search feature.

### 3.7.3 Input Form
| Field Name | Input Type | Validation | Remark |
|---|---|---|---|
| Question | Text area | Required |  |
| Answer | Text area | Required |  |

### 3.7.4 Business Logic
- **Trigger**: Form initiated by an authorized user with assigned privileges only.
- **Validation**: Mandatory fields must be completed before submission.
- **Error Handling and Traceability**:
  - Missing required fields: show error and prevent submission.

---

## 3.8 Information

### 3.8.1 General Description
To improve call center services, the CRM provides a noticeboard for key information to call agents. Features include:

1. **Noticeboard**:
   - Supervisors post important announcements, updates, and relevant information.
   - Feature can be integrated with other systems for seamless information flow.
2. **Integration with GovTech Helpdesk**:
   - Noticeboard integrated with GovTech Helpdesk via an API.
   - Two-way communication:
     - CRM pulls information from helpdesk
     - CRM informs helpdesk of issues faced by citizens
3. **Search functionality**:
   - Robust search enabling agents to quickly find information.

### 3.8.2 Process Flow

#### Predefined Process
1. Information communicated between CRM and helpdesk via an API.

#### Adding an Information
1. An authorized user can add information.

#### Functionality and Features
1. Information added by supervisor/agent is visible to all, or to a specific agent if assigned.
2. Noticeboard displays messages from GovTech helpdesk.
3. Provision to post in CRM and notify GovTech Helpdesk via API.
4. Information includes a search feature.

### 3.8.3 Input Form
| Field Name | Input Type | Validation | Remark |
|---|---|---|---|
| Information | Text area | Required |  |

### 3.8.4 Business Logic
- **Trigger**: Form initiated by an authorized user with assigned privileges only.
- **Validation**: Mandatory fields must be completed before submission.
- **Error Handling and Traceability**:
  - Missing required fields: show error and prevent submission.

---

## 3.9 Tasks

### 3.9.1 General Description
The task feature streamlines task assignment to agents. Using the CRM for task allocation ensures comprehensive documentation including:
- task descriptions
- deadlines
- priority levels
- and other relevant information

Benefits:
- reduces miscommunication
- prevents forgotten instructions or omissions due to high call volume
- provides task tracking for monitoring progress and reporting requirements

### 3.9.2 Process Flow

Process steps:
1. Adding and assigning a task:
   - An authorized user adds a task and assigns it to an agent/supervisor.

Functionality and features:
1. Assigned tasks display on the agent’s noticeboard.
2. Agents can re-assign/escalate tasks to another agent/supervisor.
3. Timestamping of different task execution statuses to support reporting.

### 3.9.3 Input Form
| Field Name | Input Type | Validation | Remark |
|---|---|---|---|
| Task | Text area | Required |  |
| Assign | Dropdown | Required; pull from user list |  |

### 3.9.4 Business Logic
- **Trigger**: Form initiated by an authorized user with assigned privileges only.
- **Validation**: Mandatory fields must be completed before submission.
- **Error Handling and Traceability**:
  - Missing required fields: show error and prevent submission.

---

## 3.10 Agent Attendance

### 3.10.1 General Description
Agent attendance tracks agents that are on leave. This ensures the CRM excludes agents from being assigned:
- tasks
- emails
- calls
for the days they are on leave.

### 3.10.2 Process Flow

Process steps:
1. Adding leave information:
   - An authorized user/supervisor marks the dates for which an agent will be on leave.

Functionality and features:
1. When an agent is on leave, emails/tasks/calls are not assigned to the agent on leave to ensure no unanswered items.

### 3.10.3 Input Form
| Field Name | Input Type | Validation | Remark |
|---|---|---|---|
| From Date | Date | Required |  |
| To Date | Date | Required |  |
| Agent | Dropdown | Required; pull from user list |  |

### 3.10.4 Business Logic
- **Trigger**: Form initiated by an authorized user with assigned privileges only.
- **Validation**: Mandatory fields must be completed before submission.
- **Error Handling and Traceability**:
  - Missing required fields: show error and prevent submission.

---

## 3.11 G2C Application Tracking

### 3.11.1 General Description
This tracking feature empowers agents by providing direct access to **G2C application status** within the CRM.

Current process:
- Agents must log in to the G2C application via NDI to track applications, which is time-consuming and disrupts workflow.

Proposed solution:
- Integrate G2C application status via API into CRM so agents can assist callers with inquiries and improve service delivery to citizens.

### 3.11.2 Process Flow

Process steps:
**Pre-condition**
1. APIs from various agencies are integrated with the CRM.

Features and functionality:
1. Agent can search via CRM to find application status (and related info) for G2C services.

### 3.11.3 Input Form
| Field Name | Input Type | Validation | Remark |
|---|---|---|---|
| Application No | Text | Required |  |

### 3.11.4 Business Logic
- **Trigger**: Form initiated by an authorized user with assigned privileges only.
- **Validation**: Mandatory fields must be completed before submission.
- **Error Handling and Traceability**:
  - Missing required fields: show error and prevent submission.

---

## 3.12 Notification and Audit Trails

### 3.12.1 General Description
This module ensures authorized access by identity verification and role-based permissions.

Functional requirements:
1. **Audit Trails**:
   - Log all user activities, including but not limited to:
     - permission changes
     - authentication events
     - failed login attempts
     - unauthorized access attempts
2. **Notifications**:
   - Notify users of tasks and assignments.
   - Notify administrators of suspicious activities.

---

## 3.13 Reports

### 3.13.1 General Description
Reports enable generation and analysis, and information dissemination via formats such as **Excel**. The document indicates a list of identified reports, but also states that this feature will allow custom reports based on user-defined parameters; a comprehensive list cannot be finalized upfront because report requirements will evolve during development.

Identified reports:

1. **Overview and Statistics**
   - Parameters:
     - Dzongkhag
     - From Date
     - To Date
     - Query Category
     - Sub Categories
     - Agent
     - Turnaround time
     - Status

2. **Report Generation**
   - Parameters:
     - Dzongkhag
     - From Date
     - To Date
     - Query Category
     - Subcategories
     - Status

3. **Agent Performance Reports**
   - Parameters:
     - Agent
     - Response Time
     - Resolution Rates
     - Number of calls
     - Status

---

## 4. Data Migration Scope

### 4.1 Objective
To ensure minimal disruption of day-to-day business operations, all relevant existing data must be migrated into the new system while guaranteeing:
- data integrity
- consistency
- accuracy

### 4.2 Scope
Data migration includes:
1. Data currently maintained, including spreadsheets and other records.

### 4.3 Migration Methodologies
1. Employ **ELT (Extract, Transform, Load)** processes to transfer data efficiently.
2. Retain data accuracy and integrity after migration.

### 4.4 Validation and Testing
Thorough testing and validation ensure completeness and accuracy of migrated data, including:
1. Reconciliation between data and new systems to ensure consistency.
2. Verification and sign-off by key stakeholders.

---

## 5. Proposed Solution Architecture
The proposed CRM solution architecture is a **web-based client-server model**.

### Client Layer (Front-End)
- User interface (UI), accessed via a web browser
- Can be developed using various JavaScript and CSS frameworks

### Server Layer (Back-End)
- Handles business logic and processes client requests
- Interacts with the database
- Implemented using any technology as prescribed by GovTech

### Data Layer
- Stores and manages all data required by the application

### Infrastructure Layer
- Application can be housed in the **Government Data Center (GDC)**
- Provides access to services such as:
  - load balancer
  - backup
  - recovery

### Integration Layer
- **API Gateway**:
  - Intermediary to route client requests to the appropriate service

---

## 6. Time Schedule
| Phase | Activity | Duration | Start Date | End Date |
|---|---|---:|---|---|
| 1. Planning | Project Kickoff; Requirements Finalization; High-Level Design; Project Plan Approval |  |  |  |
| 2. System Design | Detailed Design Documentation; Design Review and Approval |  |  |  |
| 3. Development | Setup Development Environment; Module Development; Integration with NDI; Email Server (SMTP); Integration; Unit Testing |  |  |  |
| 4. Testing | System Testing; User Acceptance Testing (UAT); Bug Fixes |  |  |  |
| 5. Deployment | Production Deployment; Training; Documentation |  |  |  |
| 6. Post-Deployment | Project Closure; Post-Deployment Support |  |  |  |

---

## 7. Prototype
Attached as email.

---

## 8. Business Requirements Document (BRD) Sign-Off

- Date: `[Date]`
- Project Name: `[Project Name]`

### Document Overview
Provide a brief summary of the BRD, including purpose and key objectives. Include any critical assumptions or constraints highlighted in the document.

### Attached BRD
(Reference to the attached BRD)

### Stakeholder Review and Approval
Stakeholders provide approval by signing below, confirming agreement with documented requirements and authorization to proceed.

| Stakeholder Name | Role | Signature | Date | Comments (if any) |
|---|---|---|---|---|
| `[Name]` | `[Role]` | `[Signature]` | `[MM/DD/YYYY]` | `[Comments or feedback]` |
| `[Name]` | `[Role]` | `[Signature]` | `[MM/DD/YYYY]` | `[Comments or feedback]` |
| `[Name]` | `[Role]` | `[Signature]` | `[MM/DD/YYYY]` | `[Comments or feedback]` |

### Additional Notes
- Any additional comments or considerations can be noted here.
- Include a section for addressing unresolved issues or action items.

Notes: `[Additional notes or comments]`

### Final Approval
The undersigned approve the BRD and agree to proceed with the project as specified.

| Name | Role | Signature | Date |
|---|---|---|---|
| `[Name]` | `[Role]` | `[Signature]` | `[MM/DD/YYYY]` |
| `[Name]` | `[Role]` | `[Signature]` | `[MM/DD/YYYY]` |
| `[Name]` | `[Role]` | `[Signature]` | `[MM/DD/YYYY]` |