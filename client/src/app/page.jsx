"use client";
import React, { useState, useEffect } from "react";
import { MoreVertical, Eye } from "lucide-react";

import Sidebar from "@/components/Sidebar";
import AddTaskModal from "@/components/AddTaskModal";
import { BoardModal } from "@/components/BoardModal";
import BoardMenu from "@/components/BoardMenu";
import EditBoardModal from "@/components/EditBoardModal";
import DeleteBoardModal from "@/components/DeleteBoardModal";

import TaskCard from "@/components/TaskCard";
import ViewTaskModal from "@/components/ViewTaskModal";
import EditTaskModal from "@/components/EditTaskModal";
import CreateBoardModal from "@/components/CreateBoardModal";

export default function KanbanDashboard() {
  const [isSidebarVisible, setIsSidebarVisible] = useState(true);
  const [isDarkMode, setIsDarkMode] = useState(false);

  // ✅ BOARDS
  const [boards, setBoards] = useState([]);
  const [activeBoardId, setActiveBoardId] = useState(null);

  const activeBoardData = boards.find((b) => b.id === activeBoardId);
  const columns = activeBoardData?.columns || [];

  const [draggedTask, setDraggedTask] = useState(null);

  // MODALS
  const [isTaskModalOpen, setIsTaskModalOpen] = useState(false);
  const [isBoardModalOpen, setIsBoardModalOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isEditBoardOpen, setIsEditBoardOpen] = useState(false);
  const [isDeleteBoardOpen, setIsDeleteBoardOpen] = useState(false);

  const [selectedTask, setSelectedTask] = useState(null);
  const [editingTask, setEditingTask] = useState(null);
  const [isEditTaskOpen, setIsEditTaskOpen] = useState(false);

  const [isCreateBoardOpen, setIsCreateBoardOpen] = useState(false);

  // =====================
  // LOCAL STORAGE
  // =====================

  useEffect(() => {
    const savedBoards = localStorage.getItem("kanban-boards");
    const savedActive = localStorage.getItem("kanban-active");

    if (savedBoards) {
      const parsed = JSON.parse(savedBoards);
      setBoards(parsed);

      if (savedActive) {
        setActiveBoardId(Number(savedActive));
      } else if (parsed.length > 0) {
        setActiveBoardId(parsed[0].id);
      }
    }
  }, []);

  useEffect(() => {
    if (boards.length > 0) {
      localStorage.setItem("kanban-boards", JSON.stringify(boards));
    }
  }, [boards]);

  useEffect(() => {
    if (activeBoardId) {
      localStorage.setItem("kanban-active", activeBoardId);
    }
  }, [activeBoardId]);

  // =====================
  // TASK FUNCTIONS
  // =====================

  const handleAddTask = (task) => {
    setBoards((prev) =>
      prev.map((board) =>
        board.id === activeBoardId
          ? {
              ...board,
              columns: board.columns.map((col) =>
                col.name === task.status
                  ? {
                      ...col,
                      tasks: [...(col.tasks || []), task],
                    }
                  : col,
              ),
            }
          : board,
      ),
    );
  };

  const handleUpdateTask = (updatedTask) => {
    setBoards((prev) =>
      prev.map((board) =>
        board.id === activeBoardId
          ? {
              ...board,
              columns: board.columns.map((col) => ({
                ...col,
                tasks: col.tasks
                  ?.filter((t) => t.id !== updatedTask.id)
                  .concat(col.name === updatedTask.status ? [updatedTask] : []),
              })),
            }
          : board,
      ),
    );
  };

  const handleDeleteTask = (task) => {
    setBoards((prev) =>
      prev.map((board) =>
        board.id === activeBoardId
          ? {
              ...board,
              columns: board.columns.map((col) => ({
                ...col,
                tasks: col.tasks?.filter((t) => t.id !== task.id),
              })),
            }
          : board,
      ),
    );
    setSelectedTask(null);
  };

  // =====================
  // DRAG DROP
  // =====================

  const handleDrop = (newStatus) => {
    if (!draggedTask) return;

    handleUpdateTask({ ...draggedTask, status: newStatus });
    setDraggedTask(null);
  };

  // =====================
  // UI
  // =====================

  return (
    <div className={isDarkMode ? "dark" : ""}>
      <div className="h-screen flex overflow-hidden bg-[#f4f7fd] dark:bg-[#20212c]">
        {/* MODALS */}
        <AddTaskModal
          isOpen={isTaskModalOpen}
          onClose={() => setIsTaskModalOpen(false)}
          onSave={handleAddTask}
          columns={columns}
        />

        <BoardModal
          isOpen={isBoardModalOpen}
          onClose={() => setIsBoardModalOpen(false)}
          columns={columns}
          setColumns={(newCols) => {
            setBoards((prev) =>
              prev.map((board) =>
                board.id === activeBoardId
                  ? { ...board, columns: newCols }
                  : board,
              ),
            );
          }}
        />

        <EditBoardModal
          isOpen={isEditBoardOpen}
          onClose={() => setIsEditBoardOpen(false)}
          columns={columns}
          setColumns={(newCols) => {
            setBoards((prev) =>
              prev.map((board) =>
                board.id === activeBoardId
                  ? { ...board, columns: newCols }
                  : board,
              ),
            );
          }}
        />

        <DeleteBoardModal
          isOpen={isDeleteBoardOpen}
          onClose={() => setIsDeleteBoardOpen(false)}
          onDelete={() => {
            setBoards((prev) => prev.filter((b) => b.id !== activeBoardId));
            setIsDeleteBoardOpen(false);
          }}
          boardName={activeBoardData?.name}
        />
        <CreateBoardModal
          isOpen={isCreateBoardOpen}
          onClose={() => setIsCreateBoardOpen(false)}
          onSave={(boardData) => {
            const newBoard = {
              id: Date.now(),
              name: boardData.name,
              columns: boardData.columns,
            };

            setBoards((prev) => [...prev, newBoard]);
            setActiveBoardId(newBoard.id);
          }}
        />

        <ViewTaskModal
          task={selectedTask}
          onClose={() => setSelectedTask(null)}
          onUpdate={handleUpdateTask}
          onDelete={handleDeleteTask}
          columns={columns}
        />

        <EditTaskModal
          isOpen={isEditTaskOpen}
          onClose={() => setIsEditTaskOpen(false)}
          task={editingTask}
          onUpdate={handleUpdateTask}
          columns={columns}
        />

        {/* SIDEBAR */}
        <Sidebar
          isVisible={isSidebarVisible}
          boards={boards}
          activeBoard={activeBoardId}
          onSelect={setActiveBoardId}
          onHide={() => setIsSidebarVisible(false)}
          isDarkMode={isDarkMode}
          toggleTheme={() => setIsDarkMode(!isDarkMode)}
          onAddNewBoard={() => setIsCreateBoardOpen(true)}
        />

        {!isSidebarVisible && (
          <button
            onClick={() => setIsSidebarVisible(true)}
            className="fixed bottom-8 left-0 bg-[#635fc7] p-4 rounded-r-full z-50 shadow-lg hover:bg-[#a8a4ff] transition"
          >
            <Eye size={20} className="text-white" />
          </button>
        )}
        {/* MAIN */}
        <div className="flex-1 flex flex-col min-w-0">
          {/* HEADER */}
          <header className="h-20 bg-white dark:bg-[#2b2c37] flex justify-between items-center px-8">
            <h2 className="text-xl font-bold dark:text-white">
              {activeBoardData?.name || "No Board Selected"}
            </h2>

            <div className="flex gap-4">
              <button
                onClick={() => setIsTaskModalOpen(true)}
                className="bg-[#635fc7] text-white px-5 py-2 rounded-full"
              >
                + Add New Task
              </button>

              <button onClick={() => setIsMenuOpen(!isMenuOpen)}>
                <MoreVertical />
              </button>
            </div>
          </header>

          <BoardMenu
            isOpen={isMenuOpen}
            onEdit={() => {
              setIsMenuOpen(false);
              setIsEditBoardOpen(true);
            }}
            onDelete={() => {
              setIsMenuOpen(false);
              setIsDeleteBoardOpen(true);
            }}
          />

          {/* COLUMNS */}
          <main className="flex-1 overflow-x-auto overflow-y-hidden">
            {columns.length === 0 ? (
              <div className="flex flex-col h-full items-center justify-center text-center">
                <div>
                  <p className="text-[#828fa3] mb-6">
                    This board is empty. Create a new column to get started.
                  </p>
                </div>
                <button
                  onClick={() => setIsBoardModalOpen(true)}
                  className="bg-[#635fc7] text-white px-6 py-3 rounded-full"
                >
                  + Add New Column
                </button>
              </div>
            ) : (
              <div className="flex gap-6 p-6 min-w-max h-full">
                {columns.map((col) => (
                  <div key={col.id} className="min-w-[280px]">
                    <h3 className="text-xs font-bold text-[#828fa3] mb-3">
                      {col.name}
                    </h3>

                    <div
                      onDragOver={(e) => e.preventDefault()}
                      onDrop={() => handleDrop(col.name)}
                      className="bg-[#e4ebfa] dark:bg-[#2b2c37] p-3 rounded-lg min-h-full h-full"
                    >
                      {col.tasks?.map((task) => (
                        <TaskCard
                          key={task.id}
                          task={task}
                          onClick={() => setSelectedTask(task)}
                          onDragStart={() => setDraggedTask(task)}
                          onEdit={(task) => {
                            setEditingTask(task);
                            setIsEditTaskOpen(true);
                          }}
                        />
                      ))}
                    </div>
                  </div>
                ))}
                <div
                  onClick={() => setIsBoardModalOpen(true)}
                  className="min-w-[280px] flex items-center justify-center bg-[#e4ebfa] dark:bg-[#2b2c37] rounded-lg cursor-pointer"
                >
                  + New Column
                </div>
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}
