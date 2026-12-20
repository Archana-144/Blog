import styled from "styled-components";
import { Link } from "react-router-dom";

export const Page = styled.main`
  width: 100%;
  max-width: 1120px;
  margin: 0 auto;
  padding: 28px 24px 48px;

  @media (max-width: 600px) {
    padding: 20px 16px 40px;
  }
`;

export const ProfileHeader = styled.header`
  padding: 24px;
  border: 1px solid var(--border);
  border-radius: var(--radius-md);
  background: var(--surface);
  box-shadow: var(--shadow-sm);
  margin-bottom: 24px;
`;

export const ProfileIdentity = styled.div`
  display: flex;
  align-items: center;
  gap: 16px;
  flex-wrap: wrap;
`;

export const ProfileInfo = styled.div`
  min-width: 0;
  flex: 1;
`;

export const AvatarPlaceholder = styled.div`
  width: 80px;
  height: 80px;
  border-radius: 50%;
  flex: 0 0 72px;
  background: var(--primary-dark);
  color: var(--surface);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 32px;
  font-weight: 700;
  margin: 0;
  text-transform: uppercase;
  box-shadow: var(--shadow-sm);
`;

export const ProfileName = styled.h1`
  margin: 0 0 6px;
  font-size: 28px;
  font-weight: 700;
  color: var(--text-primary);
`;

export const ProfileEmail = styled.p`
  margin: 0 0 20px;
  font-size: 15px;
  color: var(--text-secondary);
`;

export const FollowButton = styled.button<{ $following: boolean }>`
  min-height: 40px;
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 8px 14px;
  border: 1px solid ${({ $following }) => ($following ? "var(--border)" : "var(--primary)")};
  border-radius: var(--radius-sm);
  background: ${({ $following }) => ($following ? "var(--surface)" : "var(--primary)")};
  color: ${({ $following }) => ($following ? "var(--text-primary)" : "var(--surface)")};
  font-weight: 600;
  cursor: pointer;

  &:hover {
    background: ${({ $following }) => ($following ? "var(--page-bg)" : "var(--primary-hover)")};
  }
`;

export const StatsBar = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  justify-content: flex-start;
  gap: 28px;
  margin-top: 20px;
  flex-wrap: wrap;
`;

export const StatItem = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2px;
`;

export const StatButton = styled.button`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2px;
  padding: 2px 4px;
  border: 0;
  border-radius: var(--radius-sm);
  background: transparent;
  cursor: pointer;

  &:hover span {
    color: var(--primary);
  }

  &:disabled {
    cursor: default;
  }
`;

export const StatNumber = styled.span`
  font-size: 22px;
  font-weight: 700;
  color: var(--text-primary);
`;

export const StatLabel = styled.span`
  font-size: 13px;
  color: var(--text-secondary);
  text-transform: uppercase;
  letter-spacing: 0.5px;
  font-weight: 500;
`;

export const TabsNav = styled.nav`
  display: flex;
  align-items: center;
  border-bottom: 1px solid var(--border);
  margin-bottom: 20px;
  gap: 4px;
  overflow-x: auto;
`;

export const TabButton = styled.button<{ $active: boolean }>`
  background: none;
  border: none;
  padding: 12px 18px;
  font-size: 15px;
  font-weight: ${({ $active }) => ($active ? 600 : 500)};
  color: ${({ $active }) => ($active ? "var(--primary-dark)" : "var(--text-secondary)")};
  cursor: pointer;
  position: relative;
  display: flex;
  align-items: center;
  gap: 8px;
  white-space: nowrap;
  transition: all 0.15s ease;

  &:hover {
    color: var(--primary);
  }

  &::after {
    content: "";
    position: absolute;
    bottom: -1px;
    left: 0;
    right: 0;
    height: 2px;
    background: ${({ $active }) => ($active ? "var(--primary)" : "transparent")};
    transition: background 0.15s ease;
  }
`;

export const CountBadge = styled.span<{ $active: boolean }>`
  font-size: 12px;
  padding: 2px 8px;
  border-radius: var(--radius-sm);
  background: ${({ $active }) => ($active ? "var(--primary-soft)" : "var(--page-bg)")};
  color: ${({ $active }) => ($active ? "var(--primary-dark)" : "var(--text-secondary)")};
  font-weight: 600;
`;

export const PostGrid = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

export const EmptyState = styled.div`
  text-align: center;
  padding: 60px 20px;
  background: var(--surface);
  border: 1px dashed var(--border);
  border-radius: var(--radius-md);
  color: var(--text-secondary);
`;

export const EmptyTitle = styled.h3`
  margin: 0 0 8px;
  font-size: 18px;
  color: var(--text-primary);
`;

export const EmptySubtitle = styled.p`
  margin: 0 0 20px;
  font-size: 14px;
  color: var(--text-secondary);
  max-width: 480px;
  margin-left: auto;
  margin-right: auto;
  line-height: 1.5;
`;

export const ActionLink = styled(Link)`
  display: inline-block;
  padding: 10px 16px;
  background: var(--primary);
  color: var(--surface);
  border-radius: var(--radius-sm);
  text-decoration: none;
  font-size: 14px;
  font-weight: 500;
  transition: background 0.15s ease;

  &:hover {
    background: var(--primary-hover);
  }
`;

export const Message = styled.p`
  text-align: center;
  color: var(--text-secondary);
  font-size: 16px;
  padding: 40px 0;
`;

export const ErrorMessage = styled.p`
  text-align: center;
  color: var(--error);
  font-size: 15px;
  padding: 20px 0;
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

export const FollowModalOverlay = styled.div`
  position: fixed;
  inset: 0;
  z-index: 1000;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
  background: rgba(15, 23, 42, 0.42);
`;

export const FollowModal = styled.section`
  width: 100%;
  max-width: 460px;
  max-height: min(620px, calc(100vh - 40px));
  display: flex;
  flex-direction: column;
  overflow: hidden;
  border: 1px solid var(--border);
  border-radius: var(--radius-md);
  background: var(--surface);
  box-shadow: var(--shadow-md);
`;

export const FollowModalHeader = styled.header`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 18px 20px;
  border-bottom: 1px solid var(--border);
`;

export const FollowModalTitle = styled.h2`
  margin: 0;
  color: var(--text-primary);
  font-size: 19px;
`;

export const CloseModalButton = styled.button`
  width: 36px;
  height: 36px;
  flex: 0 0 36px;
  border: 1px solid var(--border);
  border-radius: var(--radius-sm);
  background: var(--surface);
  color: var(--text-secondary);
  font-size: 20px;
  cursor: pointer;

  &:hover {
    background: var(--page-bg);
    color: var(--text-primary);
  }
`;

export const FollowList = styled.div`
  overflow-y: auto;
  overscroll-behavior: contain;
`;

export const FollowRow = styled.div`
  min-height: 68px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 10px 20px;
  border-bottom: 1px solid var(--border);

  &:last-child {
    border-bottom: 0;
  }
`;

export const FollowIdentityLink = styled(Link)`
  min-width: 0;
  display: flex;
  align-items: center;
  gap: 10px;
  color: var(--text-primary);
  text-decoration: none;

  &:hover span:last-child {
    color: var(--primary);
  }
`;

export const FollowAvatar = styled.span`
  width: 36px;
  height: 36px;
  flex: 0 0 36px;
  display: grid;
  place-items: center;
  border-radius: 50%;
  background: var(--primary-soft);
  color: var(--primary-dark);
  font-size: 16px;
  font-weight: 700;
  text-transform: uppercase;
`;

export const FollowPersonName = styled.span`
  overflow: hidden;
  font-weight: 600;
  text-overflow: ellipsis;
  white-space: nowrap;
`;

export const YouBadge = styled.span`
  flex: 0 0 auto;
  padding: 3px 7px;
  border-radius: var(--radius-sm);
  background: var(--primary-soft);
  color: var(--primary-dark);
  font-size: 12px;
  font-weight: 600;
`;

export const RelationButton = styled.button<{ $following: boolean }>`
  min-height: 36px;
  flex: 0 0 auto;
  padding: 7px 11px;
  border: 1px solid ${({ $following }) => ($following ? "var(--border)" : "var(--primary)")};
  border-radius: var(--radius-sm);
  background: ${({ $following }) => ($following ? "var(--surface)" : "var(--primary)")};
  color: ${({ $following }) => ($following ? "var(--text-primary)" : "var(--surface)")};
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;

  &:hover {
    background: ${({ $following }) => ($following ? "var(--page-bg)" : "var(--primary-hover)")};
  }
`;

export const EmptyFollowList = styled.p`
  padding: 28px 20px;
  color: var(--text-secondary);
  text-align: center;
`;
