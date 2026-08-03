import { Link } from "react-router-dom";
import styled from "styled-components";

const Nav = styled.nav`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px 24px;
  background-color: #1976d2;
  color: white;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
`;

const Brand = styled.div`
  font-size: 1.2rem;
  font-weight: 700;
`;

const Menu = styled.div`
  display: flex;
  gap: 16px;
`;

const StyledLink = styled(Link)`
  color: white;
  text-decoration: none;
  font-weight: 600;
  transition: color 0.2s ease;

  &:hover {
    color: #bbdefb;
  }
`;

const NavBar = () => {
  return (
    <Nav>
      <Brand>Blog App</Brand>
      <Menu>
        <StyledLink to="/">Blogs</StyledLink>
        <StyledLink to="/users">Users</StyledLink>
      </Menu>
    </Nav>
  );
};

export default NavBar;
