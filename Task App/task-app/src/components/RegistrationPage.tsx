import { useAuth0 } from "@auth0/auth0-react";
import { useState } from "react";
import { Button, Col, Container, Modal, Spinner } from "react-bootstrap";

interface RegistrationFormData {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  confirmPassword: string;
}

interface ModalState {
  show: boolean;
  type: "success" | "error";
  message: string;
}

const RegistrationPage: React.FC = () => {
  const { loginWithRedirect, isLoading } = useAuth0();

  const [formData, setFormData] = useState<RegistrationFormData>({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [modal, setModal] = useState<ModalState>({
    show: false,
    type: "error",
    message: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
  };

  const handleClose = () => setModal((m) => ({ ...m, show: false }));

  const validateForm = (): string | null => {
    const { firstName, lastName, email, password, confirmPassword } = formData;

    if (!firstName.trim() || !lastName.trim()) {
      return "First name and last name are required.";
    }

    if (!email.trim()) {
      return "Email address is required.";
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return "Please enter a valid email address.";
    }

    if (!password || !confirmPassword) {
      return "Password fields are required.";
    }

    if (password.length < 8) {
      return "Password must be at least 8 characters long.";
    }

    if (password !== confirmPassword) {
      return "Passwords do not match.";
    }

    return null;
  };

  const handleSignUp = async () => {
    const validationError = validateForm();
    if (validationError) {
      setModal({ show: true, type: "error", message: validationError });
      return;
    }

    setIsSubmitting(true);
    try {
      await loginWithRedirect({
        appState: { returnTo: "/" },
        authorizationParams: {
          screen_hint: "signup",
          login_hint: formData.email,
        },
      });
    } catch (error) {
      console.error("Registration failed:", error);
      setModal({
        show: true,
        type: "error",
        message: "Registration failed. Please try again.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Container>
      <Col>
        <h1>Create your account</h1>
        <p>Sign up to start managing your tasks with Auth0.</p>
        <div className="input-fields">
          <input
            name="firstName"
            type="text"
            placeholder="First Name"
            value={formData.firstName}
            onChange={handleChange}
            disabled={isSubmitting || isLoading}
          />
          <input
            name="lastName"
            type="text"
            placeholder="Last Name"
            value={formData.lastName}
            onChange={handleChange}
            disabled={isSubmitting || isLoading}
          />
          <input
            name="email"
            type="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            disabled={isSubmitting || isLoading}
          />
          <input
            name="password"
            type="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
            disabled={isSubmitting || isLoading}
          />
          <input
            name="confirmPassword"
            type="password"
            placeholder="Confirm Password"
            value={formData.confirmPassword}
            onChange={handleChange}
            disabled={isSubmitting || isLoading}
          />
          <Button
            onClick={handleSignUp}
            disabled={isSubmitting || isLoading}
            variant="success"
          >
            {isSubmitting || isLoading ? (
              <>
                <Spinner
                  as="span"
                  animation="border"
                  size="sm"
                  role="status"
                  aria-hidden="true"
                  className="me-2"
                />
                Creating account...
              </>
            ) : (
              "Sign Up"
            )}
          </Button>
        </div>
      </Col>

      <Modal show={modal.show} onHide={handleClose} dialogClassName="modal-top-center">
        <Modal.Header closeButton>
          <Modal.Title>
            {modal.type === "success" ? "Success!" : "Registration Error"}
          </Modal.Title>
        </Modal.Header>
        <Modal.Body>{modal.message}</Modal.Body>
        <Modal.Footer>
          <Button
            variant={modal.type === "success" ? "success" : "danger"}
            onClick={handleClose}
          >
            Close
          </Button>
        </Modal.Footer>
      </Modal>
    </Container>
  );
};

export default RegistrationPage;
