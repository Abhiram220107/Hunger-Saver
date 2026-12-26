# HUNGRY SAVER — Mobile Application Recreation Master Prompt

You are an expert React Native/Expo + TypeScript mobile application engineer.

I have an existing HUNGRY SAVER web application in this repository. I need you to create a **completely new mobile application from scratch** that recreates the existing website's functionality as closely as possible.

## IMPORTANT OBJECTIVE

Do NOT invent a new product.

Do NOT redesign the business logic.

Do NOT remove existing functionality.

Do NOT change the existing web application.

The existing website is the **source of truth** for:

* Features
* User roles
* Authentication
* Navigation
* Workflows
* Firebase usage
* Firestore data
* Forms
* Validation
* Statuses
* Permissions
* Business rules
* Content
* Existing UI/UX behavior

The goal of this phase is:

**WEBSITE → MOBILE APPLICATION**

The mobile application should behave like the existing website, but the interface must be properly adapted for Android/iOS touchscreens.

---

# STEP 1 — STUDY THE EXISTING WEBSITE FIRST

Before writing mobile code, inspect the entire existing web project.

Do NOT immediately start generating screens.

First analyze:

1. Project structure
2. package.json
3. All routes
4. All pages
5. All components
6. Authentication implementation
7. Firebase configuration
8. Firestore usage
9. Firebase Storage usage
10. User roles
11. Role-based access
12. Firestore collections
13. Firestore document structures
14. Forms
15. Form validation
16. CRUD operations
17. Request/donation workflows
18. Status transitions
19. Location functionality
20. Notifications
21. Admin functionality
22. Dashboard functionality
23. Profile functionality
24. Settings
25. Error handling
26. Loading states
27. Empty states
28. Responsive behavior
29. Assets
30. Icons
31. Images
32. Existing styling/design system

Create an internal feature inventory before implementation.

Do not assume how something works.

Read the actual source code and determine how it works.

---

# STEP 2 — CREATE A MOBILE IMPLEMENTATION PLAN

After analyzing the website, create:

### A. Screen inventory

For every website page, identify:

* Website route
* Mobile screen name
* Purpose
* User role
* Required data
* Actions
* Firebase collections involved
* Navigation destination

Example:

| Website   | Mobile              | Role | Purpose          |
| --------- | ------------------- | ---- | ---------------- |
| Login     | Login Screen        | All  | Authentication   |
| Register  | Registration Screen | All  | Account creation |
| Dashboard | Home Screen         | User | Main dashboard   |
| Profile   | Profile Screen      | All  | User information |

Do this for EVERY relevant page.

### B. Navigation map

Create a complete mobile navigation structure.

Determine where to use:

* Stack navigation
* Tab navigation
* Drawer navigation
* Modal screens
* Nested navigation

The navigation should be logical for mobile.

### C. Role-based navigation

Identify every role in the existing website.

Each role must see the same functionality available to that role on the website.

Do not expose unauthorized screens.

---

# STEP 3 — MOBILE TECHNOLOGY

Create the mobile application using:

* React Native
* Expo
* TypeScript
* Expo Router
* Firebase
* Firestore
* Firebase Authentication
* Firebase Storage
* AsyncStorage where appropriate

Use a clean, scalable architecture.

Do not use unnecessary libraries.

Before installing a package, check whether it is actually required.

---

# STEP 4 — PROJECT STRUCTURE

Create a professional structure similar to:

app/
_layout.tsx

(auth)/
login.tsx
register.tsx
forgot-password.tsx

(tabs)/
_layout.tsx
index.tsx
requests.tsx
notifications.tsx
profile.tsx

requests/
donations/
volunteers/
initiatives/
admin/
settings/

components/
ui/
forms/
cards/
navigation/
common/

features/
auth/
users/
requests/
donations/
volunteers/
initiatives/
notifications/
admin/

services/
firebase/
auth/
firestore/
storage/
notifications/
location/

hooks/

contexts/

types/

utils/

constants/

assets/

Keep feature-specific business logic out of UI components.

---

# STEP 5 — FIREBASE

The mobile app must use the same backend/data model as the existing website wherever possible.

Inspect the website and reproduce its Firebase integration.

Do NOT create a completely different database schema unless absolutely necessary.

Identify:

* Firebase project configuration
* Authentication providers
* Firestore collections
* Subcollections
* Document fields
* Storage paths
* Security assumptions
* User roles
* Relationships between documents

Create a centralized Firebase configuration.

Use environment variables for sensitive configuration.

Never hardcode private secrets.

---

# STEP 6 — AUTHENTICATION

Recreate the website's authentication functionality.

Implement whatever the existing website supports, such as:

* Login
* Registration
* Logout
* Forgot password
* Password reset
* Email verification
* Persistent authentication
* Role handling
* Authentication state restoration

Authentication behavior should match the website.

Protect authenticated routes.

Protect role-specific routes.

---

# STEP 7 — RECREATE ALL EXISTING FEATURES

The mobile app must contain the functionality already present in the website.

Do not stop after creating the login and dashboard.

Go through the website feature by feature.

For every feature:

1. Identify its purpose.
2. Identify its screens.
3. Identify its Firebase operations.
4. Identify its validation.
5. Identify its permissions.
6. Recreate the workflow on mobile.
7. Test the complete workflow.

---

# STEP 8 — HUNGRY SAVER INITIATIVES

The existing application contains multiple initiatives.

Recreate ALL initiatives that exist in the website.

Do not rename them.

Do not remove them.

Do not invent replacement functionality.

For every initiative:

* Create the appropriate mobile screen.
* Recreate its forms.
* Recreate its cards/lists.
* Recreate its detail pages.
* Recreate its request workflow.
* Recreate its status handling.
* Recreate its Firebase operations.
* Recreate role-specific functionality.

The mobile app must preserve the existing initiative structure.

---

# STEP 9 — FORMS

Every website form must have a mobile equivalent.

Use:

* Native text inputs
* Dropdown/select components
* Date pickers
* Time pickers
* Switches
* Checkboxes
* Radio buttons
* Image upload
* Location selection
* Validation messages

Forms must be comfortable to use on a phone.

Do not simply shrink desktop forms.

---

# STEP 10 — LISTS AND CARDS

Convert website tables into mobile-friendly interfaces.

Desktop table:

Name | Location | Status | Date | Action

Mobile equivalent:

┌─────────────────────────┐
│ Request Name            │
│ Location                │
│ Date                    │
│ Status                  │
│                         │
│ [View] [Action]         │
└─────────────────────────┘

Use:

* Cards
* Sections
* Filters
* Search
* Pull-to-refresh
* Pagination/infinite scroll where appropriate

Preserve all information available on the website.

---

# STEP 11 — LOCATION FEATURES

If the website uses location:

Recreate the functionality for mobile.

Use appropriate Expo/React Native location functionality.

Implement only the location features actually present in the website.

Possible functionality includes:

* Current location
* Location permission
* Map
* Coordinates
* Nearby users
* Nearby requests
* Distance
* Location-based matching

Ask for permissions properly and explain why location is required.

Handle permission denial gracefully.

---

# STEP 12 — IMAGE / FILE UPLOADS

If the website allows image or file uploads:

Implement the equivalent mobile workflow.

Support:

* Camera where appropriate
* Photo library
* File selection where appropriate
* Preview
* Upload progress
* Firebase Storage
* Error handling

Do not break existing Firebase Storage paths unnecessarily.

---

# STEP 13 — NOTIFICATIONS

If notifications exist in the website or are required by its workflow, implement the mobile equivalent.

Use Expo Notifications where appropriate.

Handle:

* Permission request
* Notification token
* Notification registration
* Foreground notifications
* Background/deep-link navigation where appropriate

A notification related to a specific request should open the corresponding mobile screen.

---

# STEP 14 — UI DESIGN

The mobile app should visually feel like the HUNGRY SAVER website.

Reuse the website's:

* Brand identity
* Colors
* Typography style
* Logo
* Icons where appropriate
* Visual hierarchy
* Card style
* Button style
* Status indicators
* Overall design language

However:

DO NOT copy desktop layouts directly.

Adapt them for mobile.

Use:

* Safe areas
* Touch-friendly controls
* Bottom navigation where appropriate
* Mobile headers
* Scrollable content
* Bottom sheets/modals where appropriate
* Responsive dimensions

Minimum touch target should generally be around 44x44 points.

---

# STEP 15 — LOADING / ERROR / EMPTY STATES

Every asynchronous screen must have proper states.

Implement:

### Loading

Skeleton/spinner/loading indicator.

### Empty

Example:

"No requests found."

### Error

Example:

"Something went wrong. Please try again."

### Success

Show appropriate confirmation feedback.

Never leave a screen blank while Firebase is loading.

---

# STEP 16 — OFFLINE / NETWORK HANDLING

Handle network problems gracefully.

The application should:

* Detect failed requests
* Avoid crashing
* Show useful error messages
* Allow retry
* Preserve local authentication state
* Avoid duplicate submissions

Where appropriate, use Firestore's supported offline capabilities.

---

# STEP 17 — SECURITY

Do not put Firebase Admin credentials or private server credentials inside the mobile application.

Review the existing application carefully.

Do not bypass Firebase security rules.

Do not store passwords manually.

Do not expose unauthorized user data.

Implement role checks in the UI AND rely on proper backend/Firebase security.

---

# STEP 18 — PERFORMANCE

Avoid unnecessary:

* Firebase reads
* Firebase listeners
* Re-renders
* Large image loads
* Duplicate API calls

Use:

* FlatList for large lists
* Memoization when actually useful
* Pagination where appropriate
* Image optimization
* Proper cleanup of listeners

---

# STEP 19 — ACCESSIBILITY

Add:

* Accessible labels
* Good contrast
* Readable font sizes
* Proper button labels
* Keyboard handling
* Screen-reader-friendly controls

The application should be usable on both Android and iOS.

---

# STEP 20 — TESTING

After implementing each major feature, test:

### Authentication

* Register
* Login
* Logout
* Password reset
* Invalid credentials
* Persistent login

### Navigation

* Every screen opens
* Back navigation works
* Deep links don't break
* Unauthorized routes are protected

### Firebase

* Create
* Read
* Update
* Delete
* Real-time updates where applicable

### Forms

* Required fields
* Invalid values
* Valid submission
* Duplicate submission
* Network failure

### Roles

Test EVERY role from the website.

### Mobile

Test:

* Android
* Different screen sizes
* Keyboard
* Scrolling
* Orientation assumptions
* Slow network
* No network
* Permission denial

---

# STEP 21 — DO NOT MODIFY THE WEBSITE

The existing web application is the reference implementation.

Do not:

* Delete website files
* Rewrite website code
* Change website behavior
* Rename website collections
* Break existing functionality

Create the mobile application separately.

If you discover something in the website that looks incorrect, document it rather than silently changing the business logic.

---

# STEP 22 — DEVELOPMENT ORDER

Do NOT attempt to generate the entire application in one giant implementation.

Work in milestones.

### Milestone 1

Project setup:

* Expo
* TypeScript
* Expo Router
* Firebase
* Theme
* Folder structure
* Environment configuration

### Milestone 2

Authentication:

* Login
* Register
* Forgot password
* Auth persistence
* Protected routes

### Milestone 3

Core layout:

* Navigation
* Home
* Profile
* Settings
* Notifications

### Milestone 4

Recreate the first major website feature completely.

### Milestone 5

Recreate remaining initiatives/features one by one.

### Milestone 6

Location and maps.

### Milestone 7

Notifications.

### Milestone 8

Admin functionality.

### Milestone 9

Testing and bug fixing.

### Milestone 10

Production polish and Android build.

---

# IMPORTANT AGENT BEHAVIOR

Before making significant changes:

1. Inspect existing code.
2. Understand dependencies.
3. Determine the corresponding mobile behavior.
4. Implement.
5. Run TypeScript checks.
6. Run linting.
7. Run/build the application.
8. Fix errors.
9. Test the affected feature.
10. Only then move to the next feature.

Never pretend a feature is complete if it has not been tested.

If something is unclear from the website code, inspect more source files before making assumptions.

Do not replace existing functionality with placeholders such as:

"Coming soon"

unless that functionality genuinely does not exist in the source application.

---

# FINAL REQUIREMENT

The final mobile application should be a **functional mobile recreation of the existing HUNGRY SAVER website**, not a mockup.

Every important website workflow should have an equivalent mobile workflow.

The mobile application must:

* Start successfully
* Authenticate users
* Persist sessions
* Navigate correctly
* Connect to Firebase
* Read/write the required Firestore data
* Upload files where required
* Respect user roles
* Recreate the existing features
* Handle errors
* Handle loading states
* Work properly on Android
* Be structured cleanly enough for continued development

At the end of each milestone, provide a concise report containing:

1. What you inspected
2. What you implemented
3. Files created/modified
4. Features completed
5. Features remaining
6. Errors encountered
7. Tests performed
8. Exact command to run the application
9. Next recommended milestone

START NOW.

First, **DO NOT WRITE THE MOBILE APPLICATION YET**.

First inspect the existing HUNGRY SAVER web project completely and produce the feature/screen/navigation/Firebase inventory.

After the inventory is complete, begin Milestone 1.
