import React, { useState } from "react";
import {
  DragDropContext,
  Droppable,
  Draggable,
  DropResult,
  DroppableProvided,
  DroppableStateSnapshot,
  DraggableProvided,
  DraggableStateSnapshot,
} from "@hello-pangea/dnd";
import { useTaskStore } from "../../store/taskStore";
import TaskCard from "../../components/TaskCard/TaskCard";
import Toolbar from "../../components/Toolbar/Toolbar";
import ModalCreateTask from "../../components/Modals/ModalCreateTask";
import ModalViewTask from "../../components/Modals/ModalViewTask";
import ModalDeleteTask from "../../components/Modals/ModalDeleteTask";
import ModalDeleteAllTasks from "../../components/Modals/ModalDeleteAllTasks";
import { Task, TaskStatus } from "../../types";
import "./Dashboard.css";

const Dashboard: React.FC = () => {
  const {
    getFilteredTasksByStatus,
    updateTaskStatus,
    deleteTask,
    deleteAllTasks,
  } = useTaskStore();
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [viewTask, setViewTask] = useState<Task | null>(null);
  const [isViewModalOpen, setIsViewModalOpen] = useState(false);
  const [deleteTaskItem, setDeleteTaskItem] = useState<Task | null>(null);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [isDeleteAllOpen, setIsDeleteAllOpen] = useState(false);
  const [selectedTaskId, setSelectedTaskId] = useState<string | null>(null);

  const handleDragEnd = (result: DropResult): void => {
    // If dropped outside a droppable area, do nothing
    if (!result.destination) {
      return;
    }

    const { draggableId, source, destination } = result;

    // If dropped in the same position, do nothing
    if (
      source.droppableId === destination.droppableId &&
      source.index === destination.index
    ) {
      return;
    }

    // Validate that destination.droppableId is a valid TaskStatus
    const validStatuses: readonly TaskStatus[] = [
      "todo",
      "inprogress",
      "done",
    ] as const;

    if (!validStatuses.includes(destination.droppableId as TaskStatus)) {
      console.error(`Invalid destination status: ${destination.droppableId}`);
      return;
    }

    // Update task status when moved to different column
    // This allows users to change task status by dragging and dropping
    const newStatus = destination.droppableId as TaskStatus;
    updateTaskStatus(draggableId, newStatus);
  };

  const handleTaskCardClick = (task: Task) => {
    // First click: select the task (enlarge + show delete button)
    if (selectedTaskId !== task.id) {
      setSelectedTaskId(task.id);
    }
  };

  const handleViewTask = (task: Task) => {
    setViewTask(task);
    setIsViewModalOpen(true);
    setSelectedTaskId(null); // Reset selection when opening view modal
  };

  const handleDeleteTask = (task: Task) => {
    setDeleteTaskItem(task);
    setIsDeleteModalOpen(true);
    setSelectedTaskId(null); // Reset selection when opening delete modal
  };

  const confirmDeleteTask = () => {
    if (deleteTaskItem) {
      deleteTask(deleteTaskItem.id);
      setDeleteTaskItem(null);
      setIsDeleteModalOpen(false);
      setSelectedTaskId(null);
    }
  };

  // Reset selection when clicking outside task cards
  const handleBoardClick = (e: React.MouseEvent) => {
    if ((e.target as HTMLElement).closest(".task-card") === null) {
      setSelectedTaskId(null);
    }
  };

  const columns = [
    { id: "todo" as TaskStatus, title: "To Do", icon: "bi-lightning-charge" },
    {
      id: "inprogress" as TaskStatus,
      title: "In Progress",
      icon: "bi-person-running",
    },
    { id: "done" as TaskStatus, title: "Done", icon: "bi-check-circle" },
  ];

  return (
    <div className="dashboard" onClick={handleBoardClick}>
      <Toolbar
        onOpenCreateTask={() => setIsCreateModalOpen(true)}
        onOpenDeleteAll={() => setIsDeleteAllOpen(true)}
      />
      <DragDropContext onDragEnd={handleDragEnd}>
        <div className="board">
          {columns.map((column) => (
            <div key={column.id} className="column">
              <div className="column-header">
                <i className={`bi ${column.icon} column-icon`}></i>
                <span className="column-title">{column.title}</span>
              </div>
              <Droppable droppableId={column.id}>
                {(
                  provided: DroppableProvided,
                  snapshot: DroppableStateSnapshot
                ) => (
                  <div
                    ref={provided.innerRef}
                    {...provided.droppableProps}
                    className={`column-content ${
                      snapshot.isDraggingOver ? "dragging-over" : ""
                    }`}
                  >
                    {getFilteredTasksByStatus(column.id).map((task, index) => (
                      <Draggable
                        key={task.id}
                        draggableId={task.id}
                        index={index}
                      >
                        {(
                          provided: DraggableProvided,
                          snapshot: DraggableStateSnapshot
                        ) => (
                          <div
                            ref={provided.innerRef}
                            {...provided.draggableProps}
                            {...provided.dragHandleProps}
                            className={snapshot.isDragging ? "dragging" : ""}
                          >
                            <TaskCard
                              task={task}
                              onView={handleViewTask}
                              onDelete={handleDeleteTask}
                              onSelect={handleTaskCardClick}
                              isSelected={selectedTaskId === task.id}
                            />
                          </div>
                        )}
                      </Draggable>
                    ))}
                    {provided.placeholder}
                  </div>
                )}
              </Droppable>
            </div>
          ))}
        </div>
      </DragDropContext>

      <ModalCreateTask
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
      />

      <ModalViewTask
        task={viewTask}
        isOpen={isViewModalOpen}
        onClose={() => {
          setIsViewModalOpen(false);
          setViewTask(null);
        }}
      />

      <ModalDeleteTask
        isOpen={isDeleteModalOpen}
        task={deleteTaskItem}
        onConfirm={confirmDeleteTask}
        onCancel={() => {
          setIsDeleteModalOpen(false);
          setDeleteTaskItem(null);
        }}
      />

      <ModalDeleteAllTasks
        isOpen={isDeleteAllOpen}
        onCancel={() => setIsDeleteAllOpen(false)}
        onConfirm={() => {
          deleteAllTasks();
          setIsDeleteAllOpen(false);
        }}
      />
    </div>
  );
};

export default Dashboard;
