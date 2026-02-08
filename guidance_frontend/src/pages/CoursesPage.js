import { useEffect, useMemo, useState } from "react";
import styled from "styled-components";
import api from "../services/api";
import Card from "../components/Card";
import ErrorState from "../components/ErrorState";
import Loading from "../components/Loading";
import Section, { SectionSubtitle, SectionTitle } from "../components/Section";

const SearchInput = styled.input`
  padding: 0.75rem 1rem;
  border-radius: 12px;
  border: 1px solid ${({ theme }) => theme.colors.border};
  width: min(360px, 100%);
  margin-bottom: 2rem;
`;

const ProviderGroup = styled.div`
  margin-bottom: 2.5rem;
`;

const CourseAccordion = styled.details`
  margin-bottom: 1rem;
  background: ${({ theme }) => theme.colors.surface};
  border-radius: 16px;
  padding: 1rem 1.25rem;
  border: 1px solid ${({ theme }) => theme.colors.border};

  summary {
    font-weight: 600;
    cursor: pointer;
  }

  p {
    margin-top: 0.75rem;
  }
`;

const CoursesPage = () => {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [query, setQuery] = useState("");

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const response = await api.get("/courses/");
        setCourses(response.data);
      } catch (err) {
        setError("Unable to load courses.");
      } finally {
        setLoading(false);
      }
    };
    fetchCourses();
  }, []);

  const groupedCourses = useMemo(() => {
    const filtered = courses.filter((course) =>
      course.name.toLowerCase().includes(query.toLowerCase())
    );

    return filtered.reduce((acc, course) => {
      acc[course.provider] = acc[course.provider] || [];
      acc[course.provider].push(course);
      return acc;
    }, {});
  }, [courses, query]);

  if (loading) return <Loading />;
  if (error) return <ErrorState message={error} />;

  return (
    <Section>
      <SectionTitle>Courses Directory</SectionTitle>
      <SectionSubtitle>Browse structured programs by official providers.</SectionSubtitle>
      <SearchInput
        placeholder="Search courses"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
      />
      {Object.entries(groupedCourses).map(([provider, items]) => (
        <ProviderGroup key={provider}>
          <h3>{provider}</h3>
          {items.map((course) => (
            <CourseAccordion key={course.id}>
              <summary>{course.name}</summary>
              <p>{course.description}</p>
              <Card>
                <p>Level: {course.level}</p>
                {course.application_link && (
                  <a href={course.application_link} target="_blank" rel="noreferrer">
                    Apply Now
                  </a>
                )}
              </Card>
            </CourseAccordion>
          ))}
        </ProviderGroup>
      ))}
    </Section>
  );
};

export default CoursesPage;
