import { useEffect, useState } from "react";
import styled from "styled-components";
import api from "../services/api";
import Card from "../components/Card";
import ErrorState from "../components/ErrorState";
import Loading from "../components/Loading";
import Section, { SectionSubtitle, SectionTitle } from "../components/Section";

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: 1.5rem;
`;

const Form = styled.form`
  display: grid;
  gap: 1rem;

  input, textarea {
    padding: 0.75rem 1rem;
    border-radius: 12px;
    border: 1px solid ${({ theme }) => theme.colors.border};
  }

  button {
    background: ${({ theme }) => theme.colors.primary};
    color: #fff;
    border: none;
    padding: 0.8rem 1.5rem;
    border-radius: 12px;
    cursor: pointer;
  }
`;

const RPLPage = () => {
  const [guidance, setGuidance] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [status, setStatus] = useState("");
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });

  useEffect(() => {
    const fetchGuidance = async () => {
      try {
        const response = await api.get("/rpl-guidance/");
        setGuidance(response.data);
      } catch (err) {
        setError("Unable to load RPL guidance.");
      } finally {
        setLoading(false);
      }
    };
    fetchGuidance();
  }, []);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setStatus("");
    try {
      await api.post("/consultations/", form);
      setForm({ name: "", email: "", phone: "", message: "" });
      setStatus("Request sent successfully.");
    } catch (err) {
      setStatus("Unable to send request right now.");
    }
  };

  if (loading) return <Loading />;
  if (error) return <ErrorState message={error} />;

  return (
    <Section>
      <SectionTitle>RPL Guidance</SectionTitle>
      <SectionSubtitle>Recognition of Prior Learning insights and consultancy.</SectionSubtitle>
      <Grid>
        {guidance.map((item) => (
          <Card key={item.id}>
            <h3>{item.section}</h3>
            <p>{item.content}</p>
            {item.resources && <p>{item.resources}</p>}
          </Card>
        ))}
      </Grid>

      <SectionTitle style={{ marginTop: "3rem" }}>Hire a Consultant</SectionTitle>
      <Form onSubmit={handleSubmit}>
        <input
          placeholder="Name"
          value={form.name}
          onChange={(event) => setForm({ ...form, name: event.target.value })}
          required
        />
        <input
          type="email"
          placeholder="Email"
          value={form.email}
          onChange={(event) => setForm({ ...form, email: event.target.value })}
          required
        />
        <input
          placeholder="Phone"
          value={form.phone}
          onChange={(event) => setForm({ ...form, phone: event.target.value })}
        />
        <textarea
          rows="4"
          placeholder="Tell us about your needs"
          value={form.message}
          onChange={(event) => setForm({ ...form, message: event.target.value })}
          required
        />
        <button type="submit">Send Request</button>
      </Form>
      {status && <p>{status}</p>}
    </Section>
  );
};

export default RPLPage;
