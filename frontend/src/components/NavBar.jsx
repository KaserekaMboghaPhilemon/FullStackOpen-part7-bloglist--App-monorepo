import { Link } from 'react-router-dom';
import styled from 'styled-components';

const NavContainer = styled.div`
  width: min(1126px, 100%);
  margin: 0 auto;
  padding: 16px 24px;
`;

const Nav = styled.nav`
  display: flex;
  justify-content: space-between;
  align-items: center;
  background-color: #1976d2;
  padding: 16px 24px;
  border-radius: 12px;
  box-shadow: 0 2px 5px rgba(0, 0, 0, 0.2);
`;

const Brand = styled.div`
  font-size: 1.2rem;
  font-weight: 700;
  color: white;
  text-transform: uppercase;
`;

const Menu = styled.div`
  display: flex;
  gap: 24px;
`;

const StyledLink = styled(Link)`
  color: white;
  text-decoration: none;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  transition: color 0.2s ease;

  &:hover {
    color: #bbdefb;
  }
`;

const NavBar = () => {
  return (
    <NavContainer>
      <Nav>
        <Brand>Blog App</Brand>
        <Menu>
          <StyledLink to="/">Blogs</StyledLink>
          <StyledLink to="/users">Users</StyledLink>
          <StyledLink to="/">New Blog</StyledLink>
          <StyledLink to="/">Logout</StyledLink>
        </Menu>
      </Nav>
    </NavContainer>
  );
};

export default NavBar;
