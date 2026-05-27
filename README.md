## Dokumentasi

A modern task management web application built with React, TypeScript, and Vite.

## Fitur Utama

- **Dashboard**: 3 column to do , progress , done
- **Task Management**: Create, view, delete tasks with custom colors
- **Drag & Drop**: Move tasks between columns by dragging
- **Search**: Real-time search by title or description
- **Color Configuration**: Add and manage custom colors for tasks
- **Responsive Design**: Works on desktop and mobile devices

## Teknologi yang dipakai 

- React 18 with TypeScript
- Vite for build tooling
- Zustand for state management
- React Router for routing
- React Beautiful DnD for drag and drop
- Bootstrap for styling

## Quickstart 

## Instalasi modul
```bash
npm install
```

### Run versi develop

```bash
npm run dev
```

The application will be available at `http://localhost:5173`

### Untuk building 

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## Project Structure

```
src/
  components/
    Sidebar/          # Navigation sidebar
    Toolbar/          # Top toolbar with search and actions
    TaskCard/         # Individual task card component
    ModalCreateTask/  # Modal for creating new tasks
    ModalViewTask/    # Modal for viewing task details
    ModalDeleteTask/  # Modal for confirming task deletion
    ModalDeleteAll/   # Modal for deleting all tasks
    ModalAddColor/    # Modal for adding new colors
  pages/
    Dashboard/        # Main dashboard with Kanban board
    Configuration/    # Color configuration page
  store/
    taskStore.ts      # Zustand store for tasks
    colorStore.ts     # Zustand store for colors
  types/
    index.ts          # TypeScript type definitions
  utils/
    index.ts          # Utility functions
  App.tsx             # Main app component
  main.tsx            # Application entry point
```

## Usage

1. **Create a Task**: Click the "+" button in the toolbar
2. **View a Task**: Click a task card once to enlarge, click again to view details
3. **Delete a Task**: Click a task to enlarge, then click the red delete button
4. **Move a Task**: Drag and drop a task to a different column
5. **Search Tasks**: Type in the search bar to filter tasks in real-time
6. **Add Colors**: Go to Configuration page and add custom hex colors
7. **Delete All Tasks**: Click the trash icon in the toolbar

