
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  sendOtp,
  verifyOtp,
  resendOtp,
} from "../services/authService";
import {
  Page,
  AuthCard,
  Title,
  Subtitle,
  Form,
  Input,
  Button,
  SecondaryButton,
  ErrorMessage,
  SuccessMessage,
  OtpInfo,
  BackButton,
} from "./RegisterPage.styles";


// REGISTER PAGE

function RegisterPage() {

  const navigate = useNavigate();

  
  // STATE
 
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const [otpCode, setOtpCode] = useState("");
  const [otpSent, setOtpSent] = useState(false);

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [loading, setLoading] = useState(false);


 
  // SEND OTP
 
  async function handleSendOtp(
    e: React.SyntheticEvent
  ) {

    e.preventDefault();

    // Frontend validation
    if (!name.trim()) {
      setError("Name is required.");
      return;
    }

    if (!email.trim()) {
      setError("Email is required.");
      return;
    }

    try {

      setLoading(true);
      setError("");
      setSuccess("");

      // Call authService
      await sendOtp(email.trim());

      // Show OTP screen
      setOtpSent(true);

      setSuccess(
        "OTP sent successfully. Please check your email."
      );

    } catch (err: unknown) {

      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError("Failed to send OTP. Please try again.");
      }

    } finally {

      setLoading(false);

    }
  }


  // VERIFY OTP
 
  async function handleVerifyOtp(
    e: React.SyntheticEvent
  ) {

    e.preventDefault();

    // Frontend validation

    if (!otpCode.trim()) {
      setError("Please enter the OTP.");
      return;
    }

    try {

      setLoading(true);
      setError("");
      setSuccess("");

      // Verify OTP
      await verifyOtp(
        name.trim(),
        email.trim(),
        otpCode.trim()
      );

      /*
       * verifyOtp():
       * 1. Verifies the OTP
       * 2. Creates the user
       * 3. Calls login(email)
       * 4. Stores logged-in user in localStorage
       */

      navigate("/");

    } catch (error) {

      setError(
        "Invalid or expired OTP. Please try again."
      );

    } finally {

      setLoading(false);

    }
  }


 
  // RESEND OTP
 

  async function handleResendOtp() {

    try {

      setLoading(true);
      setError("");
      setSuccess("");

      await resendOtp(email.trim());

      setSuccess(
        "A new OTP has been sent to your email."
      );

    } catch (err: unknown) {

      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError("Failed to resend OTP. Please try again.");
      }

    } finally {

      setLoading(false);

    }
  }


 
  // BACK TO REGISTRATION

  function handleBack() {

    setOtpSent(false);
    setOtpCode("");
    setError("");
    setSuccess("");

  }


  
  // OTP SCREEN

  if (otpSent) {

    return (
      <Page>

        <AuthCard>

          <Title>
            Verify your email
          </Title>

          <Subtitle>
            Enter the OTP sent to your email.
          </Subtitle>

          <OtpInfo>
            We sent a verification code to:
            <br />
            <strong>{email}</strong>
          </OtpInfo>

          <Form onSubmit={handleVerifyOtp}>

            <Input
              type="text"
              placeholder="Enter OTP"
              value={otpCode}
              onChange={(event) =>
                setOtpCode(event.target.value)
              }
            />

            <Button type="submit" disabled={loading}>
              
              {loading
                ? "Verifying..."
                : "Verify OTP"}
            </Button>

            <SecondaryButton
              type="button"
              onClick={handleResendOtp}
              disabled={loading}
            >
              Resend OTP
            </SecondaryButton>

            <BackButton
              type="button"
              onClick={handleBack}
            >
              ← Change name or email
            </BackButton>

            {success && (
              <SuccessMessage>
                {success}
              </SuccessMessage>
            )}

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


 
  // REGISTRATION SCREEN
  
  return (

    <Page>

      <AuthCard>

        <Title>
          Join WriteSphere
        </Title>

        <Subtitle>
          Create your account to start sharing.
        </Subtitle>

        <Form onSubmit={handleSendOtp}>

          <Input
            type="text"
            placeholder="Enter your name"
            value={name}
            onChange={(event) =>
              setName(event.target.value)
            }
          />

          <Input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(event) =>
              setEmail(event.target.value)
            }
          />

          <Button type="submit"disabled={loading}>
           
            {loading
              ? "Sending OTP..."
              : "Continue"}
          </Button>

          {success && (
            <SuccessMessage>
              {success}
            </SuccessMessage>
          )}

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


export default RegisterPage;