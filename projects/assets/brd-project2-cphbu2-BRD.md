Loading the `pdf` skill first, then extracting the PDF content into clean Markdown.
Reading the PDF content from the located file, then converting it into clean, structured Markdown.
# Business Requirements Document (BRD)
*(Functional Requirement Specification)*

## Client
Public Services Delivery Division, Office of the Prime Minister

## Prepared By
Digital Service Transformation Division, Department of Digital Transformation, GovTech

## BRD Identifier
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
The purpose of this **Function Requirement Specification (FRS)** document is to present a detailed description of the **functional requirements** for the **Customer Relationship Management (CRM)** system for the **Public Services Delivery Division, Prime Minister’s Office (PMO)**. It explains the intended capabilities, appearance, and interactions with users in detail for software developers.

### 1.2 Definitions
| Abbreviation | Meaning |
|---|---|
| CRM | Customer Relationship Management |
| PMO | Prime Minister’s Office |
| FRS | Functional Requirement Specification |
| PSDD | Public Services Delivery Division |

### 1.3 Application Details
| Item | Value |
|---|---|
| Department Name | Public Service Delivery Division |
| Agency Name | Prime Minister’s Office |
| System Name | 1199 CRM |

---

## 2. Background

### 2.1 Background
The Public Services Delivery Division under the Prime Minister’s Office (PMO) is responsible for spearheading initiatives relating to public service delivery and carry out process streamlining to improve public service delivery and reduce turn-around time.

The **1199 Call Center** is the crucial first point of contact for all citizens seeking assistance with **G2C services**. As the primary support channel, its efficiency directly impacts public satisfaction and the overall success of government service delivery. While the center has implemented a robust telephone system, operational effectiveness can be enhanced through strategic deployment of a comprehensive **CRM** system. A well-designed CRM will contribute to improved agent productivity, enhanced citizen service, and a more responsive and effective service delivery model.

### 2.2 Scope of Assignment
1. Development of a Customer Relationship Management system  
2. Migration of the data

### 2.3 Objectives of Assignment
1. Bring about operational efficiency by improving data collection and entry  
2. Improve coordination between agents and supervisor  
3. Enable data-driven decision making

### 2.4 Current State
The current state of recording data is depicted in the document figure (not reproduced here).

### 2.5 Desired Future State
A comprehensive web application system with a centralized database that ensures:
- data quality and information processing,
- improved data sharing among agents,
- real-time access to accurate data, information, FAQ, etc.,
- improved collaboration,
- optimized citizen interactions for improved service delivery and efficiency.

---

## 3. Functional Requirement Development

To achieve the objectives, a CRM should be developed with the following functional requirements.

### 3.1 User Authentication and Role Based Access Control

#### 3.1.1 General Description
This module verifies a user’s identity to ensure only authorized individuals can access the system, and manages user permissions based on their assigned roles so individuals only access data and functionalities relevant to responsibilities.

#### 3.1.1 Functional Requirements
1. **Secure Login**: Users must securely log in using provided credentials or **National Digital Identity (NDI)**.
2. **User Management**: Administrators must be able to create, modify, or delete users.
3. **Role Management**: Administrators must be able to create, modify, or delete roles.
4. **Permission Management**: System must support assigning/modifying permissions per role (e.g., create/read/update/delete) and associate roles with one or more permissions.
5. **Role Assignment**: System administrator must be able to assign users a role.

#### 3.1.2 RBAC Matrix
The following table shows the role-based control matrix.

| Role | Module | Permission / Actions Allowed | Restricted / Not Allowed |
|---|---|---|---|
| Supervisor / Chief | Tasks | Can enter and assign tasks to agents | — |
| Supervisor / Chief | Information | Can enter information | — |
| Supervisor / Chief | FAQ | Can enter FAQ | — |
| Agent | Dashboard | View dashboard | — |
| Agent | Call Activities | Can enter call details; View call details; Edit calls attended by agent; Can escalate calls to other agents | Cannot edit other agent call details |
| Agent | Email | Can view emails assigned to agent; Reply email; Can escalate / assign emails to other agents | Cannot view emails assigned to other agents |
| Agent | Tasks | Can view tasks assigned; Can escalate / assign assigned tasks to other agents | Cannot view tasks assigned to other agents’ email/visibility scope (as stated) |
| Agent | Information | Can view information | View only |
| Agent | API | Can search status of application for G2C services | — |
| ICS | Tasks | View tasks assigned to ICS | View only |

---

### 3.2 Master Data Management

#### 3.2.1 General Description
Master data management ensures accurate and centralized creation and usage of master data across the system, enabling data consistency and accuracy for reporting and data dissemination.

#### 3.2.1 Functional Requirements
1. The system must allow authorized users (with correct privileges) to create and update data records.
2. The system must allow deactivation/archiving of records **without permanent deletion**, preserving historical integrity and archived record access.
3. The system must allow definition of hierarchies within master data entities (e.g., parent-child categories).
4. The system must not allow duplicate records within master data entities.
5. The system must validate data entries, provide error messages for invalid inputs, and alert users of duplicate records.

#### 3.2.2 Process Flow
| Step | Description |
|---|---|
| 1 | Master data is created by an authorized user. |

#### 3.2.3 Input Form

| Field Name | Input Type | Validation | Remark |
|---|---|---|---|
| Code | Text | Required; Unique to a given master data | — |
| Name | Text | Required; Unique to a given master data | — |
| Description | Textarea | Optional | — |

#### 3.2.4 Business Logic
**Trigger:** The master records form is initiated by an authorized user with assigned privileges only.

**Validation**
1. Mandatory fields must be completed before submission.
2. System checks uniqueness of `Code` for the given master.
3. System checks uniqueness of `Name` for the given master.

**Error Handling and Traceability**
1. Missing required fields: display error and prevent submission.
2. Unique Code and Name:
   - If code exists: display error and prevent submission.
   - If combination of code and name is not unique: display error and prevent submission.
3. Confirmation message displayed upon successful submission.

---

### 3.3 Dashboard

#### 3.3.1 General Description
A dashboard provides summary views of different datasets using data visualization. Implementation-time discussion is required for final visuals and graphics, but basic features must include:

1. Dashboard for call agents with visual indicators for unresolved cases.
2. Notifications of tasks.
3. Supervisor/administrator dashboard providing an overview and overall statistics.

A sample dashboard is referenced in the document.

---

### 3.4 Call Monitoring

#### 3.4.1 General Description
The current Avaya system lacks critical call monitoring functionality, limiting the ability of a supervisor to effectively monitor and evaluate an agent’s performance. Without call monitoring, performance becomes subjective and unreliable, making it difficult to identify and rectify service issues.

Therefore, the Avaya system should include the feature of **call monitoring**.

---

### 3.5 Call Activities

#### 3.5.1 General Description
The call activities module integrates with the current business phone system, **Avaya**, offering:

1. **Customer Interaction Management**: Search and view citizen history (previous calls, issues, resolutions) for a holistic view of each citizen interaction.
2. **Call Logging and Recording**: Automatically record calls and identify the agent who answers them; capturing agent and citizen consent where required.
3. **Detailed Call Records**: Comprehensive record of each call including:
   - timestamps,
   - call duration,
   - caller phone numbers,
   - call dispositions (e.g., query category/subcategories, resolution status such as resolved, unresolved, transferred, etc.)
   - for analysis and improvement.

#### 3.5.2 Process Flow

**Pre-condition**
1. The Avaya telephony system must be integrated to the CRM.

**Call Activity**
1. An agent answers a phone call.
2. Record the call activity and the query of the citizen.

**Functionality and Features**
1. Search results show the **last 10 call details** or calls from the **last 7 days**, whichever is more.
2. Include filters for agents to narrow down results by:
   - citizens,
   - issue type,
   - call status (e.g., resolved, unresolved, pending, escalated).
3. Unresolved calls:
   - display them in a list with details enabling call-back,
   - include an **assign button** to delegate/reassign to another agent/supervisor based on expertise/availability.
4. Assignment/delegation/reassignment notifications:
   - receiving agent and original agent are notified on every status change.
5. Notifications and reminders for unresolved calls for certain duration (duration determined by supervisor).

#### 3.5.3 Input Form

**Input form logic is divided into two types:**

1. **Record caller details and queries**
2. **Search caller records**

**Form 1: Caller Records**

| Field Name | Input Type | Validation | Remark |
|---|---|---|---|
| Phone No | Integer | Auto filled with caller number (from Avaya system) | — |
| Time Timestamp | Auto filled | Auto filled with caller time (from Avaya system) | — |
| Gender | Dropdown | Required; pull from masters | — |
| Query Category | Dropdown | Required; pull from masters | — |
| Query Type | Dropdown | Required; pull from masters | — |
| Remarks | Text area | Optional | — |
| Status | Dropdown | Required; pull from masters | — |

**Form 2: Search Caller Records**

| Field Name | Input Type | Validation | Remark |
|---|---|---|---|
| Phone No | Integer | Required | — |

#### 3.5.4 Business Logic

**Trigger:** The master records form is initiated by an authorized user with assigned privileges only.

**Validation**
1. Mandatory fields must be completed before submission.
2. Decimal and Integer value:
   - should be positive values,
   - if negative values are entered (even if optional), display error and prevent submission.

---

### 3.6 Email

#### 3.6.1 General Description
To improve communication efficiency and ensure citizen queries are addressed, the CRM integrates the official **Gmail** email within the system.

The division currently relies on Gmail group email functionality (replies cc’d to all members), which has limitations such as unanswered emails. With integration, agents can directly respond to citizen queries through the CRM, ensuring all communications are managed centrally.

CRM-email integration ensures no emails are overlooked, providing real-time visibility into all ongoing correspondence.

#### 3.6.2 Process Flow

**Pre-condition**
1. CRM is integrated with Gmail.

**Email Assignment and Reply**
1. An agent replies to an email assigned via the CRM.

**Functionality and Features**
1. CRM assigns emails received in the official 1199 email in a **round-robin** fashion to agents.
2. Support basic email functionality (e.g., read/unread).
3. Agents can reply to emails via the CRM.
4. CRM captures email records and provides metrics such as response time, unresolved issues, etc.
5. If an agent is on leave, emails must not be assigned to that agent.

#### 3.6.3 Business Logic
- **Email Assignment:** Round-robin assignment to agents.
- If an agent cannot answer the email, the agent can re-assign the email to another agent/supervisor.

---

### 3.7 FAQ

#### 3.7.1 General Description
The CRM incorporates FAQ and noticeboard features to enhance internal communication and knowledge sharing:

1. **FAQ**: Central repository of frequently asked questions accessible to all agents.
   - dynamic content: agents can add/edit FAQs to keep information up-to-date.
2. **Noticeboard**: Virtual noticeboard where supervisors can post announcements, updates, and relevant information.
   - can integrate with other relevant systems.
3. **Search functionality**: FAQ and noticeboard support robust search to quickly find information.

#### 3.7.2 Process Flow
**Adding an FAQ**
1. An authorized user can add FAQ questions and answers.

**Functionality and Features**
1. FAQ has a search feature.

#### 3.7.3 Input Form

| Field Name | Input Type | Validation | Remark |
|---|---|---|---|
| Question | Text area | Required | — |
| Answer | Text area | Required | — |

#### 3.7.4 Business Logic
**Trigger:** Form initiated by an authorized user with assigned privileges only.

**Validation**
1. System ensures mandatory fields are completed before submission.

**Error Handling and Traceability**
1. Missing required fields: display error and prevent submission.

---

### 3.8 Information

#### 3.8.1 General Description
To improve call center services, the CRM includes a noticeboard for key information to call agents with:

1. **Noticeboard**: Virtual noticeboard where supervisors post important announcements, updates, and information.
2. **Integration with GovTech Helpdesk** via API:
   - two-way communication:
     - CRM pulls information of various government systems from helpdesk,
     - CRM informs helpdesk about issues citizens are facing.
3. **Search functionality**: robust search for quickly finding information.

#### 3.8.2 Process Flow

**Predefined process**
1. All information communicated between CRM and helpdesk via API.

**Adding an Information**
1. An authorized user can add information.

**Functionality and Features**
1. Supervisor/agent-added information is visible to all, or (if assigned) to the specific agent via the noticeboard.
2. Noticeboard displays messages from GovTech helpdesk.
3. CRM allows posting in a way that notifies GovTech helpdesk via API.
4. Information supports search.

#### 3.8.3 Input Form

| Field Name | Input Type | Validation | Remark |
|---|---|---|---|
| Information | Text area | Required | — |

#### 3.8.4 Business Logic
**Trigger:** Form initiated by an authorized user with assigned privileges only.

**Validation**
1. System ensures mandatory fields are completed before submission.

**Error Handling and Traceability**
1. Missing required fields: display error and prevent submission.

---

### 3.9 Tasks

#### 3.9.1 General Description
Task feature streamlines task assignment to agents. CRM-based allocation documents task details including:
- task description,
- deadlines,
- priority levels,
- and other relevant information.

This reduces risk of miscommunication, forgotten instructions, or omitted tasks due to high call volume. CRM also supports task tracking for progress monitoring and reporting requirements.

#### 3.9.2 Process Flow

**Adding and Assigning a task**
1. An authorized user adds a task and assigns it to an agent/supervisor.

**Functionality and Features**
1. Assigned task appears on the agent’s noticeboard.
2. Agent can re-assign the task (escalate) to another agent/supervisor.
3. Timestamp tracking across task execution statuses for reporting.

#### 3.9.3 Input Form

| Field Name | Input Type | Validation | Remark |
|---|---|---|---|
| Task | Text area | Required | — |
| Assign | Dropdown | Required; pull from user list | — |

#### 3.9.4 Business Logic
**Trigger:** Form initiated by an authorized user with assigned privileges only.

**Validation**
1. Mandatory fields must be completed before submission.

**Error Handling and Traceability**
1. Missing required fields: display error and prevent submission.

---

### 3.10 Agent Attendance

#### 3.10.1 General Description
Agent attendance tracks agents who are on leave, and excludes them from being assigned tasks, emails, calls, etc., during leave days.

#### 3.10.2 Process Flow

**Adding leave information**
1. Authorized user/supervisor marks the dates for which the agent will be on leave.

**Functionality and Features**
1. Emails, tasks, calls, etc. must not be assigned to an agent on leave.
2. Ensures no unanswered emails and prevents assignment during leave.

#### 3.10.3 Input Form

| Field Name | Input Type | Validation | Remark |
|---|---|---|---|
| From Date | Date | Required | — |
| To Date | Date | Required | — |
| Agent | Dropdown | Required; pull from user list | — |

#### 3.10.4 Business Logic
**Trigger:** Form initiated by an authorized user with assigned privileges only.

**Validation**
1. Mandatory fields must be completed before submission.

**Error Handling and Traceability**
1. Missing required fields: display error and prevent submission.

---

### 3.11 G2C Application Tracking

#### 3.11.1 General Description
G2C application tracking enables agents to view G2C application status directly within the CRM.

Currently, agents must log into the G2C application via NDI to track applications, which is time-consuming and disruptive. By integrating G2C application status via API into the CRM, agents can assist callers with inquiries and improve service delivery.

#### 3.11.2 Process Flow

**Pre-condition**
1. APIs from various agencies are integrated with the CRM.

**Features and Functionality**
1. Agents can search application status (and related info) for G2C services via the CRM.

#### 3.11.3 Input Form

| Field Name | Input Type | Validation | Remark |
|---|---|---|---|
| Application No | Text | Required | — |

#### 3.11.4 Business Logic
**Trigger:** Form initiated by an authorized user with assigned privileges only.

**Validation**
1. Mandatory fields must be completed before submission.

**Error Handling and Traceability**
1. Missing required fields: display error and prevent submission.

---

### 3.12 Notification and Audit Trails

#### 3.12.1 General Description
This module verifies user identity and manages user permissions based on assigned roles so users access only relevant data and functionalities.

#### Functional Requirements
1. **Audit Trails**: log all user activities, including but not limited to:
   - permission changes,
   - authentication events,
   - failed login attempts,
   - unauthorized access attempts.
2. **Notifications**:
   - notify users of tasks, assignments, etc.,
   - notify administrators of suspicious activities.

---

### 3.13 Reports

#### 3.13.1 General Description
Reports support generation and analysis in formats such as Excel. Custom reports are generated based on user-defined parameters; requirements may evolve during development.

Identified report types:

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
Minimize disruption to day-to-day business operations by migrating all relevant existing data into the new system while ensuring:
- data integrity,
- consistency,
- accuracy.

### 4.2 Scope
The data migration process includes:
1. Data maintained currently, including spreadsheets and other records.

### 4.3 Migration Methodologies
1. Employ **ELT (Extract, Transform, Load)** processes to transfer data efficiently.
2. Retain data accuracy and integrity after migration.

### 4.4 Validation and Testing
Thorough testing and validation ensure completeness and accuracy of migrated data, including:
1. Reconciliation between existing data and new systems to ensure consistency.
2. Verification and sign-off by key stakeholders.

---

## 5. Proposed Solution Architecture

The proposed CRM solution architecture is **web-based**, following a **client-server model**.

### Client Layer (Front-End)
- Represents the user interface accessed through a web browser.
- Can be developed using various JavaScript and CSS frameworks.

### Server Layer (Back-End)
- Handles business logic and processes client requests.
- Interacts with the database.
- Can be developed using any technology as prescribed by GovTech.

### Data Layer
- Stores and manages all application data.

### Infrastructure Layer
- Application can be housed in the **Government Data Center (GDC)**.
- Provides access to services such as:
  - load balancer,
  - backup,
  - recovery.

### Integration Layer
- **API Gateway**: intermediary to route client requests to appropriate services.

---

## 6. Time Schedule

| Phase | Activity | Duration | Start Date | End Date |
|---|---|---|---|---|
| 1. Planning | Project Kickoff | — | — | — |
| 1. Planning | Requirements Finalization | — | — | — |
| 1. Planning | High-Level Design | — | — | — |
| 1. Planning | Project Plan Approval | — | — | — |
| 2. System Design | Detailed Design Documentation | — | — | — |
| 2. System Design | Design Review and Approval | — | — | — |
| 3. Development | Setup Development Environment | — | — | — |
| 3. Development | Module Development | — | — | — |
| 3. Development | Integration with NDI | — | — | — |
| 3. Development | Email Server (SMTP) Integration | — | — | — |
| 3. Development | Unit Testing | — | — | — |
| 4. Testing | System Testing | — | — | — |
| 4. Testing | User Acceptance Testing (UAT) | — | — | — |
| 4. Testing | Bug Fixes | — | — | — |
| 5. Deployment | Production Deployment | — | — | — |
| 5. Deployment | Training | — | — | — |
| 5. Deployment | Documentation | — | — | — |
| 6. Post-Deployment | Project Closure | — | — | — |
| 6. Post-Deployment | Post-Deployment Support | — | — | — |

*(Document lists a schedule table; specific durations and dates are not provided.)*

---

## 7. Prototype
Prototype is referenced as **attached as email**.

---

## 8. Business Requirements Document (BRD) Sign-Off

### Sign-Off Template

| Field | Value |
|---|---|
| Date | [Date] |
| Project Name | [Project Name] |

#### Document Overview
Provide a brief summary of the BRD, including purpose and key objectives. Include critical assumptions or constraints highlighted in the document.

#### Stakeholder Review and Approval
Stakeholders review the Business Requirements Document and approve by signing below. Signature confirms agreement with documented requirements and authorization to proceed.

| Stakeholder Name | Role | Signature | Date | Comments (if any) |
|---|---|---|---|---|
| [Name] | [Role] | [Signature] | [MM/DD/YYYY] | [Comments or feedback] |
| [Name] | [Role] | [Signature] | [MM/DD/YYYY] | [Comments or feedback] |
| [Name] | [Role] | [Signature] | [MM/DD/YYYY] | [Comments or feedback] |

#### Additional Notes
- Any additional comments or considerations can be noted here.
- Include a section for addressing unresolved issues or action items.

**Notes:**  
[Additional notes or comments]

#### Final Approval
The undersigned approve the Business Requirements Document and agree to proceed with the project as specified.

| Name | Role | Signature | Date |
|---|---|---|---|
| [Name] | [Role] | [Signature] | [MM/DD/YYYY] |
| [Name] | [Role] | [Signature] | [MM/DD/YYYY] |
| [Name] | [Role] | [Signature] | [MM/DD/YYYY] |

This template ensures stakeholders have the opportunity to review and approve the document so the project can proceed based on agreed-upon requirements.