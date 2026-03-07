import React, { Suspense } from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import { ThemeProvider } from '@mui/material/styles';
import { mainTheme } from './themes';

ReactDOM.createRoot(document.getElementById('root') as HTMLElement).render(
  <React.StrictMode>
    <ThemeProvider theme={mainTheme} defaultMode="light">
      <Suspense fallback={<h1>Loading ...</h1>}>
        <App />
      </Suspense>
    </ThemeProvider>
  </React.StrictMode>
);
