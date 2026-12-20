import styled from "styled-components";

export const Overlay = styled.div`
  position: fixed;
  inset: 0;

  display: flex;
  align-items: center;
  justify-content: center;

  background: rgba(15, 23, 42, 0.42);

  z-index: 1000;
`;

export const Modal = styled.div`
  width: 400px;
  max-width: calc(100% - 40px);

  padding: 32px;

  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius-md);

  text-align: center;

  box-shadow: var(--shadow-md);
`;

export const Title = styled.h2`
  margin: 0 0 12px;
`;

export const Message = styled.p`
  margin: 0 0 24px;
  color: var(--text-secondary);
`;

export const ButtonGroup = styled.div`
  display: flex;
  justify-content: center;
  gap: 12px;
`;

export const PrimaryButton = styled.button`
  padding: 11px 20px;

  border: none;
  border-radius: var(--radius-sm);

  background: var(--primary);
  color: var(--surface);

  cursor: pointer;
  font-size: 14px;

  &:hover {
    background: var(--primary-hover);
  }
`;

export const SecondaryButton = styled.button`
  padding: 11px 20px;

  border: 1px solid var(--border);
  border-radius: var(--radius-sm);

  background: var(--surface);
  color: var(--text-primary);

  cursor: pointer;
  font-size: 14px;

  &:hover {
    background: var(--page-bg);
  }
`;

export const CloseButton = styled.button`
  margin-top: 20px;

  border: none;
  background: none;

  color: var(--text-secondary);
  cursor: pointer;

  &:hover {
    color: var(--primary-dark);
  }
`;
