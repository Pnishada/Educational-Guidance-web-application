import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import styled from "styled-components";
import api from "../services/api";
import ErrorState from "../components/ErrorState";
import Loading from "../components/Loading";

const Wrapper = styled.section`
  max-width: 900px;
  margin: 0 auto;
  padding: 3rem 1.5rem;
`;

const BlogDetailPage = () => {
  const { id } = useParams();
  const [blog, setBlog] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchBlog = async () => {
      try {
        const response = await api.get(`/blogs/${id}/`);
        setBlog(response.data);
      } catch (err) {
        setError("Unable to load this blog.");
      } finally {
        setLoading(false);
      }
    };
    fetchBlog();
  }, [id]);

  if (loading) return <Loading />;
  if (error) return <ErrorState message={error} />;
  if (!blog) return null;

  return (
    <Wrapper>
      <h1>{blog.title}</h1>
      <p>{new Date(blog.date).toLocaleDateString()}</p>
      {blog.image && <img src={blog.image} alt={blog.title} />}
      <p>{blog.content}</p>
    </Wrapper>
  );
};

export default BlogDetailPage;
