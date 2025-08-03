import React, { useState } from 'react';
import { useTheme } from '../theme/ThemeProvider';
import styled from 'styled-components';
import { Link } from 'react-router-dom';

const HeaderBar = styled.header`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 64px;
  background: ${({ theme }) => theme.background};
  color: ${({ theme }) => theme.color};
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 2rem 0 2rem;
  box-shadow: 0 2px 8px rgba(0,0,0,0.04);
  z-index: 100;
  transition: background 0.3s, color 0.3s;
  @media (max-width: 600px) {
    flex-direction: row;
    padding: 0 1rem 0 0.5rem;
    height: 56px;
  }
`;

const AppLogo = styled.div`
  font-family: ${({ theme }) => theme.font};
  font-size: 1.5rem;
  font-weight: bold;
  white-space: nowrap;
  @media (max-width: 600px) {
    font-size: 1.1rem;
    max-width: 120px;
    overflow: hidden;
    text-overflow: ellipsis;
  }
`;

const ThemeSelect = styled.select`
  font-size: 1rem;
  padding: 0.25rem 0.75rem;
  border-radius: 6px;
  border: 3px solid grey;
  background: ${({ theme }) => theme.background};
  color: ${({ theme }) => theme.color};
  transition: background 0.3s, color 0.3s;
  min-width: 90px;
  max-width: 120px;
  box-sizing: border-box;
  margin-left: 0.5rem;
  margin-right: 50px;
  text-align: center;
  @media (max-width: 600px) {
    font-size: 0.9rem;
    padding: 0.2rem 0.5rem;
    min-width: 70px;
    max-width: 90px;
    margin-left: 0.25rem;
    position: relative;
    z-index: 102;
  }
`;

const Nav = styled.nav`
  display: flex;
  gap: 2rem;
  align-items: center;
  @media (max-width: 600px) {
    flex-direction: column;
    gap: 0.5rem;
    position: absolute;
    top: 64px;
    left: 0;
    width: 100%;
    background: ${({ theme }) => theme.background};
    padding: 1rem 0;
    z-index: 99;
  }
`;

const NavLink = styled(Link)`
  color: ${({ theme }) => theme.color};
  text-decoration: none;
  font-size: 1.1rem;
  font-weight: 500;
  padding: 0.25rem 0.75rem;
  border-radius: 6px;
  transition: background 0.2s, color 0.2s;
  &:hover {
    background: ${({ theme }) => theme.color};
    color: ${({ theme }) => theme.background};
  }
`;

const Hamburger = styled.button`
  display: none;
  background: none;
  border: none;
  font-size: 2rem;
  color: ${({ theme }) => theme.color};
  cursor: pointer;
  @media (max-width: 600px) {
    display: block;
    margin-left: auto;
    margin-right: 0.25rem;
    position: relative;
    right: 0;
    top: 0;
    z-index: 103;
  }
`;

const Drawer = styled.div`
  position: fixed;
  top: 0;
  right: 0;
  height: 100vh;
  width: 70vw;
  max-width: 320px;
  background: ${({ theme }) => theme.background};
  box-shadow: -2px 0 12px rgba(0,0,0,0.12);
  z-index: 200;
  display: flex;
  flex-direction: column;
  padding-top: 80px;
  transition: transform 0.3s cubic-bezier(.4,0,.2,1);
  transform: translateX(0);
  @media (min-width: 601px) {
    display: none;
  }
`;

const DrawerBackdrop = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  background: rgba(0,0,0,0.2);
  z-index: 199;
  @media (min-width: 601px) {
    display: none;
  }
`;

export function Header() {
  const { theme, setTheme } = useTheme();
  const [navOpen, setNavOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  // Responsive detection
  React.useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 600);
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <HeaderBar>
      <AppLogo>Multi-Theme Switcher</AppLogo>
      {!isMobile && (
        <Nav>
          <NavLink to="/">Home</NavLink>
          <NavLink to="/about">About</NavLink>
          <NavLink to="/contact">Contact</NavLink>
        </Nav>
      )}
      <ThemeSelect
        value={theme}
        onChange={e => setTheme(e.target.value as any)}
        aria-label="Switch Theme"
      >
        <option value="theme1">Light</option>
        <option value="theme2">Dark</option>
        <option value="theme3">Colorful</option>
      </ThemeSelect>
      {isMobile && (
        <Hamburger onClick={() => setNavOpen(v => !v)} aria-label="Toggle navigation">
          ☰
        </Hamburger>
      )}
      {isMobile && navOpen && (
        <>
          <DrawerBackdrop onClick={() => setNavOpen(false)} />
          <Drawer>
            <Nav>
              <NavLink to="/" onClick={() => setNavOpen(false)}>Home</NavLink>
              <NavLink to="/about" onClick={() => setNavOpen(false)}>About</NavLink>
              <NavLink to="/contact" onClick={() => setNavOpen(false)}>Contact</NavLink>
            </Nav>
          </Drawer>
        </>
      )}
    </HeaderBar>
  );
}
