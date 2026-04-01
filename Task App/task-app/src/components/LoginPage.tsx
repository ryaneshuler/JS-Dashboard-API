import { Col, Container, Button, Spinner } from "react-bootstrap";
import { useAuth0 } from "@auth0/auth0-react";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

const LoginPage: React.FC = () => {
  const { loginWithPopup, isAuthenticated, isLoading } = useAuth0();
  const navigate = useNavigate();

  useEffect(() => {
    if (isAuthenticated && !isLoading) {
      navigate("/tasklists");
    }
  }, [isAuthenticated, isLoading, navigate]);

  const handleLoginClick = async () => {
    try {
      await loginWithPopup();
    } catch (error) {
      console.error("Login failed:", error);
    }
  };

  if (isLoading) {
    return (
      <Container>
        <Col className="text-center" style={{ marginTop: "50px" }}>
          <Spinner animation="border" role="status">
            <span className="visually-hidden">Loading...</span>
          </Spinner>
          <p>Loading authentication...</p>
        </Col>
      </Container>
    );
  }

  return (
    <Container>
      <Col>
        <h1>Login to your account</h1>
        <p>Sign in with your Auth0 credentials to access your task lists.</p>
        <div className="input-fields">
          <Button onClick={handleLoginClick} disabled={isLoading}>
            Log In with Auth0
          </Button>
        </div>
      </Col>
    </Container>
  );
};

export default LoginPage;