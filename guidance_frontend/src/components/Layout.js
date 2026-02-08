import styled from "styled-components";
import Footer from "./Footer";
import Navbar from "./Navbar";

const Main = styled.main`
  min-height: 80vh;
`;

const Layout = ({ children, onToggleTheme }) => (
  <>
    <Navbar onToggleTheme={onToggleTheme} />
    <Main>{children}</Main>
    <Footer />
  </>
);

export default Layout;
