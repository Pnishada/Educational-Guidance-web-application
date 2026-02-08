import styled from "styled-components";

const Card = styled.div`
  background: ${({ theme }) => theme.gradients.card};
  border-radius: 20px;
  padding: 1.5rem;
  border: 1px solid ${({ theme }) => theme.colors.border};
  box-shadow: ${({ theme }) => theme.shadow};
  transition: transform 0.35s ease, box-shadow 0.35s ease;

  &:hover {
    transform: translateY(-6px) scale(1.01);
  }
`;

export default Card;
