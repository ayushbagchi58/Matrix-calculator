import React, { useState, useMemo } from 'react';
import { Route, Routes } from 'react-router-dom';
import { ThemeProvider, createTheme, CssBaseline } from '@mui/material';
import Home from '../Pages/Home';
import Error404 from '../Pages/Error404';
import Header from '../Layouts/Header';
import Footer from '../Components/Footer.jsx'

const Routing = () => {
  const [darkMode, setDarkMode] = useState(false);

  const toggleDarkMode = () => {
    setDarkMode((prev) => !prev);
  };

  const theme = useMemo(
    () =>
      createTheme({
        palette: {
          mode: darkMode ? 'dark' : 'light',
          ...(darkMode && {
            background: {
              default: '#121212',
              paper: '#1e1e1e', 
            },
            text: {
              primary: '#ffffff',
            },
          }),
        },
      }),
    [darkMode]
  );

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Header darkMode={darkMode} toggleDarkMode={toggleDarkMode} />
      <Routes>
        <Route path="/" element={<Home darkMode={darkMode} />} />
        <Route path="*" element={<Error404 />} />
      </Routes>
      <Footer/>
    </ThemeProvider>
  );
};

export default Routing;
