import styled from "styled-components";
import { Link } from "react-router-dom";

export const Page = styled.main`
  width: 100%;
  max-width: 900px;
  margin: 0 auto;
  padding: 32px 24px 48px;

  @media (max-width: 600px) {
    padding: 24px 16px 40px;
  }
`;

export const Header = styled.div`
  margin-bottom: 20px;
`;

export const BackLink = styled(Link)`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  color: var(--text-secondary);
  text-decoration: none;
  font-size: 14px;
  margin-bottom: 16px;

  &:hover {
    color: var(--primary);
  }
`;

export const Title = styled.h1`
  margin: 0 0 10px;
  font-size: 30px;
  color: var(--text-primary);
`;

export const SubtitleText = styled.p`
  margin: 0;
  color: var(--text-secondary);
  font-size: 16px;
`;

export const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 18px;
  padding: 26px;
  border: 1px solid var(--border);
  border-radius: var(--radius-md);
  background: var(--surface);
  box-shadow: var(--shadow-sm);

  @media (max-width: 600px) {
    padding: 20px 16px;
  }
`;

export const FieldGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

export const Label = styled.label`
  font-size: 14px;
  font-weight: 600;
  color: var(--text-primary);
`;

export const Required = styled.span`
  color: var(--error);
`;

export const Input = styled.input`
  width: 100%;
  box-sizing: border-box;
  min-height: 46px;
  padding: 11px 13px;
  border: 1px solid var(--border);
  border-radius: var(--radius-sm);
  background: var(--surface);
  font-size: 15px;
  outline: none;

  &:focus {
    border-color: var(--primary);
    box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.12);
  }
`;

export const Select = styled.select`
  width: 100%;
  box-sizing: border-box;
  min-height: 46px;
  padding: 11px 13px;
  border: 1px solid var(--border);
  border-radius: var(--radius-sm);
  background: var(--surface);
  font-size: 15px;
  outline: none;

  &:focus {
    border-color: var(--primary);
    box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.12);
  }
`;

export const EditorHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-bottom: 1px solid var(--border);
  padding-bottom: 8px;
  margin-bottom: 6px;
`;

export const TabGroup = styled.div`
  display: flex;
  gap: 4px;
`;

export const TabButton = styled.button<{ $active: boolean }>`
  padding: 6px 14px;
  font-size: 13px;
  font-weight: 600;
  border-radius: var(--radius-sm);
  border: 1px solid ${({ $active }) => ($active ? "var(--primary)" : "transparent")};
  background: ${({ $active }) => ($active ? "var(--primary-soft)" : "transparent")};
  color: ${({ $active }) => ($active ? "var(--primary-dark)" : "var(--text-secondary)")};
  cursor: pointer;
  transition: all 0.15s ease;

  &:hover {
    color: var(--text-primary);
    background: var(--page-bg);
  }
`;

export const Toolbar = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 4px;
  padding: 6px 8px;
  background: var(--page-bg);
  border: 1px solid var(--border);
  border-radius: var(--radius-sm);
  margin-bottom: 6px;
`;

export const ToolButton = styled.button`
  padding: 4px 8px;
  min-width: 30px;
  height: 28px;
  font-size: 12px;
  font-weight: 600;
  border: 1px solid var(--border);
  border-radius: 4px;
  background: var(--surface);
  color: var(--text-primary);
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  transition: all 0.15s ease;

  &:hover {
    background: #e2e8f0;
    border-color: #cbd5e1;
  }
`;

export const ToolbarDivider = styled.div`
  width: 1px;
  height: 18px;
  background: var(--border);
  margin: 0 4px;
`;

export const TextArea = styled.textarea`
  width: 100%;
  min-height: 280px;
  box-sizing: border-box;
  padding: 14px;
  border: 1px solid var(--border);
  border-radius: var(--radius-sm);
  background: var(--surface);
  font-size: 15px;
  line-height: 1.6;
  resize: vertical;
  outline: none;
  font-family: inherit;

  &:focus {
    border-color: var(--primary);
    box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.12);
  }
`;

export const HtmlPreviewBox = styled.div`
  min-height: 280px;
  padding: 16px 20px;
  border: 1px solid var(--border);
  border-radius: var(--radius-sm);
  background: var(--surface);
  font-size: 16px;
  line-height: 1.7;
  color: var(--text-primary);
  overflow-y: auto;

  h1, h2, h3, h4 {
    margin-top: 1.1em;
    margin-bottom: 0.4em;
    font-weight: 700;
    color: var(--text-primary);
  }
  h1 { font-size: 1.75em; border-bottom: 1px solid var(--border); padding-bottom: 0.3em; }
  h2 { font-size: 1.45em; border-bottom: 1px solid var(--border); padding-bottom: 0.2em; }
  h3 { font-size: 1.25em; }

  p {
    margin: 0.8em 0;
  }

  blockquote {
    border-left: 4px solid var(--primary);
    margin: 1em 0;
    color: var(--text-secondary);
    font-style: italic;
    background: var(--page-bg);
    padding: 8px 14px;
    border-radius: 0 4px 4px 0;
  }

  ul, ol {
    margin: 0.8em 0;
    padding-left: 24px;
  }

  li {
    margin-bottom: 4px;
  }

  pre {
    background: #0f172a;
    color: #e2e8f0;
    padding: 14px 16px;
    border-radius: 6px;
    overflow-x: auto;
    font-family: monospace;
    font-size: 14px;
    margin: 1em 0;
  }

  code {
    background: var(--page-bg);
    padding: 2px 6px;
    border-radius: 4px;
    font-family: monospace;
    font-size: 0.9em;
    color: #be185d;
  }

  pre code {
    background: transparent;
    color: inherit;
    padding: 0;
  }

  a {
    color: var(--primary);
    text-decoration: underline;
  }

  hr {
    border: none;
    border-top: 1px solid var(--border);
    margin: 1.5em 0;
  }
`;

export const ImageUploadContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
`;

export const FileInputWrapper = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  flex-wrap: wrap;
`;

export const FileUploadButton = styled.label`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 10px 18px;
  background: var(--primary-soft);
  color: var(--primary-dark);
  border: 1px solid #bfdbfe;
  border-radius: var(--radius-sm);
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.15s ease;

  &:hover {
    background: #bfdbfe;
  }

  input[type="file"] {
    display: none;
  }
`;

export const RemoveImageButton = styled.button`
  padding: 9px 14px;
  background: #fef2f2;
  color: var(--error);
  border: 1px solid #fecaca;
  border-radius: var(--radius-sm);
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.15s ease;

  &:hover {
    background: #fee2e2;
  }
`;

export const ImagePreview = styled.img`
  width: min(100%, 520px);
  max-width: 100%;
  aspect-ratio: 16 / 9;
  object-fit: cover;
  border-radius: var(--radius-sm);
  border: 1px solid var(--border);
  background: var(--page-bg);
  margin-top: 8px;
`;

export const ButtonSection = styled.div`
  display: flex;
  justify-content: flex-end;
  gap: 10px;
  margin-top: 4px;

  @media (max-width: 480px) {
    flex-direction: column-reverse;
  }
`;

export const CancelButton = styled(Link)`
  min-height: 44px;
  padding: 10px 16px;
  border: 1px solid var(--border);
  border-radius: var(--radius-sm);
  background: var(--surface);
  color: var(--text-primary);
  font-size: 15px;
  font-weight: 600;
  text-decoration: none;
  display: inline-flex;
  align-items: center;

  &:hover {
    background: var(--page-bg);
  }
`;

export const SaveButton = styled.button`
  min-height: 44px;
  padding: 10px 18px;
  border: none;
  border-radius: var(--radius-sm);
  background: var(--primary);
  color: var(--surface);
  font-size: 15px;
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

export const ErrorMessage = styled.p`
  color: var(--error);
  margin: 0;
  padding: 10px 14px;
  background: #fef2f2;
  border: 1px solid #fecaca;
  border-radius: var(--radius-sm);
`;

export const SuccessMessage = styled.p`
  color: var(--success);
  margin: 0;
  padding: 10px 14px;
  background: #f0fdf4;
  border: 1px solid #bbf7d0;
  border-radius: var(--radius-sm);
`;

export const HelperText = styled.small`
  color: var(--text-secondary);
  font-size: 12px;
`;
