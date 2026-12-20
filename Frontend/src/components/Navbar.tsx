import { useState } from "react";
import {
  useNavigate,
  useLocation,
} from "react-router-dom";

import {
  getLoggedInUser,
  logout,
} from "../services/authService";

import LoginRequiredModal from "./LoginRequiredModal";

import {
  Nav,
  NavContainer,
  Logo,
  NavLinks,
  NavLink,
  ProfileLink,
  UserName,
  LogoutButton,
  CreateButton,
} from "./Navbar.styles";

function Navbar() {
  const navigate = useNavigate();

  const user = getLoggedInUser();
  const [showLoginModal, setShowLoginModal] = useState(false);
  const location = useLocation();
  const isHomePage = location.pathname === "/";
  const isProfilePage = location.pathname === "/profile";

  function handleLogout() {
    const wasAdmin = user?.isAdmin;
    logout();
    navigate(wasAdmin ? "/login" : "/");
  }

  function handleCreateBlog() {
    const currentUser = getLoggedInUser();

    if (!currentUser) {
      setShowLoginModal(true);
      return;
    }

    navigate("/create-blog");
  }

  return (
    <>
      <Nav>
        <NavContainer>
          <Logo to={user?.isAdmin ? "/admin" : "/"}>
            {user?.isAdmin ? "WriteSphere Admin" : "WriteSphere"}
          </Logo>

          <NavLinks>
            {user?.isAdmin ? (
              <UserName>Hi, {user.name} (Admin)</UserName>
            ) : (
              <>
                <NavLink to="/" $active={isHomePage}>
                  Home
                </NavLink>

                {user ? (
                  <>
                    <ProfileLink to="/profile" $active={isProfilePage}>
                      <span>👤</span> Hi, {user.name}
                    </ProfileLink>
                    <LogoutButton onClick={handleLogout}>Logout</LogoutButton>
                  </>
                ) : (
                  <>
                    <NavLink to="/login">Log in</NavLink>
                    <NavLink to="/register">Register</NavLink>
                  </>
                )}

                <CreateButton onClick={handleCreateBlog}>
                  Create Blog
                </CreateButton>
              </>
            )}
          </NavLinks>
        </NavContainer>
      </Nav>

      {showLoginModal && (
        <LoginRequiredModal
          onClose={() => setShowLoginModal(false)}
        />
      )}
    </>
  );
}

export default Navbar;