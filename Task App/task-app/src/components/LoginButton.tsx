import { useAuth0 } from "@auth0/auth0-react";
import { Button, Spinner } from "react-bootstrap";

const LoginButton: React.FC = () => {
  const { isAuthenticated, loginWithPopup, isLoading } = useAuth0();

  const handleLogin = async () => {
    try {
      await loginWithPopup();
    } catch (error) {
      console.error("Login failed:", error);
    }
  };

  if (isAuthenticated) {
    return null;
  }

  return (
    <Button 
      onClick={handleLogin} 
      disabled={isLoading}
      variant="primary"
    >
      {isLoading ? (
        <>
          <Spinner
            as="span"
            animation="border"
            size="sm"
            role="status"
            aria-hidden="true"
            className="me-2"
          />
          Loading...
        </>
      ) : (
        "Log In"
      )}
    </Button>
  );
};

export default LoginButton;