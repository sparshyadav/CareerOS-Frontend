# CareerOS Frontend

## 1. Frontend Overview
CareerOS Frontend is the user-facing interface for the job application tracker. It will allow users to sign in, add job applications, switch between list and kanban views, view job details, manage notes, follow-up reminders, and eventually interact with AI-powered features such as job extraction and email drafting.

The current frontend is initialized with Vite and React and will be expanded into a full feature-driven application.

## 2. Tech Stack
- React
- Vite
- Tailwind CSS
- ESLint
- JavaScript / JSX

## 3. Folder Structure
```text
src/
  App.css
  App.jsx
  index.css
  main.jsx
  assets/
  components/
  features/
```

## 4. Project Architecture
The frontend is structured to support a modular, feature-based growth path:
- App entry point loads the main application shell
- Components hold shared UI elements
- Features contain domain-specific screens and logic
- Assets store static files such as images and icons

## 5. Feature-Based Architecture Explanation
As the application grows, the UI will be organized around features such as:
- authentication
- dashboard
- job tracking
- job details
- notes and reminders
- referrals
- AI tools

This keeps the codebase easier to maintain and scale.

## 6. Shared Components Structure
Shared components will include:
- buttons
- cards
- modals
- form inputs
- loaders
- tables and list views
- status badges

## 7. Routing Structure
Routing will be introduced as the app expands. Planned route groups include:
- /login
- /signup
- /dashboard
- /jobs
- /jobs/:id
- /notes
- /reminders
- /referrals
- /ai-tools

## 8. State Management (Redux)
State management is planned for the growing application. As the product adds more interactive flows such as job filters, kanban drag-and-drop, and dashboard analytics, a centralized state layer will help manage app-wide state cleanly.

## 9. API Layer
The frontend will eventually communicate with the backend through a dedicated API layer for:
- authentication
- jobs
- notes
- follow-ups
- referrals
- AI operations

## 10. Folder Responsibilities
- components/: reusable UI building blocks
- features/: feature-specific screens and logic
- assets/: static resources
- App.jsx: root application component
- main.jsx: app bootstrap

## 11. Reusable Components
Reusable UI elements will include:
- form fields
- page containers
- empty states
- tables
- action menus
- filters
- modal dialogs

## 12. Global Hooks
Global hooks will be introduced for shared behavior such as:
- authentication state
- API request handling
- local storage access
- notifications and toasts

## 13. Utilities
Utilities will support reusable logic for:
- formatting dates
- handling API responses
- validation helpers
- local storage helpers
- string transformations

## 14. Constants
Shared constants will include:
- application status values
- UI labels
- route paths
- filter options
- API endpoints

## 15. Validations
Client-side validation will be used for:
- login and signup forms
- job creation and editing forms
- reminder inputs
- required fields and date selection

## 16. Environment Variables
The frontend will eventually use environment variables for:
- API base URL
- Google auth configuration
- feature flags

## 17. Installation
```bash
cd CareerOS-Frontend
npm install
```

## 18. Available Scripts
```bash
npm run dev
npm run build
npm run lint
npm run preview
```

## 19. Build Process
The app is built with Vite and can be compiled using:
```bash
npm run build
```

## 20. Production Build
A production build creates optimized static assets for deployment.

## 21. Naming Conventions
Planned naming conventions include:
- component names in PascalCase
- hooks in camelCase with use prefix
- feature folders in lowercase or feature-based naming
- constants in uppercase or structured object form

## 22. Coding Standards
The project should follow consistent coding practices:
- clear component responsibilities
- reusable logic extracted into hooks or utilities
- readable prop naming
- small, focused components
- maintainable folder structure

## 23. Styling Guide
Tailwind CSS will be used for styling. UI components should stay consistent in spacing, typography, and color usage across the application.

## 24. Error Handling
The frontend will include:
- form validation feedback
- API error handling
- friendly empty states
- fallback UI for failed requests

## 25. Performance Optimizations
Planned performance improvements include:
- lazy loading for routes and heavy sections
- optimized list rendering for job tables and kanban cards
- memoization where appropriate
- reduced unnecessary re-renders

## 26. Future Features
Planned future frontend features include:
- AI-powered job extraction flow
- follow-up email drafting UI
- resume match analysis experience
- advanced kanban interactions
- dashboard analytics visuals
- drag-and-drop job status movement
- dark mode and personalization options
