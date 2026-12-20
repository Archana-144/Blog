import styled from "styled-components";
import { Link } from "react-router-dom";

export const Nav = styled.nav`
  position: sticky;
  top: 0;
  z-index: 100;
  width: 100%;
  height: var(--nav-height);
  border-bottom: 1px solid var(--border);
  background: var(--surface);

  @media (max-width: 700px) {
    height: auto;
  }
`;

export const NavContainer = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  min-height: var(--nav-height);
  padding: 8px 24px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;

  @media (max-width: 700px) {
    align-items: flex-start;
    flex-direction: column;
    padding: 12px 18px;
  }
`;

export const Logo = styled(Link)`
  text-decoration: none;
  color: var(--primary-dark);
  font-size: 22px;
  font-weight: 700;
  white-space: nowrap;
`;

export const NavLinks = styled.div`
  display: flex;
  align-items: center;
  gap: 20px;
  flex-wrap: wrap;

  @media (max-width: 700px) {
    gap: 14px;
  }
`;

export const NavLink = styled(Link)<{ $active?: boolean }>`
  text-decoration: none;
  color: ${({ $active }) =>
    $active ? "var(--primary)" : "var(--text-secondary)"};
  font-size: 16px;
  font-weight: ${({ $active }) => ($active ? 700 : 400)};

  &:hover {
    color: var(--primary);
  }
`;

export const ProfileLink = styled(Link)<{ $active: boolean }>`
  text-decoration: none;
  color: var(--text-primary);
  font-size: 16px;
  display: flex;
  align-items: center;
  gap: 6px;
  font-weight: ${({ $active }) => ($active ? 700 : 400)};
  transition: color 0.15s ease;

  &:hover {
    color: var(--primary);
  }
`;

export const UserName = styled.span`
  color: var(--text-secondary);
  font-size: 16px;
`;

export const LogoutButton = styled.button`
  border: none;
  background: none;
  color: var(--text-secondary);
  font-size: 16px;
  cursor: pointer;
  padding: 0;

  &:hover {
    color: var(--primary);
  }
`;

export const CreateButton = styled.button`
  border: none;
  background: var(--primary);
  color: var(--surface);
  padding: 9px 16px;
  border-radius: var(--radius-sm);
  font-size: 14px;
  font-weight: 600;
  white-space: nowrap;
  cursor: pointer;

  &:hover {
    background: var(--primary-hover);
  }
`;
