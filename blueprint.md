# Project Blueprint: Dashboard Application

This blueprint outlines the features, UI components, and data structures necessary to replicate the current Angular application in other frameworks (e.g., React Native, Vue, Svelte).

## 1. Project Overview
A personal dashboard application featuring a rich dark-mode UI, including Authentication, Blog management, Todo list, and Expense tracking.

## 2. Tech Stack Recommendations
To replicate the look and feel, usage of a utility-first CSS framework is recommended.
-   **Styling**: [Tailwind CSS](https://tailwindcss.com/) (Standard for Vue/React), [NativeWind](https://www.nativewind.dev/) (for React Native).
-   **Icons**: [Lucide Icons](https://lucide.dev/) or [Heroicons](https://heroicons.com/) (closest match to current usage).
-   **State Management**: Pinia (Vue), Redux Toolkit/Zustand (React), Legend-State.

## 3. Design System & UI Components
The design relies on a specific set of reusable styles (glassmorphism, gradients).

### Color Palette
-   **Backgrounds**: Dark theme (`#1a1d2d` equivalent to `bg-dark-900`, `bg-dark-950`).
-   **Surfaces**: Glass effect (`bg-dark-800/50` + blur).
-   **Primary**: Gradient Blue/Purple (`from-primary-500 to-primary-600`).
-   **Secondary**: Gradient Pink/Purple (`from-secondary-500 to-secondary-600`).
-   **Text**: White/Gray scale (`text-dark-100`, `text-dark-400`).

### Core Components

#### 1. Card (`.card`)
Container for content sections.
-   **Style**: Dark background, rounded corners, subtle border, shadow.
-   **CSS**: `bg-dark-800 rounded-lg shadow-lg border border-dark-700 p-6`

#### 2. Button (`.btn`)
-   **Base**: `px-4 py-2 rounded-lg font-medium transition-all`
-   **Variants**:
    -   `primary`: Gradient background, white text, shadow.
    -   `secondary`: Secondary gradient.
    -   `outline`: Border only, primary text color.
    -   `danger`: Red text/hover for delete actions.

#### 3. Input (`.input`)
Style for form fields.
-   **Style**: Dark background (`bg-dark-700`), border (`border-dark-600`), rounded.
-   **State**: Focus ring with primary color.

#### 4. Glass Panel (`.glass-effect`)
Used for Sidebar and Header.
-   **Style**: Semi-transparent background with backdrop blur.
-   **CSS**: `backdrop-filter: blur(12px); bg-opacity-50;`

#### 5. Gradient Text (`.gradient-text`)
Used for Headings.
-   **Style**: Text color transparent, background clip text with primary-to-secondary gradient.

---

## 4. Features Specifications

### A. Authentication
-   **Login Page**:
    -   Background: Animated gradients.
    -   Form: Username, Password.
    -   Demo Credentials Display: `admin` / `admin`.
    -   Validation: Required fields.
    -   Feedback: Loading spinner, Error messages.

### B. Dashboard Layout
-   **Sidebar**:
    -   Collapsible (Expanded/Collapsed states).
    -   Navigation Links: Dashboard (Home), Blog, Todo, Expenses.
    -   User Profile: Avatar (initials), Name, Logout button.
    -   Responsive: Hidden on mobile/drawer mode (optional).
-   **Header**:
    -   Sidebar toggle button.
    -   User welcome message.

### C. Blog Feature
Manage articles.
-   **List View**:
    -   **Search**: Filter by title/content.
    -   **Filters**: Tabs for "All", "Published", "Draft".
    -   **Grid**: Responsive grid of Blog Cards.
    -   **Card Content**: Status badge (Published/Draft), Date, Title, Excerpt, Tags, Author, Actions (Edit/Delete).
-   **Create/Edit View**:
    -   Fields: Title, Content (Textarea), Tags (comma separated), Published (Checkbox).
-   **Data Model**:
    ```typescript
    interface BlogPost {
      id: string;
      title: string;
      content: string; // Markdown or Plain text
      author: string;
      tags: string[];
      published: boolean;
      createdAt: string; // ISO Date
      updatedAt: string;
    }
    ```

### D. Todo Feature
Task management with priorities.
-   **List View**:
    -   **Stats Cards**: Total, Active, Completed counts.
    -   **Quick Add**: Input bar at top to add tasks instantly.
    -   **Filters**: All, Active, Completed.
    -   **List Item**: Checkbox (toggle status), Title, Description, Priority Badge (Low/Medium/High), Due Date, Actions (Edit/Delete).
-   **Create/Edit**:
    -   Modal or Page.
    -   Fields: Title, Description, Priority, Due Date.
-   **Data Model**:
    ```typescript
    interface Todo {
      id: string;
      title: string;
      description?: string;
      completed: boolean;
      priority: 'low' | 'medium' | 'high';
      dueDate?: string;
      createdAt: string;
      updatedAt: string;
    }
    ```

### E. Expense Feature (Inferred)
Track spending.
-   **List View**: Table or List of expenses.
-   **Create/Edit**: Amount, Category, Date, Description.
-   **Data Model**:
    ```typescript
    interface Expense {
      id: string;
      title: string;
      amount: number;
      category: string;
      date: string;
    }
    ```

## 5. UI Component Library Suggestions

| Component | React Native (Paper/Elements) | Vue (PrimeVue/Vuetify) | Custom Tailwind |
|:---|:---|:---|:---|
| **Card** | `<Card>` | `<Card>` | `<div class="card">` |
| **Button** | `<Button mode="contained">` | `<Button>` | `<button class="btn btn-primary">` |
| **Input** | `<TextInput>` | `<InputText>` | `<input class="input">` |
| **Badge** | `<Chip>` | `<Tag>` | `<span class="badge">` |
| **Icon** | `react-native-vector-icons` | `lucide-vue-next` | `lucide-react` / SVG |

