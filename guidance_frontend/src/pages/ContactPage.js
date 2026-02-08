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

  input, textarea {
    padding: 0.75rem 1rem;
    border-radius: 12px;
    border: 1px solid ${({ theme }) => theme.colors.border};
  }

  button {
    background: ${({ theme }) => theme.colors.accent};
    color: #fff;
    border: none;
    padding: 0.8rem 1.5rem;
    border-radius: 12px;
    cursor: pointer;
  }
`;

const ContactPage = () => {
  const [contact, setContact] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [status, setStatus] = useState("");
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });

  useEffect(() => {
    const fetchContact = async () => {
      try {
        const response = await api.get("/contact-details/");
        setContact(response.data[0]);
      } catch (err) {
        setError("Unable to load contact details.");
      } finally {
        setLoading(false);
      }
    };
    fetchContact();
  }, []);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setStatus("");
    try {
      await api.post("/contact-messages/", form);
      setForm({ name: "", email: "", subject: "", message: "" });
      setStatus("Message sent successfully.");
    } catch (err) {
      setStatus("Unable to send message right now.");
    }
  };

  if (loading) return <Loading />;
  if (error) return <ErrorState message={error} />;

  return (
    <Section>
      <SectionTitle>Contact Us</SectionTitle>
      <SectionSubtitle>We’re here to guide you.</SectionSubtitle>
      <Grid>
        <Card>
          <h3>Contact Details</h3>
          <p>{contact?.address}</p>
          <p>{contact?.phone}</p>
          <p>{contact?.email}</p>
        </Card>
        <Card>
          <h3>Social Links</h3>
          {contact?.social_links &&
            Object.entries(contact.social_links).map(([platform, link]) => (
              <p key={platform}>
                <a href={link} target="_blank" rel="noreferrer">
                  {platform}
                </a>
              </p>
            ))}
        </Card>
      </Grid>

      {contact?.map_embed_url && (
        <Card style={{ marginTop: "2rem" }}>
          <iframe
            title="map"
            src={contact.map_embed_url}
            width="100%"
            height="320"
            style={{ border: 0 }}
            loading="lazy"
          />
        </Card>
      )}

      <SectionTitle style={{ marginTop: "3rem" }}>Send a Message</SectionTitle>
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
          placeholder="Subject"
          value={form.subject}
          onChange={(event) => setForm({ ...form, subject: event.target.value })}
          required
        />
        <textarea
          rows="4"
          placeholder="Message"
          value={form.message}
          onChange={(event) => setForm({ ...form, message: event.target.value })}
          required
        />
        <button type="submit">Send Message</button>
      </Form>
      {status && <p>{status}</p>}
    </Section>
  );
};

export default ContactPage;
