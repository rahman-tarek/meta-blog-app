import React from 'react'
import { Outlet } from 'react-router';
import Header from './components/Header';
import Footer from './components/Footer';
import { BlogProvider } from './context/BlogContext';
import { ThemeContext } from './context/ThemeContext';
import { useState } from 'react';
import { useContext } from 'react';

const App = () => {
  const [isDark, setIsDark] = useState(false);
  return (
    <>
      <ThemeContext.Provider value={{ isDark, setIsDark }}>
        <BlogProvider>
          <Header />
          <main className={`min-h-screen ${isDark ? 'dark' : 'light'}`}>
            <Outlet />
          </main>
          <Footer />
        </BlogProvider>
      </ThemeContext.Provider>
    </>
  )
}

export default App;