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

export default function Contact() {
  return (
    <main>
      <Title>Contact</Title>
      <Paragraph>
        Hipster Pte. Ltd. <br /> 
        # 01-04, 75 Ayer Rajah Crescent, 139953, Singapore<br />
        UEN. 201621408D <br /> Contact: +6582314107 <br /> Email: hr@hipster-inc.com
      </Paragraph>
    </main>
  );
}
