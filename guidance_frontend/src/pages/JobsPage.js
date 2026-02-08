import { useEffect, useMemo, useState } from "react";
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

const JobsPage = () => {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [activeLevel, setActiveLevel] = useState("All");

  const levels = ["All", "NVQ 4 and 6", "NVQ 5 and 6", "Degree"];

  useEffect(() => {
    const fetchJobs = async () => {
      try {
        const response = await api.get("/jobs/");
        setJobs(response.data);
      } catch (err) {
        setError("Unable to load jobs.");
      } finally {
        setLoading(false);
      }
    };
    fetchJobs();
  }, []);

  const filteredJobs = useMemo(() => {
    if (activeLevel === "All") return jobs;
    return jobs.filter((job) => job.level === activeLevel);
  }, [activeLevel, jobs]);

  if (loading) return <Loading />;
  if (error) return <ErrorState message={error} />;

  return (
    <Section>
      <SectionTitle>Jobs & Opportunities</SectionTitle>
      <FilterBar>
        {levels.map((level) => (
          <FilterButton
            key={level}
            active={activeLevel === level}
            onClick={() => setActiveLevel(level)}
          >
            {level}
          </FilterButton>
        ))}
      </FilterBar>
      <Grid>
        {filteredJobs.map((job) => (
          <Card key={job.id}>
            <h3>{job.title}</h3>
            <p>{job.description}</p>
            <p>{job.requirements}</p>
            {job.application_link && (
              <a href={job.application_link} target="_blank" rel="noreferrer">
                Apply Now
              </a>
            )}
          </Card>
        ))}
      </Grid>
    </Section>
  );
};

export default JobsPage;
