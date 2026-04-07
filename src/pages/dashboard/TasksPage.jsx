import React, { useEffect, useMemo, useState } from "react";
import { useTasks } from "../../contexts/TasksContext.jsx";
import { useToast } from "../../contexts/ToastContext.jsx";
import { TaskToolbar } from "../../components/tasks/TaskToolbar.jsx";
import { TaskCard } from "../../components/tasks/TaskCard.jsx";
import { TaskFormModal } from "../../components/tasks/TaskFormModal.jsx";
import { EmptyState } from "../../components/ui/EmptyState.jsx";
import { Spinner } from "../../components/ui/Spinner.jsx";

function matches(task, q) {
  if (!q) return true;
  const s = q.toLowerCase();
  return (
    task.title.toLowerCase().includes(s) ||
    (task.description || "").toLowerCase().includes(s) ||
    (task.status || "").toLowerCase().includes(s)
  );
}

export default function TasksPage() {
  const { tasks, addTask, updateTask, deleteTask } = useTasks();
  const toast = useToast();

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all"); // all | completed | pending

  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);

  const [loadingUi, setLoadingUi] = useState(true);
  useEffect(() => {
    const t = window.setTimeout(() => setLoadingUi(false), 600);
    return () => window.clearTimeout(t);
  }, []);

  const visible = useMemo(() => {
    return tasks
      .filter((t) => matches(t, search.trim()))
      .filter((t) => {
        if (filter === "completed") return t.status === "Done";
        if (filter === "pending") return t.status !== "Done";
        return true;
      });
  }, [tasks, search, filter]);

  function openNew() {
    setEditing(null);
    setModalOpen(true);
  }

  function openEdit(task) {
    setEditing(task);
    setModalOpen(true);
  }

  function onSave(input) {
    if (editing?.id) {
      updateTask(editing.id, input);
      toast.push({ title: "Task updated", message: editing.title, variant: "success" });
    } else {
      const created = addTask(input);
      toast.push({ title: "Task created", message: created.title, variant: "success" });
    }
    setModalOpen(false);
  }

  function onDelete(task) {
    deleteTask(task.id);
    toast.push({ title: "Task deleted", message: task.title, variant: "danger" });
  }

  function onStatus(task, status) {
    updateTask(task.id, { status });
    toast.push({ title: "Status updated", message: `${task.title} → ${status}`, variant: "success" });
  }

  return (
    <div className="grid gap-4">
      <div className="glass rounded-3xl p-6">
        <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="text-sm font-semibold text-white/70">Tasks</div>
            <div className="mt-1 text-2xl font-extrabold tracking-tight text-white">Manage your work</div>
            <div className="mt-2 text-sm text-white/65">
              Add, edit, delete, change status, search, and filter — saved in localStorage.
            </div>
          </div>
          <div className="mt-3 flex items-center gap-2 text-xs font-semibold text-white/60 sm:mt-0">
            <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1">
              {tasks.length} total
            </span>
            <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1">
              {visible.length} visible
            </span>
          </div>
        </div>
      </div>

      <TaskToolbar
        search={search}
        setSearch={setSearch}
        filter={filter}
        setFilter={setFilter}
        onNew={openNew}
      />

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {loadingUi ? (
          <div className="glass col-span-full rounded-2xl p-6">
            <div className="inline-flex items-center gap-3 text-sm font-semibold text-white/75">
              <Spinner /> Loading tasks…
            </div>
          </div>
        ) : visible.length === 0 ? (
          <div className="col-span-full">
            <EmptyState
              title="No tasks found"
              description={
                search.trim() || filter !== "all"
                  ? "Try clearing search or switching the filter."
                  : "Create your first task to get started."
              }
              actionLabel="Create task"
              onAction={openNew}
            />
          </div>
        ) : (
          visible.map((t) => (
            <TaskCard key={t.id} task={t} onEdit={openEdit} onDelete={onDelete} onStatus={onStatus} />
          ))
        )}
      </div>

      <TaskFormModal
        open={modalOpen}
        initialTask={editing}
        onClose={() => setModalOpen(false)}
        onSave={onSave}
      />
    </div>
  );
}

