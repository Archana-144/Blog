import styled from "styled-components";

export const Page = styled.main`
  width: 100%;
  max-width: 1040px;
  margin: 0 auto;
  padding: 32px 24px 56px;

  @media (max-width: 600px) {
    padding: 20px 14px 40px;
  }
`;

export const PostContainer = styled.article`
  max-width: 880px;
  width: 100%;
  margin: 0 auto;
  padding: 32px 40px;
  border: 1px solid var(--border);
  border-radius: var(--radius-md);
  background: var(--surface);
  box-shadow: var(--shadow-sm);

  @media (max-width: 600px) {
    padding: 22px 18px;
  }
`;


export const AuthorSection = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;

  @media (max-width: 600px) {
    flex-direction: column;
    align-items: flex-start;
    gap: 8px;
  }
`;

export const Author = styled.div`
  font-size: 16px;
  font-weight: 600;
  color: var(--text-primary);
`;

export const DateText = styled.div`
  font-size: 14px;
  color: var(--text-secondary);
`;


export const Title = styled.h1`
  margin: 0 0 14px;
  font-size: 42px;
  line-height: 1.2;
  color: var(--text-primary);

  @media (max-width: 600px) {
    font-size: 32px;
  }
`;

export const Subtitle = styled.p`
  margin: 0 0 28px;
  font-size: 20px;
  line-height: 1.6;
  color: var(--text-secondary);
`;


export const PostImage = styled.img`
  width: 100%;
  aspect-ratio: 16 / 9;
  max-height: 460px;
  object-fit: cover;
  display: block;
  margin: 0 auto 24px;
  border: 1px solid var(--border);
  border-radius: var(--radius-sm);
  background: var(--page-bg);
`;


export const MetaSection = styled.div`
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
  margin-bottom: 24px;
`;

export const Meta = styled.span`
  padding: 7px 12px;
  border-radius: var(--radius-sm);
  background: var(--primary-soft);
  color: var(--primary-dark);
  font-size: 14px;
`;


export const Content = styled.div`
  max-width: 72ch;
  font-size: 18px;
  line-height: 1.8;
  color: var(--text-primary);
  margin-bottom: 28px;
  word-break: break-word;

  h1, h2, h3, h4 {
    margin-top: 1.4em;
    margin-bottom: 0.5em;
    font-weight: 700;
    color: var(--text-primary);
    line-height: 1.3;
  }
  h1 { font-size: 2em; border-bottom: 1px solid var(--border); padding-bottom: 0.3em; }
  h2 { font-size: 1.6em; border-bottom: 1px solid var(--border); padding-bottom: 0.2em; }
  h3 { font-size: 1.35em; }
  h4 { font-size: 1.15em; }

  p {
    margin: 1em 0;
  }

  blockquote {
    border-left: 4px solid var(--primary);
    margin: 1.4em 0;
    color: var(--text-secondary);
    font-style: italic;
    background: var(--page-bg);
    padding: 12px 18px;
    border-radius: 0 var(--radius-sm) var(--radius-sm) 0;
  }

  ul, ol {
    margin: 1em 0;
    padding-left: 28px;
  }

  li {
    margin-bottom: 6px;
  }

  pre {
    background: #0f172a;
    color: #e2e8f0;
    padding: 16px 20px;
    border-radius: var(--radius-sm);
    overflow-x: auto;
    font-family: monospace;
    font-size: 15px;
    margin: 1.4em 0;
    line-height: 1.5;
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
    &:hover {
      color: var(--primary-dark);
    }
  }

  hr {
    border: none;
    border-top: 1px solid var(--border);
    margin: 2em 0;
  }

  img {
    max-width: 100%;
    height: auto;
    border-radius: var(--radius-sm);
    margin: 1.2em 0;
  }
`;

// =====================================================
// ACTION SECTION
// =====================================================

export const ActionSection = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
  padding: 18px 0;
  border-top: 1px solid var(--border);
  border-bottom: 1px solid var(--border);
`;

export const ActionButton = styled.button`
  min-width: 58px;
  height: 42px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  padding: 0 12px;
  border: 1px solid var(--border);
  border-radius: var(--radius-sm);
  background: var(--surface);
  font-size: 16px;
  color: var(--text-secondary);
  cursor: pointer;

  &:hover {
    border-color: var(--primary);
    background: var(--primary-soft);
    color: var(--primary-dark);
  }
`;

export const BookmarkButton = styled.button<{ $active: boolean }>`
  min-width: 58px;
  height: 42px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0 12px;
  border: 1px solid var(--border);
  border-radius: var(--radius-sm);
  background: var(--surface);
  font-size: 19px;
  cursor: pointer;

  opacity: ${({ $active }) => ($active ? 1 : 0.75)};

  &:hover {
    opacity: 1;
    border-color: var(--primary);
    background: var(--primary-soft);
  }
`;

export const EditButton = styled.button`
  border: 1px solid var(--border);
  background: var(--page-bg);
  padding: 6px 14px;
  border-radius: 6px;
  font-size: 14px;
  font-weight: 500;
  color: var(--text-primary);
  cursor: pointer;
  margin-left: auto;
  display: flex;
  align-items: center;
  gap: 6px;
  transition: all 0.15s ease;

  &:hover {
    background: var(--primary-dark);
    color: var(--surface);
    border-color: var(--primary-dark);
  }
`;



export const CommentsSection = styled.section`
  margin-top: 32px;
  padding-top: 24px;
  border-top: 1px solid var(--border);
`;

export const CommentsTitle = styled.h2`
  margin: 0 0 25px;
  font-size: 25px;
  color: var(--text-primary);
`;


export const CommentForm = styled.form`
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-bottom: 35px;
`;

export const CommentInput = styled.textarea`
  width: 100%;
  min-height: 110px;
  box-sizing: border-box;
  padding: 14px;

  border: 1px solid var(--border);
  border-radius: var(--radius-sm);
  background: var(--surface);

  resize: vertical;

  font-family: inherit;
  font-size: 16px;
  line-height: 1.5;

  outline: none;

  &:focus {
    border-color: var(--primary);
    box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.12);
  }
`;

export const CommentButton = styled.button`
  align-self: flex-end;

  padding: 11px 20px;

  border: none;
  border-radius: var(--radius-sm);

  background: var(--primary);
  color: var(--surface);

  font-size: 16px;

  cursor: pointer;

  &:hover {
    background: var(--primary-hover);
  }

  &:disabled {
    background: #94a3b8;
    cursor: not-allowed;
  }
`;



export const CommentItem = styled.div`
  padding: 20px 0;
  border-bottom: 1px solid var(--border);
`;

export const CommentHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;

  margin-bottom: 8px;

  @media (max-width: 600px) {
    flex-direction: column;
    align-items: flex-start;
    gap: 4px;
  }
`;

export const CommentAuthor = styled.span`
  font-size: 14px;
  font-weight: 600;
  color: var(--text-primary);
`;

export const DeleteCommentButton = styled.button`
  margin-left: 10px;
  padding: 4px 8px;
  border: 1px solid var(--border);
  border-radius: var(--radius-sm);
  background: var(--surface);
  color: var(--error);
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;

  &:hover:not(:disabled) {
    border-color: var(--error);
    background: #fef2f2;
  }

  &:disabled {
    color: var(--text-secondary);
    cursor: wait;
  }
`;

export const BackButton = styled.button`
  min-height: 38px;
  margin-bottom: 16px;
  padding: 7px 11px;
  border: 1px solid var(--border);
  border-radius: var(--radius-sm);
  background: var(--surface);
  color: var(--text-secondary);
  font-weight: 600;
  cursor: pointer;

  &:hover {
    border-color: var(--primary);
    background: var(--primary-soft);
    color: var(--primary-dark);
  }
`;

export const CommentDate = styled.span`
  font-size: 14px;
  color: var(--text-secondary);
`;

export const CommentText = styled.p`
  margin: 0;

  font-size: 16px;
  line-height: 1.6;

  color: var(--text-secondary);
`;


export const Message = styled.p`
  text-align: center;
  color: var(--text-secondary);
  font-size: 16px;
`;

export const ErrorMessage = styled.p`
  margin: 0;
  color: var(--error);
  font-size: 15px;
`;

export const EmptyComments = styled.p`
  color: var(--text-secondary);
  font-size: 16px;
`;
