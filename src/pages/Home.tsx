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

export default function Home() {
  return (
    <main>
      <Title>Welcome to the Multi-Theme Switcher App</Title>
      <Paragraph>
        Switch between three unique themes. Layout, fonts, and colors change instantly!
      </Paragraph>
    </main>
  );
}
