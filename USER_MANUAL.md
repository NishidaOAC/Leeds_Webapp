# AeroAssist Portal — User Manual

Welcome to the **AeroAssist Portal** (LeedsAeroSpace Payment & Supplier Compliance Management System). This manual provides step-by-step instructions for every role and module in the application.

---

## Table of Contents

1. [Getting Started & Sign In](#1-getting-started--sign-in)
2. [Navigation & Interface Overview](#2-navigation--interface-overview)
3. [User Roles & Access Matrix](#3-user-roles--access-matrix)
4. [Dashboards](#4-dashboards)
5. [Supplier Onboarding & Compliance (Quality Module)](#5-supplier-onboarding--compliance-quality-module)
6. [Creating a Payment Request (Proforma Invoice)](#6-creating-a-payment-request-proforma-invoice)
7. [Payment Approval Workflows](#7-payment-approval-workflows)
8. [Viewing, Editing & Inspecting Invoices](#8-viewing-editing--inspecting-invoices)
9. [Customer Management](#9-customer-management)
10. [Reports & Excel Export](#10-reports--excel-export)
11. [Administration: Users, Roles & Teams](#11-administration-users-roles--teams)
12. [Notifications & Email Alerts](#12-notifications--email-alerts)
13. [Troubleshooting & FAQ](#13-troubleshooting--faq)

---

## 1. Getting Started & Sign In

### Signing In
1. Open the AeroAssist Portal in your web browser.
2. Enter your **Username** (Employee Number) and **Password**.
   - Click the eye icon on the password field to toggle password visibility.
3. *(Optional)* Check **Remember Me** to keep your session convenient on trusted devices.
4. Click **Sign In**.

### Forgot Password
1. On the Sign-In screen, click **Forgot Password?**.
2. Enter your **Employee Number** and click **Request Reset**.
3. Your password reset request is routed to your manager/administrator for approval and reset.

### Signing Out
- Click the **Sign Out** button in the top-right corner of the navigation bar at any time to end your session safely.

---

## 2. Navigation & Interface Overview

- **Left Sidebar**: Displays only the modules available to your assigned role. Click the hamburger menu icon (`☰`) in the top-left header to collapse or expand the sidebar.
- **Top Navigation Bar**:
  - **Portal Badge**: Displays `AERO ASSIST PORTAL`.
  - **Notifications Bell**: Shows your unread notification count; click to view recent alerts or mark all as read.
  - **Profile Card**: Displays your initials, full name, and active role badge.
  - **Sign Out**: Logs you out of the portal.

---

## 3. User Roles & Access Matrix

Access across the portal is controlled by your assigned role:

| Module / Menu Item | Sales Executive | KAM | Manager | Accountant | Quality Admin | Admin / Super Admin |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Dashboard** | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| **Onboard Supplier** | — | — | — | — | ✅ | — |
| **Supplier Directory** | ✅ | ✅ | ✅ | — | ✅ | ✅ |
| **New Payment** | ✅ | ✅ | ✅ | — | — | ✅ |
| **Payments** | ✅ | ✅ | ✅ | ✅ | — | ✅ |
| **Customer** | — | ✅ | — | — | — | ✅ |
| **Reports** | ✅ | ✅ | ✅ | ✅ | — | ✅ |
| **Users** | — | — | ✅ | — | — | ✅ |
| **Teams** | — | — | ✅ | — | — | ✅ |
| **Roles** | — | — | — | — | — | ✅ |

---

## 4. Dashboards

Depending on your role, the **Dashboard** (`/dashboard`) automatically displays the console relevant to your responsibilities:

### Quality Super Administrator — Supplier Compliance Console
- **KPI Summary Cards**:
  - **Expired Certifications**: Count of suppliers whose validity date has passed.
  - **Expiring Soon (< 7 Days)**: Suppliers approaching expiration within 7 days.
  - **Total Portfolio Actions**: Active compliance items requiring attention.
- **Compliance Table**: Lists each supplier profile, approval type badge, expiry timeline (days left or `EXPIRED`), risk status, and a **Process Renewal** button to update compliance records.

### Super Administrator — Payment Approval Matrix
Provides a real-time matrix view of all active payment workflows separated by payment method:
- **Wire Transfer Table**: Tracks **Entry #**, **Customer** (or `To Stock`), **Attempt** (revision count), and checkmarks (`✓` / `✗` / `-`) across **SP** (Generated), **KAM**, **AM**, and **Slip** (Bank Slip Issued).
- **Credit Card Table**: Tracks **Entry #**, **Customer**, **Attempt**, and progress across **INITIATED**, **AM APPROVED**, and **COMPLETED** (`CARD PAYMENT SUCCESS`).
- Click any **Entry #** link to open the full invoice inspection view.

---

## 5. Supplier Onboarding & Compliance (Quality Module)

Only qualified suppliers appear in the Payment Request supplier selector.

### Onboarding a New Supplier (`Onboard Supplier`)
Available to **QualityAdmin**. Uses a 3-step guided wizard:

#### Step 1: Profile
1. Enter the **Supplier Legal Name** and **Supplier Email**.
2. Under **Quality Assessment Selection**, choose either:
   - **Certified Supplier** (automatically sets Approval Type to `LONG_TERM`), or
   - **Non-Certified Supplier**.
3. Click **Continue**.

#### Step 2: Compliance
1. Review the **Approval Type** banner at the top:
   - **Certified Supplier** → `LONG_TERM`
   - **Non-Certified Supplier** (standard) → `ONE_TIME`
   - **Non-Certified Supplier** with **Rare Case: No Supplier Audit Form** toggled on → `CONDITIONAL`
2. Set the **Expiry Date**.
   - If **Non-Certified**, also enter **Target PO Number** and **PO Issue Date**.
3. Upload the **Supplier Audit Form** (SAF) *(unless Rare Case is selected)*.
4. Depending on assessment type:
   - **Certified Suppliers**: Under *Aviation & Quality Certifications*, select a certification type and upload the certificate file. Supported accreditation types:
     - `FAA AC 00-56 B ACCREDITED`
     - `AFRA ACCREDITED`
     - `AIRLINE`
     - `REPAIR STATION/AMO`
     - `OEM OR THEIR AUTHORIZED DISTRIBUTOR`
     - `ISO/AS/EN`
     - Click **Add Certification** to attach multiple certificates.
   - **Non-Certified Suppliers**:
     - Add any **Additional Support Documents** (e.g., *One-time approval Letter*) with a description and file.
     - Complete **Trade References** (Company Name, Contact Email, Phone, Responses). Click **Add Trade Reference** to add up to 4 references.
5. Click **Review**.

#### Step 3: Final Review
1. Verify Supplier Identity, Compliance Path, and the **Document & Evidence Checklist**.
2. Click **Submit Request** to save the supplier.

### Managing Suppliers (`Supplier Directory`)
- Use the search bar (**Search by Identity...**) to filter suppliers.
- View each supplier's **Registry ID**, **Approval Logic**, **Validity Date** (highlighted when nearing expiry), and **Certifications**.
- **Actions**:
  - **View Documents** *(Eye icon)*: Opens the Supplier Master Management page showing full metadata, accreditations, trade references, and uploaded documents.
  - **Send Renewal Email** *(Envelope icon — QualityAdmin)*: Previews the formatted renewal notice email and dispatches it to the supplier via SMTP.
  - **Edit Supplier** *(Pencil icon — QualityAdmin)*: Opens the 3-step wizard pre-filled to update documents or extend expiry dates.
  - **Delete Supplier** *(Trash icon — QualityAdmin)*: Removes the supplier record.

---

## 6. Creating a Payment Request (Proforma Invoice)

Available to **Sales Executive**, **KAM**, **Manager**, and **Admin** via **New Payment** in the sidebar.

1. **Entry No**: Automatically generated in sequence (e.g., `E-010`).
2. **Supplier**: Start typing to search the list of qualified suppliers and select the matching supplier from the dropdown.
3. **Supplier Details**:
   - **Supplier Invoice #** (Supplier SO#)
   - **Our PO #** *(Required)*
   - **Supplier Currency**: Select `USD ($)` or `AED (د.إ)`
   - **Supplier Price** *(Required)*
4. **Purpose** *(Required — Multi-select)*:
   - Select **Stock**, **Customer**, or both.
   - If **Customer** is selected, the **Customer Details** fields appear:
     - Search and select an existing **Customer** (or click **ADD NEW CUSTOMER** if not found).
     - Enter **Customer PO #**, **Our Customer SO #**, **Customer Currency** (`USD` / `AED`), and **Customer PO Value**.
5. **Payment Mode**: Select **Wire Transfer** or **Credit Card**.
6. **Assign Reviewer**: The assignment dropdown adapts to your role and payment mode:
   - **Sales Executive**: Select **Key Account Manager** *(Wire Transfer)* or **Authorize Manager** *(Credit Card)*.
   - **KAM**: Select **Manager**.
   - **Manager**: Select **Accountant** *(Wire Transfer)* or **Key Account Manager** *(Credit Card)*.
7. **Notes**: Add any payment instructions or special remarks.
8. **Supporting Documents**:
   - Optionally enter a **Document Remarks / Title** (e.g., *Supplier Proforma Invoice*, *Quote #123*).
   - Drag & drop a file into the upload zone or click **Browse Files** (`PDF`, `JPEG`, `PNG`, `TXT` up to `10 MB`).
   - Use **Full View**, **Open in Tab**, **Download**, or **Remove File** to verify your attachment before submitting.
   - Click **ADD ANOTHER DOCUMENT** to attach multiple files.
9. Click **SAVE DOCUMENT**. The invoice is saved, assigned to the selected reviewer, and email + in-app notifications are dispatched automatically.

---

## 7. Payment Approval Workflows

Open **Payments** from the sidebar to access your role-specific queue tabs.

### Wire Transfer Workflow
```mermaid
flowchart LR
    A["Sales Executive Creates<br/>(GENERATED)"] --> B["KAM Reviews"]
    B -->|Approve + Select AM| C["KAM VERIFIED"]
    B -->|Reject| R1["KAM REJECTED"]
    C --> D["Manager (AM) Reviews"]
    D -->|Approve + Select Accountant| E["AM VERIFIED"]
    D -->|Reject| R2["AM REJECTED"]
    E --> F["Accountant Uploads Wire Slip"]
    F --> G["BANK SLIP ISSUED<br/>(Completed)"]
    R1 -->|Maker Updates| A
    R2 -->|Maker Updates| A
```

### Credit Card Workflow
```mermaid
flowchart LR
    A["Creator Submits<br/>(INITIATED)"] --> B["Manager (AM) Reviews"]
    B -->|Approve + Select KAM| C["AM APPROVED"]
    B -->|Decline| R1["AM DECLINED"]
    C --> D["KAM Attaches Card Receipt"]
    D --> E["CARD PAYMENT SUCCESS<br/>(Completed)"]
    R1 -->|Maker Updates| A
```

### Role Queue Tabs (`Payments`)
- **Sales Executive**: `GENERATED` | `COMPLETED` | `REJECTED` | `ALL`
- **KAM**: `GENERATED` | `COMPLETED` | `AM REJECTED` | `ALL`
- **Manager**: `VERIFIED` *(awaiting AM)* | `MANAGER` *(AM Verified / AM Rejected)* | `WAITING` *(at KAM stage)* | `COMPLETED` | `REJECTED` | `ALL`
- **Accountant**: `VERIFIED` *(AM Verified)* | `COMPLETED` | `ALL`
- **Admin / Super Administrator**: `COMPLETED` | `ALL`

### Approving or Rejecting an Invoice
1. Click **Approve** or **Reject** in the **Manage** column (or inside the Invoice Detail view).
2. In the **Change Status** / **Reject Invoice** dialog:
   - Enter any **Notes** or remarks.
   - Select the next assignee when approving (e.g., **Authorizer Manager**, **Accountant**, or **Key Account Manager**).
3. Click **Yes** to confirm.

### Handling an Unavailable KAM (Manager Only)
If a Wire Transfer invoice is stuck at `GENERATED` and the assigned KAM is unavailable:
1. Open the **WAITING** tab under **Payments**.
2. Click **KAM Unavailable** on the invoice row.
3. Choose one of three options and click **Confirm**:
   - **Approve myself**: Moves the invoice forward directly under Manager review.
   - **Assign to another KAM**: Reassigns the invoice to an available KAM.
   - **Reject myself**: Rejects the invoice back to the maker with remarks.

### Attaching a Wire Slip or Card Receipt
- **Accountant (Wire Transfer)**: On an `AM VERIFIED` invoice, click **Wireslip** (or **ATTACH WIRE SLIP** inside the invoice view), upload the bank receipt (`PDF`, `DOC`, `DOCX`, `JPG`, `PNG`, `TXT` up to `10 MB`), add optional remarks, and click **Save**. The status changes to `BANK SLIP ISSUED`. Use **Edit Wireslip** if a replacement file is needed.
- **KAM (Credit Card)**: On an `AM APPROVED` invoice, click **Attach** (or **ATTACH CARD RECEIPT**), upload the receipt, and click **Save**. The status changes to `CARD PAYMENT SUCCESS`.

---

## 8. Viewing, Editing & Inspecting Invoices

### Inspecting Full Invoice Details
Click any row in **Payment Records** (or any Entry # in the Matrix Dashboard) to open the **Proforma Invoice** detail page:
- **Invoice Overview**: Three cards displaying **Supplier Details**, **Transaction Details** (Purpose, Payment Mode, Notes), and **Customer Details** *(when applicable)*.
- **Approval Actions**: Quick buttons to Approve, Reject, Attach Wire Slip, or Attach Card Receipt directly from the detail view.
- **Uploaded Documents & Wire Slip**:
  - Switch between tabs for each uploaded document and the attached **Wire Slip**.
  - **Full View**: Opens the document in an expanded full-screen inspection modal (`Esc` or `×` to close).
  - **Open in Tab**: Opens the file in a separate browser tab.
  - **Download**: Downloads the document directly to your computer.
- **Audit Trail & Status History**: Chronological log of every status transition, revision number (`v1`, `v2`, ...), remarks, and timestamp. Use the search box to filter status history.

### Updating or Deleting an Invoice
- Makers (and Team Leads / Admins) see **Update** and **Delete** buttons on invoices in editable or rejected states (`GENERATED`, `INITIATED`, `KAM REJECTED`, `AM REJECTED`, `AM DECLINED`, etc.).
- Clicking **Update** opens the edit form so you can correct fields, replace attachments, and resubmit. Each resubmission increments the invoice revision counter (`v2`, `v3`, etc.).

---

## 9. Customer Management

Available to **KAM** and **Admin** via **Customer** in the sidebar.

- **Search**: Filter customers by company name, contact person, or email.
- **Add Customer**: Create a new customer profile with Basic Information (Customer Name, Code, Contact Person, Email, Phone, Website) and Address Information. You can also add customers inline during payment creation by clicking **ADD NEW CUSTOMER**.
- **Actions** on each customer row:
  - **View Details** *(Eye icon)*: Inspect full customer contact and address information.
  - **Edit Customer** *(Pencil icon)*: Update customer details.
  - **Delete Customer** *(Trash icon)*: Remove the customer record.

---

## 10. Reports & Excel Export

Available to **Sales Executive**, **KAM**, **Manager**, **Accountant**, and **Admin** via **Reports** in the sidebar.

1. Use any combination of filters across the two filter rows:
   - **Invoice No.** (search by Entry/PI number)
   - **Team Wise**
   - **Added By**
   - **Status** (`All Status`, `Generated`, `KAM Verified`, `KAM Rejected`, `AM Verified`, `AM Rejected`, `Bank Slip Issued`, `Card Payment Success`)
   - **Date Range** (Start Date – End Date)
2. Click **Export Excel** to download a formatted `.xlsx` spreadsheet containing 22 columns:
   - `PI NO`, `PO NO`, `Supplier`, `Invoice NO`, `Amount`, `Purpose`, `Customer`, `Customer SoNo`, `Customer PoNo`, `Customer Price`, `Payment Mode`, `Status`, `Added By`, `Sales Person`, `KAM`, `AM`, `Accountant`, `Created Date`, `Updated Date`, `Attachments`, `Wire Slip`, and `Notes`.

---

## 11. Administration: Users, Roles & Teams

### Users (`Admin`, `Manager`)
- View all users with Employee Number, Email, Role, and status.
- Search by name, email, or employee number.
- Create/edit user accounts and handle **Reset Password** requests.

### Roles (`Admin`)
- View and configure roles, abbreviations, permission levels (**Power**), descriptions, and see user counts per role.

### Teams (`Admin`, `Manager`)
- Create and manage organizational teams, assign **Team Leaders** and **Team Members**, and filter team activity in reports.

---

## 12. Notifications & Email Alerts

- **In-App Notifications**: Click the bell icon in the top navigation bar to view paginated alerts (new payment requests, approvals, rejections, wire slip uploads). Unread notifications are highlighted and counted on the bell badge; click **Mark all as read** to clear unread indicators.
- **Email Notifications**: The system automatically sends formatted HTML emails (with Proforma Invoice details and S3 attachments attached) to the assigned reviewer and configured finance CC addresses whenever an invoice is created, updated, approved, rejected, or completed, as well as supplier compliance renewal reminders.

---

## 13. Troubleshooting & FAQ

- **Why doesn't a supplier appear in the New Payment dropdown?**
  - Only suppliers onboarded and active in the **Supplier Onboarding / Compliance** module appear in the qualified supplier list. Contact a **QualityAdmin** to onboard or renew the supplier.
- **My invoice disappeared from my default tab after I approved it.**
  - Once an invoice moves to the next stage (e.g., from `GENERATED` to `KAM VERIFIED`), it moves out of your pending action queue. Check the **COMPLETED** or **ALL** tab (or **Reports**) to track it.
- **What file types and sizes are allowed for uploads?**
  - Payment documents support `PDF`, `JPEG`, `JPG`, `PNG`, and `TXT` up to `10 MB` (wire slips / bank receipts also accept `DOC` / `DOCX` up to `10 MB`).
- **A document preview doesn't show properly inside the small frame.**
  - Click **Full View** for a full-screen inspection modal, **Open in Tab** to open it natively in your browser, or **Download** to save a local copy.
