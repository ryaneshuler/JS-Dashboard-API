import { Card, Col, Container } from "react-bootstrap";
import { useAuth0 } from "@auth0/auth0-react";
import { useNavigate } from "react-router-dom";
import { useTasks } from "../context/useTasks";
import type { Auth0User } from "../types/auth0";

const getFirstName = (user: Auth0User | undefined): string => {
  if (!user) return "";

  if (user.given_name?.trim()) {
    return user.given_name.trim();
  }

  if (user.name?.trim()) {
    return user.name.trim().split(/\s+/)[0];
  }

  if (user.nickname?.trim()) {
    return user.nickname.trim();
  }

  if (user.email?.trim()) {
    return user.email.trim().split("@")[0];
  }

  return "";
};

const TaskLists: React.FC = () => {
  const { user } = useAuth0();
  const navigate = useNavigate();
  const { taskLists } = useTasks();
  const firstName = getFirstName(user as Auth0User | undefined);

  const handleTaskPage = (listId: string) => {
    navigate(`/tasks/${listId}`);
  };

  return (
    <Container>
      <Col>
        <h1>{firstName ? `Welcome, ${firstName}!` : "Welcome!"}</h1>
        <p>Here are your task lists:</p>
        <button className="create-task-list-button" onClick={() => navigate("/tasklists/new")}>
          Create Task List
        </button>
        <div className="card-container">
          {taskLists.map((taskList) => (
            <Card
              key={taskList.id}
              onClick={() => handleTaskPage(taskList.id)}
              className={`task-list-${taskList.id}`}
            >
              <Card.Body>
                <Card.Title>{taskList.title}</Card.Title>
                <Card.Text>
                  {taskList.tasks.map((task) => (
                    <span key={task.id}>
                      - {task.name}
                      <br />
                    </span>
                  ))}
                </Card.Text>
              </Card.Body>
            </Card>
          ))}
        </div>
      </Col>
    </Container>
  );
};

export default TaskLists;