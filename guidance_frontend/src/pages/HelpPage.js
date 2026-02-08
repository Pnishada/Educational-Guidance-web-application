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
  margin-top: 2rem;

  input, textarea, select {
    padding: 0.75rem 1rem;
    border-radius: 12px;
    border: 1px solid ${({ theme }) => theme.colors.border};
  }

  button {
    background: ${({ theme }) => theme.colors.secondary};
    color: #fff;
    border: none;
    padding: 0.8rem 1.5rem;
    border-radius: 12px;
    cursor: pointer;
  }
`;

const HelpPage = () => {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [status, setStatus] = useState("");
  const [form, setForm] = useState({
    service_type: "",
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  useEffect(() => {
    const fetchServices = async () => {
      try {
        const response = await api.get("/help-services/");
        setServices(response.data);
      } catch (err) {
        setError("Unable to load help services.");
      } finally {
        setLoading(false);
      }
    };
    fetchServices();
  }, []);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setStatus("");
    try {
      await api.post("/help-requests/", form);
      setForm({ service_type: "", name: "", email: "", phone: "", message: "" });
      setStatus("Request sent successfully.");
    } catch (err) {
      setStatus("Unable to send request right now.");
    }
  };

  if (loading) return <Loading />;
  if (error) return <ErrorState message={error} />;

  return (
    <Section>
      <SectionTitle>Get My Help</SectionTitle>
      <SectionSubtitle>Guided support for accreditation and personal guidance.</SectionSubtitle>
      <Grid>
        {services.map((service) => (
          <Card key={service.id}>
            <h3>{service.type}</h3>
            <p>{service.description}</p>
            <p>{service.contact_info}</p>
          </Card>
        ))}
      </Grid>

      <SectionTitle style={{ marginTop: "3rem" }}>Request Personal Guidance</SectionTitle>
      <Form onSubmit={handleSubmit}>
        <select
          value={form.service_type}
          onChange={(event) => setForm({ ...form, service_type: event.target.value })}
          required
        >
          <option value="">Select a service</option>
          {services.map((service) => (
            <option key={service.id} value={service.type}>
              {service.type}
            </option>
          ))}
        </select>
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
          placeholder="Tell us your needs"
          value={form.message}
          onChange={(event) => setForm({ ...form, message: event.target.value })}
          required
        />
        <button type="submit">Submit Request</button>
      </Form>
      {status && <p>{status}</p>}
    </Section>
  );
};

export default HelpPage;
