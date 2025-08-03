import { ThemeProvider } from './theme/ThemeProvider';
import { Header } from './components/Header';
import { ProductGrid } from './components/ProductGrid';
import Home from './pages/Home';
import About from './pages/About';
import Contact from './pages/Contact';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import styled, { createGlobalStyle } from 'styled-components';
import type { AppTheme } from './theme';

declare module 'styled-components' {
  export interface DefaultTheme extends AppTheme {}
}

const GlobalStyle = createGlobalStyle`
  body {
    margin: 0;
    padding: 0;
    font-family: ${({ theme }) => theme.font};
    background: ${({ theme }) => theme.background};
    color: ${({ theme }) => theme.color};
    transition: background 0.3s, color 0.3s;
  }
`;

const Content = styled.div`
  margin-top: 64px;
  padding: 2rem;
`;

function App() {
  return (
    <ThemeProvider>
      <GlobalStyle />
      <Router>
        <Header />
        <Content>
          <Routes>
            <Route path="/" element={<><Home /><ProductGrid /></>} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </Content>
      </Router>
    </ThemeProvider>
  );
}

export default App;
