import { useNavigate } from "react-router-dom";
import {
  Overlay,
  Modal,
  Title,
  Message,
  ButtonGroup,
  PrimaryButton,
  SecondaryButton,
  CloseButton,
} from "./LoginRequiredModal.styles";

interface LoginRequiredModalProps {
  onClose: () => void;
}

function LoginRequiredModal({ onClose }: LoginRequiredModalProps) {
  const navigate = useNavigate();

  function goToLogin() {
    onClose();
    navigate("/login");
  }

  function goToRegister() {
    onClose();
    navigate("/register");
  }

  return (
    <Overlay onClick={onClose}>
      <Modal onClick={(event) => event.stopPropagation()}>
        <Title>Login required</Title>

        <Message>
          Please log in or register to continue.
        </Message>

        <ButtonGroup>
          <PrimaryButton onClick={goToLogin}>
            Log in
          </PrimaryButton>

          <SecondaryButton onClick={goToRegister}>
            Register
          </SecondaryButton>
        </ButtonGroup>

        <CloseButton onClick={onClose}>
          Cancel
        </CloseButton>
      </Modal>
    </Overlay>
  );
}

export default LoginRequiredModal;