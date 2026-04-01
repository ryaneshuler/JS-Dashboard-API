import { useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Button, Col, Container } from "react-bootstrap";
import { useTasks } from "../context/useTasks";

const TaskEditPage: React.FC = () => {
  const { listId = "", taskId = "" } = useParams();
  const navigate = useNavigate();
  const { getTaskListById, updateTask } = useTasks();

  const taskList = getTaskListById(listId);
  const task = taskList?.tasks.find((item) => item.id === taskId);

  const initialValues = useMemo(
    () => ({
      name: task?.name ?? "",
      description: task?.description ?? "",
    }),
    [task]
  );

  const [name, setName] = useState(initialValues.name);
  const [description, setDescription] = useState(initialValues.description);

  if (!taskList || !task) {
    return (
      <Container className="task-edit-container">
        <Col>
          <h1>Task not found</h1>
          <Button onClick={() => navigate("/tasklists")}>Back to Task Lists</Button>
        </Col>
      </Container>
    );
  }

  const handleSave = () => {
    const trimmedName = name.trim();
    const trimmedDescription = description.trim();

    if (!trimmedName || !trimmedDescription) return;

    updateTask(listId, taskId, {
      name: trimmedName,
      description: trimmedDescription,
    });

    navigate(`/tasks/${listId}`);
  };

  return (
    <Container className="task-edit-container">
      <Col>
        <h1>Edit Task</h1>
        <p className="task-edit-subtitle">{taskList.title}</p>
        <div className="input-fields">
          <input
            type="text"
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="Task name"
          />
          <textarea
            value={description}
            onChange={(event) => setDescription(event.target.value)}
            placeholder="Task description"
            rows={5}
          />
          <div className="task-edit-actions">
            <Button variant="secondary" onClick={() => navigate(`/tasks/${listId}`)}>
              Cancel
            </Button>
            <Button onClick={handleSave}>Save</Button>
          </div>
        </div>
      </Col>
    </Container>
  );
};

export default TaskEditPage;
