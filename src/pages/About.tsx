import styled from 'styled-components';

const Title = styled.h1`
  font-size: 2rem;
  margin-bottom: 1rem;
  font-family: ${({ theme }) => theme.font};
`;

const Paragraph = styled.p`
  font-size: 1.1rem;
  margin-bottom: 2rem;
`;

export default function About() {
  return (
    <main>
      <Title>About</Title>
      <Paragraph>
        <p>Welcome to the Multi-Theme Switcher App.</p> 
        <p>This app demonstrates a multi-theme switcher using React, TypeScript, Context API, and styled-components.</p> 
        <p>Switch between three unique themes. Layout, fonts, and colors change instantly!</p>
      </Paragraph>
    </main>
  );
}
