const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ||
  (import.meta.env.DEV ? "/api" : "http://localhost:5252/api");

export interface LoggedInUser {
  userGuid: string;
  name: string;
  email: string;
  isAdmin?: boolean;
}

const USER_STORAGE_KEY = "writesphereUser";


// LOGIN

export async function login( email: string): Promise<LoggedInUser>
 {
  const response = await fetch(
    `${API_BASE_URL}/User/login`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email,
      }),
    }
  );

  if (!response.ok) {
    const errorData = await response.json().catch(() => null);
    throw new Error( errorData?.detail ||errorData?.message || "Login Failed");
  }

  const user: LoggedInUser = await response.json();

  localStorage.setItem(
    USER_STORAGE_KEY,
    JSON.stringify(user)
  );

  return user;
}



// SEND OTP

export async function sendOtp( email: string): Promise<void>
 
 {
  const response = await fetch(
    `${API_BASE_URL}/User/send-otp?email=${encodeURIComponent(email)}`,
    {
      method: "POST",
    }
  );

  if (!response.ok) {
    const errorData = await response.json().catch(() => null);
    throw new Error( errorData?.detail ||errorData?.message || "Failed to send OTP");
  }
}



// VERIFY OTP


export async function verifyOtp(
  name: string,
  email: string,
  otpCode: string
): Promise<LoggedInUser> {

  const response = await fetch(
    `${API_BASE_URL}/User/verify-otp`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        name,
        email,
        otpCode,
      }),
    }
  );

  if (!response.ok) {
    throw new Error("OTP verification failed");
  }

  /*
   * OTP verification is successful.
   *
   * Now using  the existing login API to get
   * userGuid, name and email.
   */
  const user = await login(email);

  return user;
}



// RESEND OTP


export async function resendOtp(
  email: string
): Promise<void> {

  const response = await fetch(
    `${API_BASE_URL}/User/resend-otp?email=${encodeURIComponent(email)}`,
    {
      method: "POST",
    }
  );

  if (!response.ok) {
    const errorData = await response.json().catch(() => null);
    throw new Error( errorData?.detail  ||errorData?.message || "Failed to resend OTP");
  }
}



// GET LOGGED-IN USER

export function getLoggedInUser(): LoggedInUser | null
 {
  const storedUser = localStorage.getItem(USER_STORAGE_KEY);
   
  if (!storedUser) {
    return null;
  }

  return JSON.parse(storedUser);
}



// LOGOUT


export function logout(): void {
  localStorage.removeItem(USER_STORAGE_KEY);
}



// CHECK LOGIN


export function isLoggedIn(): boolean {
  return getLoggedInUser() !== null;
}


// CHECK ADMIN


export function isAdmin(): boolean {
  const user = getLoggedInUser();
  return Boolean(user?.isAdmin);
}