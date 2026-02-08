import styled from "styled-components";

const Wrapper = styled.section`
  min-height: 60vh;
  display: grid;
  place-items: center;
  text-align: center;
  padding: 3rem 1.5rem;
`;

const NotFoundPage = () => (
  <Wrapper>
    <div>
      <h1>Page not found</h1>
      <p>Let’s get you back to guidance.</p>
    </div>
  </Wrapper>
);

export default NotFoundPage;
