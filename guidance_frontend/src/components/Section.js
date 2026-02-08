import styled from "styled-components";

const Section = styled.section`
  padding: 3.5rem 1.5rem;
`;

export const SectionTitle = styled.h2`
  font-size: 2rem;
  margin-bottom: 1rem;
`;

export const SectionSubtitle = styled.p`
  color: ${({ theme }) => theme.colors.muted};
  margin-bottom: 2rem;
`;

export default Section;
