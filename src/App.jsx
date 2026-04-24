import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { JobProvider } from './context/JobContext';
import Navbar from './components/Navbar';
import Dashboard from './pages/Dashboard';
import Job from './pages/Job/Job';
import Records from './pages/Records';
import User from './pages/User';
import Box from '@mui/material/Box';

export default function App() {
  return (
    <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <JobProvider>
        <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
          <Navbar />
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/jobs" element={<Job />} />
            <Route path="/records" element={<Records />} />
            <Route path="/user" element={<User />} />
          </Routes>
        </Box>
      </JobProvider>
    </BrowserRouter>
  );
}
