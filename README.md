# HR Workflow Designer

A visual workflow builder that allows HR admins to design, configure, and simulate internal workflows such as onboarding, approvals, and automated actions using a node-based interface.

---

## Features

* Drag-and-drop workflow canvas using React Flow
* Five node types: Start, Task, Approval, Automated Step, End
* Dynamic node configuration panel based on node type
* Real-time connection and deletion of nodes and edges
* Mock API integration for automation actions and workflow simulation
* Workflow simulation panel with execution logs and JSON serialization
* Scalable state management using Zustand

---

## Tech Stack

* React (Vite)
* React Flow
* Zustand
* JavaScript

---

## Architecture

The application is designed with a clean and modular architecture:

* components/ → UI and node components
* nodes/ → reusable node definitions
* hooks/ → encapsulated logic (automations, simulation)
* store/ → centralized workflow state using Zustand
* api/ → mock API layer
* utils/ → configuration and constants

The system separates canvas rendering, node logic, and API interactions to ensure scalability and maintainability.

---

## How to Run

npm install
npm run dev

---

## Design Decisions

* Used modular node components to allow easy addition of new node types
* Centralized state using Zustand to maintain consistency across canvas and forms
* Implemented mock APIs to simulate backend behavior without adding unnecessary complexity
* Prioritized functionality, extensibility, and architecture over UI perfection due to time constraints

---

## Completed Scope

* Workflow canvas with drag-and-drop nodes
* Node connection and deletion
* Node configuration panel
* Automation selection via mock API
* Workflow simulation with execution logs

---

## Future Improvements

* Workflow validation and error highlighting
* Undo/Redo functionality
* Backend persistence for workflows
* Improved UI/UX and accessibility

---
