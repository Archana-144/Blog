import styled from "styled-components";

export const Page = styled.main`
  width: 100%;
  max-width: 520px;
  min-height: calc(100vh - var(--nav-height));
  margin: 0 auto;
  padding: 32px 24px 48px;
  display: grid;
  place-items: center;

  @media (max-width: 700px) {
    min-height: calc(100vh - 113px);
    padding: 20px 16px 32px;
  }
`;

export const AuthCard = styled.section`
  width: 100%;
  padding: 32px;
  border: 1px solid var(--border);
  border-radius: var(--radius-md);
  background: var(--surface);
  box-shadow: var(--shadow-sm);

  @media (max-width: 480px) {
    padding: 24px 20px;
  }
`;

export const Title = styled.h1`
  text-align: center;
  margin-bottom: 8px;
  font-size: 26px;
  color: var(--text-primary);
`;

export const Subtitle = styled.p`
  text-align: center;
  color: var(--text-secondary);
  margin-bottom: 22px;
`;

export const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 14px;
`;

export const Input = styled.input`
  min-height: 46px;
  padding: 11px 13px;
  border: 1px solid var(--border);
  border-radius: var(--radius-sm);
  background: var(--surface);
  font-size: 16px;
  outline: none;

  &:focus {
    border-color: var(--primary);
    box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.12);
  }
`;

export const Button = styled.button`
  min-height: 46px;
  padding: 11px 14px;
  border: none;
  border-radius: var(--radius-sm);
  background: var(--primary);
  color: var(--surface);
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;

  &:hover {
    background: var(--primary-hover);
  }

  &:disabled {
    background: #94a3b8;
    cursor: not-allowed;
  }
`;

export const SecondaryButton = styled.button`
  padding: 12px;
  min-height: 44px;
  border: 1px solid var(--border);
  border-radius: var(--radius-sm);
  background: var(--surface);
  color: var(--text-primary);
  font-size: 14px;
  cursor: pointer;

  &:hover {
    background: var(--page-bg);
  }

  &:disabled {
    color: #94a3b8;
    cursor: not-allowed;
  }
`;

export const ErrorMessage = styled.p`
  padding: 10px 12px;
  border: 1px solid #fecaca;
  border-radius: var(--radius-sm);
  background: #fef2f2;
  color: var(--error);
  text-align: center;
`;

export const SuccessMessage = styled.p`
  color: var(--success);
  text-align: center;
`;

export const OtpInfo = styled.p`
  text-align: center;
  color: var(--text-secondary);
  line-height: 1.5;
`;

export const BackButton = styled.button`
  border: none;
  background: none;
  color: var(--text-secondary);
  cursor: pointer;
  font-size: 14px;

  &:hover {
    color: var(--primary);
  }
`;
