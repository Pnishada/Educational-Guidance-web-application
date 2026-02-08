import styled from "styled-components";

const Wrapper = styled.footer`
  margin-top: 4rem;
  padding: 2rem 1.5rem;
  background: ${({ theme }) => theme.colors.surface};
  border-top: 1px solid ${({ theme }) => theme.colors.border};
`;

const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  color: ${({ theme }) => theme.colors.muted};
`;

const Footer = () => (
  <Wrapper>
    <Container>
      <strong>The Coacher</strong>
      <span>Empowering education and career pathways with curated insights.</span>
    </Container>
  </Wrapper>
);

export default Footer;
