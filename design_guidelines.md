# Design Guidelines: AI-Powered Health Campaign Management Portal

## Design Approach

**Selected Approach:** Material Design System

**Justification:** This enterprise-grade portal requires a robust design system optimized for data-heavy applications. Material Design provides:
- Comprehensive component patterns for complex dashboards and data tables
- Professional aesthetic suitable for government healthcare applications
- Strong information hierarchy for multi-role user interfaces
- Proven patterns for forms, workflows, and data visualization

**Key Design Principles:**
1. Clarity over decoration - prioritize data readability
2. Consistent patterns across all modules for learnability
3. Progressive disclosure for complex workflows
4. Trustworthy, professional aesthetic for government context

---

## Typography

**Font Family:** 
- Primary: Inter (Google Fonts) for UI elements, forms, tables
- Secondary: Roboto for data-heavy content and metrics

**Hierarchy:**
- Page Titles: text-3xl font-semibold
- Section Headers: text-2xl font-semibold
- Card Titles: text-lg font-medium
- Body Text: text-base font-normal
- Data Labels: text-sm font-medium
- Metrics/Numbers: text-4xl font-bold (dashboard cards)
- Table Headers: text-sm font-semibold uppercase tracking-wide
- Supporting Text: text-sm

---

## Layout System

**Spacing Primitives:** Use Tailwind units of **2, 4, 6, 8, 12, 16** for consistent rhythm
- Component padding: p-4, p-6, p-8
- Section margins: mb-6, mb-8, mb-12
- Card spacing: space-y-4, gap-6
- Form fields: space-y-4
- Dashboard grid gaps: gap-6

**Container Strategy:**
- Main content: max-w-7xl mx-auto px-4 sm:px-6 lg:px-8
- Dashboards: Full-width with constrained inner content
- Forms: max-w-4xl for campaign creation
- Tables: Full-width responsive containers

**Grid Patterns:**
- Dashboard Cards: grid-cols-1 md:grid-cols-2 lg:grid-cols-4 (for 8 metric cards)
- Domain Table: Full-width responsive table with horizontal scroll on mobile
- Campaign Filters: Horizontal layout with gap-4
- Call Queue: Single column list with nested details

---

## Component Library

### Navigation
- **Top Navigation Bar:** Fixed header with portal logo, breadcrumbs, user profile dropdown, notifications icon
- **Sidebar Navigation:** Collapsible sidebar (Desktop: w-64, Mobile: overlay drawer) with 6 main modules: Dashboard, Data Integration, Campaigns, CCE Console, Analytics, Reports
- **Breadcrumbs:** Show hierarchical navigation (Dashboard > Campaigns > Create Campaign)

### Dashboard Elements
- **Metric Cards:** Elevated cards with icon (top-left), large number (center), label (below), subtle trend indicator
- **Domain Status Table:** Striped rows, sortable columns, sticky header, action buttons per row
- **Chart Cards:** Card containers with title bar and embedded Recharts visualizations (bar, pie, line charts)
- **Quick Action Buttons:** Prominent floating action button (bottom-right) for "Create Campaign"

### Data Integration
- **File Upload Zone:** Drag-and-drop area with file type indicators, upload progress bars
- **Data Preview Table:** Paginated table with column mapping interface, validation status indicators
- **Source Selection:** Radio button groups with system logos (HMIS, NCD, UPKSK, etc.)

### Campaign Management
- **Filter Bar:** Horizontal pill-based filters with clear/reset, dropdown selectors for Status, Domain, Type, Analyst
- **Campaign Cards:** Medium-sized cards in grid showing title, domain badge, status badge, key metrics, action buttons
- **Campaign Detail View:** Two-column layout - left: campaign info, timeline, assigned team; right: progress metrics, activity log
- **Workflow Stepper:** Horizontal stepper showing 7 phases (Requisition → Design → Preparation → Execution → Analysis → Reporting → Follow-up)

### Campaign Builder
- **Multi-Step Form:** Vertical stepper on left, form content on right
- **AI Suggestion Panel:** Collapsible side panel with AI-generated insights, explanation cards, confidence scores
- **Question Script Builder:** Dynamic form with add/remove question buttons, question type selectors, preview pane
- **Geography Selector:** Multi-select dropdown with district search, selected items as removable chips
- **Approval Workflow:** Visual status indicators showing Analyst → Program Manager → State Nodal with current step highlighted

### CCE Console
- **Call Queue List:** Card-based list with facility name, campaign type badge, priority indicator, script preview button
- **Call Script Modal:** Full-screen modal with large readable text, answer input fields, attachment upload, call timer
- **Call Logging Interface:** Form with outcome dropdown, duration display, notes textarea, submit button

### Analytics Dashboard
- **KPI Summary Bar:** Horizontal metrics bar showing call completion %, response rate, improvement rate
- **Interactive Charts:** Filterable charts (by date range, district, domain) with drill-down capabilities
- **Response Categorization:** Tag cloud or horizontal bar chart showing root cause categories
- **Before-After Comparison:** Side-by-side metric cards with arrow indicators

### Reports
- **Report Card Grid:** Cards showing report thumbnail, title, generation date, domain, download button
- **Auto-Generated Report Preview:** Document-style layout with executive summary, findings, visualizations, recommendations
- **Export Options:** Button group for PDF, Word, Excel downloads

### Forms & Inputs
- **Text Inputs:** Outlined style with floating labels, helper text below, error states
- **Dropdowns:** Native select with custom styling, multi-select with chips
- **Date Pickers:** Calendar popover with range selection
- **Checkboxes/Radios:** Material Design style with labels, grouped options
- **Buttons:** Primary (filled), Secondary (outlined), Text buttons - use consistent sizing (h-10 for standard, h-12 for prominent)

### Feedback Elements
- **Badges:** Small rounded pills for status (Draft, Active, Completed), domain tags, campaign types
- **Toast Notifications:** Top-right positioned, auto-dismiss, with success/error/info icons
- **Loading States:** Skeleton loaders for tables and cards, spinner for actions
- **Empty States:** Centered illustrations with descriptive text and suggested actions

---

## Accessibility

- Maintain WCAG 2.1 AA compliance throughout
- All interactive elements must have focus indicators with visible outlines
- Form inputs include associated labels, error messages, and helper text
- Tables include proper scope and headers for screen readers
- Ensure keyboard navigation works across all interfaces
- Icon-only buttons include aria-labels

---

## Images

**Hero Image:** No traditional hero image - this is a functional portal, not a marketing site.

**Icon Usage:** Use **Material Icons** library via CDN for all interface icons:
- Dashboard cards: data visualization icons (trending_up, assignment, phone, check_circle)
- Navigation: menu, dashboard, upload, campaign, analytics, description
- Actions: add, edit, delete, download, share, close
- Status: check_circle, pending, error, info

**Data Visualization:** Use Recharts library for charts (bar, pie, line graphs) with clean, professional styling

**Profile Avatars:** Circular avatars with initials for user profiles, 2-letter abbreviations for team members

---

## Responsive Behavior

- **Desktop (lg+):** Full sidebar visible, multi-column dashboards, expanded tables
- **Tablet (md):** Collapsible sidebar, 2-column dashboard grids, horizontal scroll tables
- **Mobile (base):** Hamburger menu, single-column layouts, stacked cards, simplified tables with expandable rows