import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import styled, { ThemeProvider } from "styled-components";
import Layout from "./components/Layout";
import BlogDetailPage from "./pages/BlogDetailPage";
import BlogPage from "./pages/BlogPage";
import ContactPage from "./pages/ContactPage";
import CoursesPage from "./pages/CoursesPage";
import HelpPage from "./pages/HelpPage";
import HomePage from "./pages/HomePage";
import JobsPage from "./pages/JobsPage";
import NotFoundPage from "./pages/NotFoundPage";
import RPLPage from "./pages/RPLPage";
import GlobalStyle from "./styles/GlobalStyle";
import { darkTheme, lightTheme } from "./styles/theme";

const PageWrapper = styled(motion.div)`
  max-width: 1200px;
  margin: 0 auto;
`;

const App = () => {
  const location = useLocation();
  const [themeMode, setThemeMode] = useState("light");

  const toggleTheme = () => {
    setThemeMode((prev) => (prev === "light" ? "dark" : "light"));
  };

  const activeTheme = themeMode === "light" ? lightTheme : darkTheme;

  useEffect(() => {
    document.title = "The Coacher";
  }, []);

  return (
    <ThemeProvider theme={activeTheme}>
      <GlobalStyle />
      <Layout onToggleTheme={toggleTheme}>
        <AnimatePresence mode="wait">
          <PageWrapper
            key={location.pathname}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.3 }}
          >
            <Routes location={location}>
              <Route path="/" element={<HomePage />} />
              <Route path="/blogs" element={<BlogPage />} />
              <Route path="/blogs/:id" element={<BlogDetailPage />} />
              <Route path="/courses" element={<CoursesPage />} />
              <Route path="/jobs" element={<JobsPage />} />
              <Route path="/rpl" element={<RPLPage />} />
              <Route path="/help" element={<HelpPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </PageWrapper>
        </AnimatePresence>
      </Layout>
    </ThemeProvider>
  );
};

export default App;
