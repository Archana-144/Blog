import styled from "styled-components";
import { Link } from "react-router-dom";

export const Card = styled.article`
  width: 100%;
  display: grid;
  grid-template-columns: minmax(0, 1fr) 260px;
  grid-template-areas: "content image" "meta image" "actions image";
  gap: 16px 24px;
  border: 1px solid var(--border);
  border-radius: var(--radius-md);
  padding: 20px 22px;
  background: var(--surface);
  cursor: pointer;
  box-shadow: var(--shadow-sm);
  transition: box-shadow 0.15s ease, border-color 0.15s ease;

  &:hover {
    border-color: #cbd5e1;
    box-shadow: var(--shadow-md);
  }

  @media (max-width: 700px) {
    grid-template-columns: minmax(0, 1fr);
    grid-template-areas: "content" "image" "meta" "actions";
    gap: 14px;
    padding: 16px;
  }
`;

export const PostMain = styled.div`
  grid-area: content;
  min-width: 0;
`;

export const AuthorSection = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 10px;
  margin-bottom: 16px;
`;

export const AuthorDetails = styled.div`
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 10px;
`;

export const AuthorLink = styled(Link)`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  color: inherit;
  text-decoration: none;

  &:hover span:last-child {
    text-decoration: underline;
  }
`;

export const AuthorIcon = styled.span`
  width: 30px;
  height: 30px;
  flex: 0 0 30px;
  display: grid;
  place-items: center;
  border-radius: 50%;
  background: var(--primary-soft);
  font-size: 16px;
`;

export const Author = styled.span`
  font-size: 16px;
  font-weight: 600;
  color: var(--text-primary);
`;

export const DateText = styled.div`
  font-size: 14px;
  color: var(--text-secondary);
`;

export const FollowButton = styled.button<{ $following: boolean }>`
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 6px 11px;
  border: 1px solid ${({ $following }) => ($following ? "var(--border)" : "var(--primary)")};
  border-radius: var(--radius-sm);
  background: ${({ $following }) => ($following ? "var(--page-bg)" : "var(--primary)")};
  color: ${({ $following }) => ($following ? "var(--text-primary)" : "var(--surface)")};
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
`;

export const Title = styled.h2`
  margin: 0 0 10px;
  font-size: 26px;
  line-height: 1.25;
  color: var(--text-primary);
`;

export const Subtitle = styled.p`
  margin: 0 0 20px;
  font-size: 18px;
  line-height: 1.6;
  color: var(--text-secondary);
`;

export const PostImage = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
`;

export const PostImageFrame = styled.div`
  grid-area: image;
  width: 100%;
  aspect-ratio: 16 / 10;
  align-self: center;
  overflow: hidden;
  border: 1px solid var(--border);
  border-radius: var(--radius-sm);
  background: var(--page-bg);

  @media (max-width: 700px) {
    aspect-ratio: 16 / 7;
  }
`;

export const ImagePlaceholder = styled.div`
  width: 100%;
  height: 100%;
  display: grid;
  place-items: center;
  color: #94a3b8;
  font-size: 24px;
`;

export const MetaSection = styled.div`
  grid-area: meta;
  display: flex;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
`;

export const Meta = styled.span`
  padding: 6px 10px;
  border-radius: var(--radius-sm);
  background: var(--primary-soft);
  color: var(--primary-dark);
  font-size: 14px;
`;

export const ActionSection = styled.div`
  grid-area: actions;
  display: flex;
  align-items: center;
  gap: 10px;
  min-height: 40px;
  border-top: 1px solid var(--border);
  padding-top: 12px;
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
  font-size: 17px;
  cursor: pointer;
  opacity: 1;
  transition: opacity 0.2s ease, background 0.2s ease, border-color 0.2s ease;
color: ${({ $active }) =>
  $active ? "var(--primary)" : "var(--text-primary)"};
  &:hover {
    opacity: 1;
    border-color: var(--primary);
    background: var(--primary-soft);
  }
`;

export const StatusBadge = styled.span<{ $variant?: string }>`
  padding: 4px 8px;
  border-radius: var(--radius-sm);
  font-size: 12px;
  font-weight: 600;
  background: ${({ $variant }) =>
    $variant === "draft" ? "#fef3c7" : "var(--page-bg)"};
  color: ${({ $variant }) =>
    $variant === "draft" ? "#92400e" : "var(--text-primary)"};
`;

export const EditButton = styled.button`
  border: 1px solid var(--border);
  background: var(--page-bg);
  padding: 4px 10px;
  border-radius: 6px;
  font-size: 13px;
  font-weight: 500;
  color: var(--text-primary);
  cursor: pointer;
  margin-left: auto;
  display: flex;
  align-items: center;
  gap: 4px;
  transition: all 0.15s ease;

  &:hover {
    background: var(--primary-dark);
    color: var(--surface);
    border-color: var(--primary-dark);
  }
`;
