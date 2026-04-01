import { useState } from "react";
import { Button, Col, Container } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import { useTasks } from "../context/useTasks";

type DraftTask = {
  name: string;
  description: string;
};

const CreateTaskListPage: React.FC = () => {
  const navigate = useNavigate();
  const { addTaskList } = useTasks();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [tasks, setTasks] = useState<DraftTask[]>([{ name: "", description: "" }]);
  const [error, setError] = useState("");

  const handleTaskChange = (
    index: number,
    key: keyof DraftTask,
    value: string
  ) => {
    setTasks((current) =>
      current.map((task, taskIndex) =>
        taskIndex === index ? { ...task, [key]: value } : task
      )
    );
  };

  const handleAddTaskField = () => {
    setTasks((current) => [...current, { name: "", description: "" }]);
  };

  const handleRemoveTaskField = (index: number) => {
    setTasks((current) => current.filter((_, taskIndex) => taskIndex !== index));
  };

  const handleSave = () => {
    if (!title.trim()) {
      setError("Task list name is required.");
      return;
    }

    setError("");
    const created = addTaskList({
      title,
      description,
      tasks,
    });

    navigate(`/tasks/${created.id}`);
  };

  return (
    <Container className="task-create-container">
      <Col>
        <h1>Create Task List</h1>
        <div className="input-fields">
          <input
            type="text"
            placeholder="Task list name"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
          />
          <textarea
            rows={4}
            placeholder="Task list description"
            value={description}
            onChange={(event) => setDescription(event.target.value)}
          />

          <h3>Tasks (optional)</h3>
          {tasks.map((task, index) => (
            <div key={`task-draft-${index}`} className="task-draft-row">
              <input
                type="text"
                placeholder={`Task ${index + 1} name`}
                value={task.name}
                onChange={(event) => handleTaskChange(index, "name", event.target.value)}
              />
              <textarea
                rows={3}
                placeholder={`Task ${index + 1} description`}
                value={task.description}
                onChange={(event) => handleTaskChange(index, "description", event.target.value)}
              />
              {tasks.length > 1 && (
                <Button
                  variant="outline-danger"
                  onClick={() => handleRemoveTaskField(index)}
                >
                  Remove Task
                </Button>
              )}
            </div>
          ))}

          <div className="task-create-actions">
            <Button variant="outline-light" onClick={handleAddTaskField}>
              Add Task
            </Button>
            <Button onClick={handleSave}>Save Task List</Button>
          </div>

          {error && <p className="task-create-error">{error}</p>}
        </div>
      </Col>
    </Container>
  );
};

export default CreateTaskListPage;
