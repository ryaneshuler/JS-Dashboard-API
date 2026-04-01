import { useAuth0 } from "@auth0/auth0-react";
import { Button } from "react-bootstrap";
import { useNavigate } from "react-router-dom";

const RegistrationButton: React.FC = () => {
  const { isAuthenticated } = useAuth0();
  const navigate = useNavigate();

  const handleRegister = () => {
    navigate("/register");
  };

  if(!isAuthenticated) return (<Button onClick={handleRegister}>Register</Button>)
  return null;
};

export default RegistrationButton;