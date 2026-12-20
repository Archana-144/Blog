import styled from "styled-components";

export const Page = styled.main`
  width: 100%;
  max-width: 1120px;
  margin: 0 auto;
  padding: 28px 24px 48px;

  @media (max-width: 600px) {
    padding: 24px 16px 40px;
  }
`;

export const Hero = styled.section`
  text-align: left;
  padding: 12px 0 20px;
  margin-bottom: 18px;
  border-bottom: 1px solid var(--border);

  @media (max-width: 600px) {
    padding: 8px 0 16px;
  }
`;

export const HeroTitle = styled.h1`
  margin: 0 0 16px;
  font-size: 30px;
  font-weight: 700;
  color: var(--text-primary);

  @media (max-width: 600px) {
    font-size: 26px;
  }
`;

export const HeroSubtitle = styled.p`
  margin: 0;
  font-size: 16px;
  color: var(--text-secondary);
`;

export const FeedTabs = styled.div`
  display: flex;
  width: fit-content;
  max-width: 100%;
  gap: 4px;
  margin: 0 0 18px;
  padding: 4px;
  border: 1px solid var(--border);
  border-radius: var(--radius-sm);
  background: var(--surface);
`;

export const FeedTab = styled.button<{ $active: boolean }>`
  min-height: 38px;
  padding: 8px 14px;
  border: 0;
  border-radius: 4px;
  background: ${({ $active }) => ($active ? "var(--primary)" : "transparent")};
  color: ${({ $active }) => ($active ? "var(--surface)" : "var(--text-secondary)")};
  font-weight: 600;
  cursor: pointer;

  &:hover {
    background: ${({ $active }) => ($active ? "var(--primary-hover)" : "var(--primary-soft)")};
    color: ${({ $active }) => ($active ? "var(--surface)" : "var(--primary-dark)")};
  }
`;

export const SearchSection = styled.section`
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 12px;

  @media (max-width: 480px) {
    flex-direction: column;
  }
`;

export const SearchBox = styled.input`
  flex: 1;
  width: 100%;
  max-width: 640px;
  box-sizing: border-box;
  padding: 11px 14px;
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

export const SearchButton = styled.button`
  padding: 11px 16px;
  border: none;
  border-radius: var(--radius-sm);
  background: var(--primary);
  color: var(--surface);
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;

  @media (max-width: 480px) {
    width: 100%;
  }

  &:hover {
    background: var(--primary-hover);
  }
`;

export const FilterSection = styled.section`
  display: flex;
  justify-content: flex-start;
  gap: 10px;
  margin-bottom: 24px;
  flex-wrap: wrap;
`;

export const FilterSelect = styled.select`
  width: 100%;
  max-width: 280px;
  padding: 10px 12px;
  border: 1px solid var(--border);
  border-radius: var(--radius-sm);
  background: var(--surface);
  font-size: 15px;
  color: var(--text-primary);

  outline: none;

  &:focus {
    border-color: var(--primary);
    box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.12);
  }
`;

export const PostGrid = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

export const Message = styled.p`
  text-align: center;
  color: var(--text-secondary);
  font-size: 16px;
`;
