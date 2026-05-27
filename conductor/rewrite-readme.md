# Rewrite README.md

**Objective:** Completely rewrite the project's `README.md` to be a professional, English-language document. The project will be titled "BinusFlow" based on the Git repository name.

**Implementation Steps:**

1. Use the `write_file` (or `replace`) tool to completely overwrite the contents of `README.md`.
2. The new content will be structured as follows:

```markdown
# BinusFlow

A modern, responsive Kanban-style task management web application built with React, TypeScript, and Vite.

## 🚀 Key Features

- **Kanban Dashboard**: Organize tasks across three columns: To Do, In Progress, and Done.
- **Task Management**: Seamlessly create, view, and delete tasks.
- **Drag & Drop**: Intuitively move tasks between status columns using drag-and-drop.
- **Real-time Search**: Instantly filter tasks by title or description.
- **Custom Color Configuration**: Add and manage custom colors to categorize tasks visually.
- **Responsive Design**: Fully optimized for both desktop and mobile experiences.

## 🛠️ Tech Stack

- **Framework**: React 18
- **Language**: TypeScript
- **Build Tool**: Vite
- **State Management**: Zustand
- **Routing**: React Router
- **Interactivity**: React Beautiful DnD (Drag and Drop)
- **Styling**: Bootstrap & Custom CSS

## 📦 Quickstart

### Prerequisites
Ensure you have [Node.js](https://nodejs.org/) installed on your machine.

### Installation
Clone the repository and install the dependencies:
\`\`\`bash
npm install
\`\`\`

### Development Server
Run the app in development mode:
\`\`\`bash
npm run dev
\`\`\`
The application will be available at [http://localhost:5173](http://localhost:5173).

### Building for Production
Create an optimized production build:
\`\`\`bash
npm run build
\`\`\`

### Preview Production Build
Preview the built application locally:
\`\`\`bash
npm run preview
\`\`\`

## 📁 Project Structure

\`\`\`text
src/
  ├── components/
  │   ├── Sidebar/          # Navigation sidebar
  │   ├── Toolbar/          # Top toolbar with search and core actions
  │   ├── TaskCard/         # Individual task card component
  │   └── Modals/           # Application modals (Create, View, Delete, Add Color)
  ├── pages/
  │   ├── Dashboard/        # Main Kanban board interface
  │   └── Configuration/    # Color management settings
  ├── store/
  │   ├── taskStore.ts      # Zustand state for tasks
  │   └── colorStore.ts     # Zustand state for color configurations
  ├── types/
  │   └── index.ts          # Global TypeScript interfaces
  ├── utils/
  │   └── index.ts          # Shared utility functions
  ├── App.tsx               # Root application component
  └── main.tsx              # Application entry point
\`\`\`

## 💡 Usage Guide

1. **Create a Task**: Click the **"+"** button in the top toolbar.
2. **Move a Task**: Click and drag a task card to move it between columns.
3. **View Details**: Click a task card once to expand it, and click again to view full details.
4. **Delete a Task**: Expand a task card and click the red delete button. To delete all tasks, click the trash icon in the toolbar.
5. **Search Tasks**: Use the search bar in the toolbar to filter tasks instantly.
6. **Customize Colors**: Navigate to the Configuration page to add and manage custom hex colors for your tasks.
```

**Verification:**
- Read the final `README.md` to ensure the formatting is correct and all previous Indonesian text has been replaced with the professional English rewrite.
