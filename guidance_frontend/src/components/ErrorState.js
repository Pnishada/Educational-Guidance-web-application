import styled from "styled-components";

const Wrapper = styled.div`
  padding: 2rem;
  margin: 2rem auto;
  max-width: 640px;
  text-align: center;
  border-radius: 16px;
  background: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.border};
`;

const ErrorState = ({ message }) => (
  <Wrapper>
    <h3>Something went wrong</h3>
    <p>{message}</p>
  </Wrapper>
);

export default ErrorState;
