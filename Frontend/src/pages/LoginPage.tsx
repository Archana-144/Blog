import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { login } from "../services/authService";
import {
  Page,
  AuthCard,
  Title,
  Form,
  Input,
  Button,
  ErrorMessage,
} from "./LoginPage.styles";

function LoginPage() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");

  const navigate = useNavigate();

  async function handleLogin(
    e: React.SyntheticEvent
  ) {
    e.preventDefault();

    if (!email.trim()) {
      setError("Email is required.");
      return;
    }

    try {
      setError("");

      const user = await login(email.trim());

      if (user.isAdmin) {
        navigate("/admin");
      } else {
        navigate("/");
      }
    } catch (err: unknown) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError("Login failed. Please check your email.");
      }
    }
  }

  return (
    <Page>
      <AuthCard>
        <Title>Log in to WriteSphere</Title>

        <Form onSubmit={handleLogin}>
          <Input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(event) =>
              setEmail(event.target.value)
            }
          />

          <Button type="submit">
            Log in
          </Button>

          {error && (
            <ErrorMessage>
              {error}
            </ErrorMessage>
          )}
        </Form>
      </AuthCard>
    </Page>
  );
}

export default LoginPage;