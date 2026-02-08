import { useEffect, useState } from "react";
import styled from "styled-components";
import api from "../services/api";
import Card from "../components/Card";
import ErrorState from "../components/ErrorState";
import ImageSlider from "../components/ImageSlider";
import Loading from "../components/Loading";
import Section, { SectionSubtitle, SectionTitle } from "../components/Section";

const SliderSection = styled.section`
  position: relative;
  width: 100vw;
  margin-left: calc(50% - 50vw);
`;

const Carousel = styled.div`
  display: grid;
  grid-auto-flow: column;
  gap: 1.5rem;
  overflow-x: auto;
  padding-bottom: 1rem;
  scroll-snap-type: x mandatory;

  & > div {
    min-width: 260px;
    scroll-snap-align: start;
  }
`;

const NewsletterForm = styled.form`
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;

  input {
    flex: 1;
    padding: 0.75rem 1rem;
    border-radius: 999px;
    border: none;
  }

  button {
    background: #111827;
    color: #fff;
    border: none;
    padding: 0.75rem 1.5rem;
    border-radius: 999px;
    cursor: pointer;
  }
`;

const HomePage = () => {
  const [data, setData] = useState({ blogs: [], courses: [], jobs: [] });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [newsletterStatus, setNewsletterStatus] = useState("");

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [blogsRes, coursesRes, jobsRes] = await Promise.all([
          api.get("/blogs/"),
          api.get("/courses/"),
          api.get("/jobs/"),
        ]);
        setData({
          blogs: blogsRes.data.slice(0, 6),
          courses: coursesRes.data.slice(0, 6),
          jobs: jobsRes.data.slice(0, 6),
        });
      } catch (err) {
        setError("Unable to load featured content. Please try again later.");
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);


  const handleNewsletterSubmit = async (event) => {
    event.preventDefault();
    setNewsletterStatus("");
    try {
      await api.post("/newsletter/", { email: newsletterEmail });
      setNewsletterEmail("");
      setNewsletterStatus("Thanks for subscribing!");
    } catch (err) {
      setNewsletterStatus("Unable to subscribe right now.");
    }
  };

  return (
    <>
      <SliderSection>
        <ImageSlider />
      </SliderSection>

      {loading && <Loading />}
      {!loading && error && <ErrorState message={error} />}
      {!loading && !error && (
        <>
          <Section>
            <SectionTitle>Featured Insights</SectionTitle>
            <SectionSubtitle>Explore what’s trending right now.</SectionSubtitle>
            <Carousel>
              {data.blogs.map((blog) => (
                <Card key={`blog-${blog.id}`}>
                  <h4>{blog.title}</h4>
                  <p>{blog.content.slice(0, 120)}...</p>
                </Card>
              ))}
            </Carousel>
          </Section>

          <Section>
            <SectionTitle>Courses Spotlight</SectionTitle>
            <SectionSubtitle>Grow your skills with verified providers.</SectionSubtitle>
            <Carousel>
              {data.courses.map((course) => (
                <Card key={`course-${course.id}`}>
                  <h4>{course.name}</h4>
                  <p>{course.description.slice(0, 120)}...</p>
                </Card>
              ))}
            </Carousel>
          </Section>

          <Section>
            <SectionTitle>Hot Job Roles</SectionTitle>
            <SectionSubtitle>Opportunities aligned with your qualification level.</SectionSubtitle>
            <Carousel>
              {data.jobs.map((job) => (
                <Card key={`job-${job.id}`}>
                  <h4>{job.title}</h4>
                  <p>{job.description.slice(0, 120)}...</p>
                </Card>
              ))}
            </Carousel>
          </Section>

          <Section>
            <SectionTitle>Newsletter</SectionTitle>
            <SectionSubtitle>Weekly updates on career guidance and learning pathways.</SectionSubtitle>
            <NewsletterForm onSubmit={handleNewsletterSubmit}>
              <input
                type="email"
                placeholder="Enter your email"
                value={newsletterEmail}
                onChange={(event) => setNewsletterEmail(event.target.value)}
                required
              />
              <button type="submit">Subscribe</button>
            </NewsletterForm>
            {newsletterStatus && <p>{newsletterStatus}</p>}
          </Section>
        </>
      )}
    </>
  );
};

export default HomePage;
