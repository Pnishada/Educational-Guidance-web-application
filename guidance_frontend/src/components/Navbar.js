import { NavLink } from "react-router-dom";
import styled from "styled-components";

const Nav = styled.nav`
  position: sticky;
  top: 0;
  z-index: 10;
  backdrop-filter: blur(20px);
  background: rgba(15, 23, 42, 0.6);
  border-bottom: 1px solid ${({ theme }) => theme.colors.border};
`;

const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 1rem 1.5rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 1rem;
`;

const Brand = styled(NavLink)`
  font-weight: 700;
  font-size: 1.3rem;
  color: #fff;
`;

const Links = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
  align-items: center;
`;

const ToggleButton = styled.button`
  border: none;
  background: ${({ theme }) => theme.colors.secondary};
  color: #fff;
  padding: 0.45rem 1rem;
  border-radius: 999px;
  cursor: pointer;
  font-weight: 600;
  transition: transform 0.3s ease, box-shadow 0.3s ease;

  &:hover {
    transform: translateY(-2px);
    box-shadow: ${({ theme }) => theme.shadow};
  }
`;

const StyledLink = styled(NavLink)`
  color: #e2e8f0;
  font-weight: 500;
  padding: 0.4rem 0.8rem;
  border-radius: 999px;
  transition: all 0.3s ease;

  &.active {
    background: ${({ theme }) => theme.colors.primary};
    color: #fff;
  }

  &:hover {
    transform: translateY(-2px);
    background: rgba(255, 255, 255, 0.1);
  }
`;

const Navbar = ({ onToggleTheme }) => (
  <Nav>
    <Container>
      <Brand to="/">The Coacher</Brand>
      <Links>
        <StyledLink to="/blogs">Blogs</StyledLink>
        <StyledLink to="/courses">Courses</StyledLink>
        <StyledLink to="/jobs">Jobs</StyledLink>
        <StyledLink to="/rpl">RPL Guidance</StyledLink>
        <StyledLink to="/help">Get My Help</StyledLink>
        <StyledLink to="/contact">Contact</StyledLink>
        <ToggleButton type="button" onClick={onToggleTheme}>
          Toggle Mode
        </ToggleButton>
      </Links>
    </Container>
  </Nav>
);

export default Navbar;
