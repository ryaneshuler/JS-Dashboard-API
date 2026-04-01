import { useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Button, Col, Container } from "react-bootstrap";
import { useTasks } from "../context/useTasks";

const TaskListEditPage: React.FC = () => {
  const { listId = "" } = useParams();
  const navigate = useNavigate();
  const { getTaskListById, updateTaskList } = useTasks();

  const taskList = getTaskListById(listId);

  const initialValues = useMemo(
    () => ({
      title: taskList?.title ?? "",
      description: taskList?.description ?? "",
    }),
    [taskList]
  );

  const [title, setTitle] = useState(initialValues.title);
  const [description, setDescription] = useState(initialValues.description);
  const [error, setError] = useState("");

  if (!taskList) {
    return (
      <Container className="task-edit-container">
        <Col>
          <h1>Task List Not Found</h1>
          <Button onClick={() => navigate("/tasklists")}>Back to Task Lists</Button>
        </Col>
      </Container>
    );
  }

  const handleSave = () => {
    if (!title.trim()) {
      setError("Task list title is required.");
      return;
    }

    setError("");
    updateTaskList(listId, {
      title,
      description,
    });

    navigate(`/tasks/${listId}`);
  };

  return (
    <Container className="task-edit-container">
      <Col>
        <h1>Edit Task List</h1>
        <div className="input-fields">
          <input
            type="text"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            placeholder="Task list title"
          />
          <textarea
            rows={5}
            value={description}
            onChange={(event) => setDescription(event.target.value)}
            placeholder="Task list description"
          />
          <div className="task-edit-actions">
            <Button variant="secondary" onClick={() => navigate(`/tasks/${listId}`)}>
              Cancel
            </Button>
            <Button onClick={handleSave}>Save Task List</Button>
          </div>
          {error && <p className="task-create-error">{error}</p>}
        </div>
      </Col>
    </Container>
  );
};

export default TaskListEditPage;
