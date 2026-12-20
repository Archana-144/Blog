import styled from "styled-components";

export const AdminLayout = styled.div`
  display: flex;
  width: 100%;
  height: calc(100vh - var(--nav-height));
  min-height: 0;
  overflow: hidden;
  background: var(--page-bg);

  @media (max-width: 768px) {
    flex-direction: column;
    height: auto;
    min-height: calc(100vh - var(--nav-height));
    overflow: visible;
  }
`;

export const Sidebar = styled.aside`
  width: 250px;
  background: var(--surface);
  border-right: 1px solid var(--border);
  display: flex;
  flex-direction: column;
  padding: 18px 14px;
  flex-shrink: 0;

  @media (max-width: 900px) {
    width: 200px;
    padding: 14px 10px;
  }

  @media (max-width: 768px) {
    width: 100%;
    padding: 12px 16px;
    border-right: none;
    border-bottom: 1px solid var(--border);
  }
`;

export const SidebarHeader = styled.div`
  padding: 0 10px 16px;
  border-bottom: 1px solid var(--border);
  margin-bottom: 14px;
`;

export const SidebarTitle = styled.h2`
  margin: 0 0 2px;
  font-size: 18px;
  font-weight: 700;
  color: var(--text-primary);
`;

export const SidebarSubtitle = styled.p`
  margin: 0;
  font-size: 12px;
  color: var(--text-secondary);
  text-transform: uppercase;
  letter-spacing: 0.5px;
  font-weight: 600;
`;

export const NavList = styled.nav`
  display: flex;
  flex-direction: column;
  gap: 4px;
  flex: 1;

  @media (max-width: 768px) {
    flex-direction: row;
    flex-wrap: wrap;
    gap: 8px;
  }
`;

export const NavItem = styled.button<{ $active: boolean }>`
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  padding: 10px 12px;
  border-radius: var(--radius-sm);
  border: none;
  background: ${({ $active }) => ($active ? "var(--primary-soft)" : "transparent")};
  color: ${({ $active }) => ($active ? "var(--primary-dark)" : "var(--text-secondary)")};
  font-size: 14px;
  font-weight: ${({ $active }) => ($active ? "600" : "500")};
  cursor: pointer;
  text-align: left;
  transition: all 0.15s ease;

  &:hover {
    background: ${({ $active }) => ($active ? "var(--primary-soft)" : "var(--page-bg)")};
    color: ${({ $active }) => ($active ? "var(--primary-dark)" : "var(--text-primary)")};
  }

  @media (max-width: 768px) {
    width: auto;
    padding: 8px 12px;
  }
`;

export const NavItemContent = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
`;

export const NavBadge = styled.span<{ $active: boolean }>`
  font-size: 12px;
  font-weight: 600;
  padding: 1px 7px;
  border-radius: 10px;
  background: ${({ $active }) => ($active ? "#dbeafe" : "var(--page-bg)")};
  color: ${({ $active }) => ($active ? "var(--primary-dark)" : "var(--text-secondary)")};
`;

export const SidebarFooter = styled.div`
  padding-top: 14px;
  border-top: 1px solid var(--border);

  @media (max-width: 768px) {
    display: none;
  }
`;

export const LogoutSidebarButton = styled.button`
  display: flex;
  align-items: center;
  gap: 8px;
  width: 100%;
  font-size: 13px;
  color: var(--error);
  background: transparent;
  border: none;
  cursor: pointer;
  padding: 8px 10px;
  border-radius: var(--radius-sm);
  font-weight: 500;
  transition: all 0.15s ease;

  &:hover {
    background: #fef2f2;
    color: var(--error);
  }
`;

export const MainContent = styled.main`
  flex: 1;
  min-width: 0;
  height: 100%;
  display: flex;
  flex-direction: column;
  padding: 20px 24px 16px;
  overflow: hidden;
  gap: 14px;

  @media (max-width: 768px) {
    height: auto;
    overflow: visible;
    padding: 16px;
  }
`;

export const ContentHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-shrink: 0;
  gap: 16px;
  flex-wrap: wrap;
`;

export const HeaderTitleGroup = styled.div`
  min-width: 200px;
`;

export const ContentTitle = styled.h1`
  margin: 0;
  font-size: 22px;
  font-weight: 700;
  color: var(--text-primary);
`;

export const ContentSubtitle = styled.p`
  margin: 2px 0 0;
  color: var(--text-secondary);
  font-size: 13px;
`;

export const HeaderControls = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
`;

export const FilterButtonsContainer = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 4px;
  background: var(--surface);
  padding: 3px;
  border-radius: var(--radius-sm);
  border: 1px solid var(--border);
`;

export const FilterButton = styled.button<{ $active: boolean }>`
  padding: 5px 12px;
  border-radius: 4px;
  border: none;
  background: ${({ $active }) => ($active ? "var(--primary)" : "transparent")};
  color: ${({ $active }) => ($active ? "white" : "var(--text-secondary)")};
  font-size: 13px;
  font-weight: ${({ $active }) => ($active ? "600" : "500")};
  cursor: pointer;
  white-space: nowrap;
  transition: all 0.15s ease;

  &:hover {
    background: ${({ $active }) => ($active ? "var(--primary-hover)" : "var(--page-bg)")};
    color: ${({ $active }) => ($active ? "white" : "var(--text-primary)")};
  }
`;

export const PrimaryButton = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 8px 16px;
  border-radius: var(--radius-sm);
  border: none;
  background: var(--primary);
  color: white;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  white-space: nowrap;
  transition: background 0.15s ease;

  &:hover {
    background: var(--primary-hover);
  }
`;

export const SearchInput = styled.input`
  padding: 7px 12px;
  border-radius: var(--radius-sm);
  border: 1px solid var(--border);
  font-size: 13px;
  background: var(--surface);
  width: 200px;
  outline: none;

  &:focus {
    border-color: var(--primary);
    box-shadow: 0 0 0 2px rgba(37, 99, 235, 0.12);
  }
`;

export const TableCard = styled.div`
  flex: 1;
  min-height: 0;
  display: flex;
  flex-direction: column;
  background: var(--surface);
  border-radius: var(--radius-md);
  border: 1px solid var(--border);
  box-shadow: var(--shadow-sm);
  overflow: hidden;

  @media (max-width: 768px) {
    min-height: 350px;
  }
`;

export const TableContainer = styled.div`
  flex: 1;
  min-height: 0;
  overflow: auto;
`;

export const Table = styled.table`
  width: 100%;
  border-collapse: collapse;
  text-align: left;
`;

export const PostTitleText = styled.div`
  font-weight: 600;
  color: var(--text-primary);
  font-size: 14px;
  line-height: 1.35;
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
  overflow: hidden;
`;

export const PostSubtitleText = styled.div`
  color: var(--text-secondary);
  font-size: 12px;
  line-height: 1.3;
  margin-top: 2px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`;

export const Th = styled.th`
  position: sticky;
  top: 0;
  z-index: 1;
  padding: 10px 14px;
  background: #f1f5f9;
  font-size: 12px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  color: var(--text-secondary);
  border-bottom: 1px solid var(--border);
  white-space: nowrap;
`;

export const Td = styled.td`
  padding: 10px 14px;
  font-size: 13px;
  color: var(--text-primary);
  border-bottom: 1px solid var(--border);
  vertical-align: middle;
`;

export const StatusBadge = styled.span<{ $variant: "active" | "removed" | "admin" }>`
  display: inline-block;
  padding: 2px 8px;
  border-radius: 10px;
  font-size: 12px;
  font-weight: 600;
  white-space: nowrap;

  ${({ $variant }) => {
    switch ($variant) {
      case "active":
        return `
          background: #f0fdf4;
          color: var(--success);
          border: 1px solid #bbf7d0;
        `;
      case "removed":
        return `
          background: #fef2f2;
          color: var(--error);
          border: 1px solid #fecaca;
        `;
      case "admin":
        return `
          background: var(--primary-soft);
          color: var(--primary-dark);
          border: 1px solid #bfdbfe;
        `;
    }
  }}
`;

export const ActionButton = styled.button<{ $variant: "danger" | "success" }>`
  padding: 5px 12px;
  border-radius: var(--radius-sm);
  border: 1px solid transparent;
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
  white-space: nowrap;
  transition: all 0.15s ease;

  ${({ $variant }) =>
    $variant === "danger"
      ? `
    background: #fef2f2;
    color: var(--error);
    border-color: #fecaca;
    &:hover { background: #fee2e2; }
  `
      : `
    background: #f0fdf4;
    color: var(--success);
    border-color: #bbf7d0;
    &:hover { background: #dcfce7; }
  `}
`;

export const PaginationBar = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  flex-shrink: 0;
  padding: 8px 14px;
  background: var(--surface);
  border-top: 1px solid var(--border);
  color: var(--text-secondary);
  font-size: 13px;
`;

export const PaginationActions = styled.div`
  display: flex;
  align-items: center;
  gap: 6px;
`;

export const PaginationButton = styled.button`
  padding: 4px 10px;
  border: 1px solid var(--border);
  border-radius: 4px;
  background: var(--surface);
  color: var(--text-primary);
  font-size: 12px;
  cursor: pointer;

  &:disabled {
    color: #94a3b8;
    cursor: not-allowed;
    background: var(--page-bg);
  }
`;

export const PageNumberButton = styled.button<{ $active: boolean }>`
  min-width: 28px;
  height: 28px;
  padding: 0 6px;
  border: 1px solid ${({ $active }) => ($active ? "var(--primary)" : "var(--border)")};
  border-radius: 4px;
  background: ${({ $active }) => ($active ? "var(--primary)" : "var(--surface)")};
  color: ${({ $active }) => ($active ? "white" : "var(--text-primary)")};
  font-size: 12px;
  font-weight: ${({ $active }) => ($active ? "600" : "400")};
  cursor: pointer;
`;

export const ModalOverlay = styled.div`
  position: fixed;
  inset: 0;
  background: rgba(15, 23, 42, 0.45);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  backdrop-filter: blur(2px);
`;

export const ModalContent = styled.div`
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius-md);
  padding: 24px;
  width: 420px;
  max-width: 90vw;
  box-shadow: var(--shadow-md);
`;

export const ModalTitle = styled.h3`
  margin: 0 0 14px;
  font-size: 17px;
  font-weight: 700;
  color: var(--text-primary);
`;

export const ModalForm = styled.form`
  display: flex;
  flex-direction: column;
  gap: 14px;
`;

export const ModalInput = styled.input`
  padding: 10px 12px;
  border-radius: var(--radius-sm);
  border: 1px solid var(--border);
  background: var(--surface);
  font-size: 14px;
  outline: none;

  &:focus {
    border-color: var(--primary);
    box-shadow: 0 0 0 2px rgba(37, 99, 235, 0.12);
  }
`;

export const ModalActions = styled.div`
  display: flex;
  justify-content: flex-end;
  gap: 8px;
  margin-top: 6px;
`;

export const ModalErrorMessage = styled.div`
  color: var(--error);
  background: #fef2f2;
  border: 1px solid #fecaca;
  padding: 8px 12px;
  border-radius: var(--radius-sm);
  font-size: 13px;
`;

export const SecondaryButton = styled.button`
  padding: 8px 14px;
  border-radius: var(--radius-sm);
  border: 1px solid var(--border);
  background: var(--surface);
  color: var(--text-secondary);
  font-size: 13px;
  font-weight: 500;
  cursor: pointer;

  &:hover {
    background: var(--page-bg);
  }
`;

export const Alert = styled.div<{ $type: "success" | "error" }>`
  position: fixed;
  top: 24px;
  right: 24px;
  z-index: 2000;
  min-width: 280px;
  max-width: 440px;
  padding: 12px 18px;
  border-radius: var(--radius-sm);
  font-size: 14px;
  font-weight: 500;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.2), 0 8px 10px -6px rgba(0, 0, 0, 0.1);
  animation: slideInNotification 0.25s ease-out;

  @keyframes slideInNotification {
    from {
      transform: translateY(-16px);
      opacity: 0;
    }
    to {
      transform: translateY(0);
      opacity: 1;
    }
  }

  ${({ $type }) =>
    $type === "success"
      ? `
    background: #f0fdf4;
    color: #166534;
    border: 1px solid #86efac;
  `
      : `
    background: #fef2f2;
    color: #991b1b;
    border: 1px solid #fca5a5;
  `}
`;
