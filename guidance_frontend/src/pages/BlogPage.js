import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import styled from "styled-components";
import api from "../services/api";
import Card from "../components/Card";
import ErrorState from "../components/ErrorState";
import Loading from "../components/Loading";
import Section, { SectionTitle } from "../components/Section";

const FilterBar = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  margin-bottom: 2rem;
`;

const FilterButton = styled.button`
  border: 1px solid ${({ theme }) => theme.colors.border};
  background: ${({ active, theme }) => (active ? theme.colors.primary : "transparent")};
  color: ${({ active }) => (active ? "#fff" : "inherit")};
  padding: 0.5rem 1rem;
  border-radius: 999px;
  cursor: pointer;
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: 1.5rem;
`;

const BlogPage = () => {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");

  const categories = ["All", "Courses", "Soft Skill", "Life Coach", "OJT Opportunity"];

  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        const response = await api.get("/blogs/");
        setBlogs(response.data);
      } catch (err) {
        setError("Unable to load blogs.");
      } finally {
        setLoading(false);
      }
    };
    fetchBlogs();
  }, []);

  const filteredBlogs = useMemo(() => {
    if (activeCategory === "All") return blogs;
    return blogs.filter((blog) => blog.category === activeCategory);
  }, [activeCategory, blogs]);

  if (loading) return <Loading />;
  if (error) return <ErrorState message={error} />;

  return (
    <Section>
      <SectionTitle>Career & Education Blogs</SectionTitle>
      <FilterBar>
        {categories.map((category) => (
          <FilterButton
            key={category}
            active={activeCategory === category}
            onClick={() => setActiveCategory(category)}
          >
            {category}
          </FilterButton>
        ))}
      </FilterBar>
      <Grid>
        {filteredBlogs.map((blog) => (
          <Card key={blog.id}>
            <h3>{blog.title}</h3>
            <p>{blog.content.slice(0, 140)}...</p>
            <Link to={`/blogs/${blog.id}`}>Read more</Link>
          </Card>
        ))}
      </Grid>
    </Section>
  );
};

export default BlogPage;
