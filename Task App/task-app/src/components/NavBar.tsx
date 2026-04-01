import { Nav, Navbar } from "react-bootstrap";
import { useAuth0 } from "@auth0/auth0-react";
import { Link } from "react-router-dom";

const NavBar: React.FC = () => {
  const { isAuthenticated, logout } = useAuth0();

  const handleLogout = () => {
    logout({
      logoutParams: {
        returnTo: window.location.origin,
      },
    });
  };

  return (
    <Navbar className="navbar">
      <Nav>
        <Nav.Link as={Link} style={{ color: "white" }} to="/">Home</Nav.Link>
        {isAuthenticated && (
          <Nav.Link as={Link} style={{ color: "white" }} to="/tasklists">Task Lists</Nav.Link>
        )}
      </Nav>
      <Nav>
        {isAuthenticated && (
          <Nav.Link style={{ color: "white" }} onClick={handleLogout}>
            Logout
          </Nav.Link>
        )}
      </Nav>
    </Navbar>
  );
};

export default NavBar;