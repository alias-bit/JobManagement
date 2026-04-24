# Homework Management System - Design Spec

## Context

Build a React + Vite homework/job management system based on the requirements document and prototype. The system provides a dashboard to view, filter, and manage jobs with step-based workflows (upload, rename, notify, review). The project starts from scratch with no existing code.

## Tech Stack

- **React 18** + **Vite** (compatible version)
- **MUI v5** (Material UI, light theme)
- **React Router v6** (page routing)
- **Vitest** + **@testing-library/react** (unit testing)
- **Mock data** (plain JSON, no MSW)

## Project Structure

```
src/
├── main.jsx                  # Entry point
├── App.jsx                   # Router config + layout
├── theme.js                  # MUI theme (light, with reference colors)
├── data/
│   └── mockJobs.js           # Mock job data
├── context/
│   └── JobContext.jsx         # Job state (Context + useReducer)
├── components/
│   ├── Navbar.jsx             # Top navigation bar
│   ├── JobFilter.jsx          # Filter area (date + type)
│   ├── JobList.jsx            # Job list
│   ├── JobCard.jsx            # Single job card
│   ├── JobDetail.jsx          # Job detail / step area
│   ├── StepItem.jsx           # Single step item
│   └── FileUploadDialog.jsx   # File upload / rename dialog
├── pages/
│   ├── Dashboard.jsx          # Dashboard (placeholder)
│   ├── JobRecords.jsx         # Job records main page (left-right split)
│   └── User.jsx               # User page (placeholder)
└── __tests__/
    ├── JobList.test.jsx       # Test page rendering
    ├── JobFilter.test.jsx     # Test filtering
    └── FileUpload.test.jsx    # Test upload/rename buttons
```

## Page Layout & Components

### Global Layout (App.jsx)
- Fixed top `Navbar` (~64px) using MUI `AppBar` + `Toolbar`
- Below navbar: route-rendered page content

### Navbar
- Left: Logo text
- Right: three nav links — Dashboard / Job Records / User
- Active link highlighted via React Router `NavLink`

### JobRecords Page (core page, left-right split)
- **Top**: Filter area (StartDate + EndDate date pickers + New Job button)
- **Below, left-right split** (MUI Grid or Box + flex):
  - **Left (~40%)**: Job Type dropdown filter + scrollable JobList
  - **Right (~60%)**: JobDetail for selected job

### JobCard (list item)
- Displays: Job Name, Job ID, Started, Completed, Steps progress bar, Status badge (Completed=green, Running=blue)

### JobDetail (right panel)
- Top: Job name + status + Runtime info
- Below: 4 steps (StepItem):
  1. Upload File (with upload button)
  2. Rename File (with rename button)
  3. Send Notification
  4. Wait for Review
- Each step: status icon + step name + status text

### FileUploadDialog
- MUI `Dialog` triggered by Upload/Rename buttons
- Upload mode: file selection + confirm
- Rename mode: text input for new filename + confirm

### Dashboard / User Pages
- Simple placeholder pages with title only

## Data Model

```js
{
  id: "JID-001",
  jobName: "Data Import Task",
  jobType: "Import",           // "Import" | "Export" | "Transform" | etc.
  started: "2026-04-20 09:00",
  completed: "2026-04-20 10:30",
  status: "Completed",         // "Completed" | "Running"
  stepsCompleted: "4/4",
  runtime: "1h 30m",
  steps: [
    { name: "Upload File", status: "Completed", fileName: "data.csv" },
    { name: "Rename File", status: "Completed", originalName: "upload.csv", renamedName: "data.csv" },
    { name: "Send Notification", status: "Completed" },
    { name: "Wait for Review", status: "Completed" }
  ]
}
```

## State Management (JobContext)

**State:**
- `jobs` — full job list
- `selectedJob` — currently selected job
- `filters` — { startDate, endDate, jobType }

**Actions:**
- `SET_FILTER` — update filter criteria
- `SELECT_JOB` — select a job for detail view
- `UPLOAD_FILE` — update step with uploaded file
- `RENAME_FILE` — update step with renamed file
- `UPDATE_STEP` — generic step status update

## Interactions

### Filtering
- Date filter: compare job `started` against selected date range
- Type filter: match `jobType` field
- JobList updates in real-time as filters change

### File Upload
- Click Upload → Dialog opens → select file → confirm → step status updates to Completed

### File Rename
- Click Rename → Dialog opens → enter new name → confirm → step filename updates

## Responsive Design

- **Large screen (>960px)**: left-right split layout
- **Small screen (≤960px)**: vertical stack, list on top, detail below

## Color Palette (from requirements)

`#001AFF` `#000080` `#101114` `#BF1D1D` `#6331D` `#CFAEB`

Used for: primary buttons, status badges, accents. Base theme is MUI light.

## Unit Tests (minimum 3)

1. **JobList.test.jsx** — verifies page renders correctly with mock data
2. **JobFilter.test.jsx** — verifies filtering updates the displayed job list
3. **FileUpload.test.jsx** — verifies upload and rename buttons are clickable and trigger dialogs

## UI Language

All UI text in English (matching prototype): Dashboard, Job Records, Job Name, etc.
