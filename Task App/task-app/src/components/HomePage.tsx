import { Button, Col, Container, Spinner } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import { useAuth0 } from "@auth0/auth0-react";

const HomePage: React.FC = () => {
  const navigate = useNavigate();
  const { isAuthenticated, isLoading, loginWithPopup, logout } = useAuth0();

  const handleLogin = async () => {
    try {
      await loginWithPopup();
    } catch (error) {
      console.error("Login failed:", error);
    }
  };

  const handleLogout = () => {
    logout({
      logoutParams: {
        returnTo: window.location.origin,
      },
    });
  };

  if (isLoading) {
    return (
      <Container>
        <Col className="text-center" style={{ marginTop: "50px" }}>
          <Spinner animation="border" role="status">
            <span className="visually-hidden">Loading...</span>
          </Spinner>
          <p>Loading...</p>
        </Col>
      </Container>
    );
  }

  return (
    <Container>
      <Col>
        <h1>Welcome to Task App!</h1>
        <p>Manage your tasks efficiently and stay organized.</p>
        <p>Start using Task App today!</p>
        <img src="../src/assets/task-list-list.png" alt="Task List" className="hero-image" />  
        <div className="home-buttons">
          {!isAuthenticated && (
            <>
              <Button onClick={handleLogin} variant="primary">
                Log In
              </Button>
              <Button onClick={() => navigate("/register")} variant="success">
                Register
              </Button>
            </>
          )}
          {isAuthenticated && (
            <>
              <Button onClick={() => navigate("/tasklists")} variant="primary">
                Go to Task Lists
              </Button>
              <Button onClick={handleLogout} variant="outline-danger">
                Log Out
              </Button>
            </>
          )}
        </div>
      </Col>
    </Container>
  );
};

export default HomePage;