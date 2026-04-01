import { useState } from "react";
import { Button, Modal } from "react-bootstrap";
import { useNavigate, useParams } from "react-router-dom";
import { useTasks } from "../context/useTasks";
import editIcon from "../assets/edit-01.png";
import completedIcon from "../assets/done-01.png";

const TaskListSolo: React.FC = () => {
  const { listId = "" } = useParams();
  const navigate = useNavigate();
  const { getTaskListById, deleteTaskList, addTask, deleteTask } = useTasks();
  const taskList = getTaskListById(listId);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [showAddTaskForm, setShowAddTaskForm] = useState(false);
  const [newTaskName, setNewTaskName] = useState("");
  const [newTaskDescription, setNewTaskDescription] = useState("");
  const [showTaskAddedModal, setShowTaskAddedModal] = useState(false);
  const [showCompleteModal, setShowCompleteModal] = useState(false);
  const [pendingCompleteTask, setPendingCompleteTask] = useState<{ id: string; name: string } | null>(null);

  const title = taskList?.title ?? "Task List";
  const listDescription = taskList?.description ?? "";
  const tasks = taskList?.tasks ?? [];

  const handleEdit = (taskId: string) => {
    navigate(`/tasks/${listId}/edit/${taskId}`);
  };

  const handleEditList = () => {
    navigate(`/tasks/${listId}/edit`);
  };

  const handleDeleteList = () => {
    deleteTaskList(listId);
    navigate("/tasklists");
  };

  const handleAddTask = () => {
    addTask(listId, {
      name: newTaskName,
      description: newTaskDescription,
    });

    setNewTaskName("");
    setNewTaskDescription("");
    setShowAddTaskForm(false);
    setShowTaskAddedModal(true);
  };

  const handleTaskAddedClose = () => {
    setShowTaskAddedModal(false);
    navigate(0);
  };

  const handleCompleteClick = (taskId: string, taskName: string) => {
    setPendingCompleteTask({ id: taskId, name: taskName });
    setShowCompleteModal(true);
  };

  const handleConfirmComplete = () => {
    if (!pendingCompleteTask) return;

    deleteTask(listId, pendingCompleteTask.id);
    setShowCompleteModal(false);
    setPendingCompleteTask(null);
  };

  const handleCloseCompleteModal = () => {
    setShowCompleteModal(false);
    setPendingCompleteTask(null);
  };

  return (
    <div className="task-list-container">
      <div className="task-list-header">
        <h1>
          {title} Tasks
          <button className="edit-button" onClick={handleEditList} aria-label="Edit task list">
            <img className="edit-icon" src={editIcon} alt="" aria-hidden="true" />
          </button>
        </h1>
        {listDescription && <p>{listDescription}</p>}
      </div>
      <div className="task-list-content">
        {tasks.length > 0 ? (
          <ul>
            {tasks.map((task) => (
              <li key={task.id}>
                <strong>{task.name}</strong>
                <button
                  className="edit-button"
                  onClick={() => handleCompleteClick(task.id, task.name)}
                  aria-label={`Mark ${task.name} complete`}
                >
                  <img className="completed-icon" src={completedIcon} alt="" aria-hidden="true" />
                </button>
                <button className="edit-button" onClick={() => handleEdit(task.id)} aria-label={`Edit ${task.name}`}>
                  <img className="edit-icon" src={editIcon} alt="" aria-hidden="true" />
                </button>
                <p> - {task.description}</p>
              </li>
            ))}
          </ul>
        ) : (
          <p>No tasks found for this list.</p>
        )}
      </div>

      <button className="add-task-button" onClick={() => setShowAddTaskForm((v) => !v)}>
        Add Task
      </button>

      {showAddTaskForm && (
        <div className="add-task-form">
          <input
            type="text"
            placeholder="Task name"
            value={newTaskName}
            onChange={(event) => setNewTaskName(event.target.value)}
          />
          <textarea
            rows={3}
            placeholder="Task description"
            value={newTaskDescription}
            onChange={(event) => setNewTaskDescription(event.target.value)}
          />
          <Button onClick={handleAddTask}>Save Task</Button>
        </div>
      )}

      <button className="delete-list-button" onClick={() => setShowDeleteModal(true)}>
        Delete List
      </button>

      <Modal show={showDeleteModal} onHide={() => setShowDeleteModal(false)} centered>
        <Modal.Header closeButton>
          <Modal.Title>Delete Task List?</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          Are you sure you want to delete <strong>{title}</strong>? This action cannot be undone.
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowDeleteModal(false)}>
            Cancel
          </Button>
          <Button variant="danger" onClick={handleDeleteList}>
            Delete
          </Button>
        </Modal.Footer>
      </Modal>

      <Modal show={showTaskAddedModal} onHide={handleTaskAddedClose} centered>
        <Modal.Header closeButton>
          <Modal.Title>Task Added</Modal.Title>
        </Modal.Header>
        <Modal.Body>Your task was added successfully.</Modal.Body>
        <Modal.Footer>
          <Button onClick={handleTaskAddedClose}>OK</Button>
        </Modal.Footer>
      </Modal>

      <Modal show={showCompleteModal} onHide={handleCloseCompleteModal} centered>
        <Modal.Header closeButton>
          <Modal.Title>Complete Task?</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          Are you sure you want to mark <strong>{pendingCompleteTask?.name}</strong> as complete?
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleCloseCompleteModal}>
            Cancel
          </Button>
          <Button variant="success" onClick={handleConfirmComplete}>
            Confirm
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
};

export default TaskListSolo;