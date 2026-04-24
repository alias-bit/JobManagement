import React from 'react';
import Box from '@mui/material/Box';
import JobFilter from './components/JobFilter';
import JobList from './components/JobList';
import StepDetail from './components/StepDetail';
import JobDetail from './components/JobDetail';

export default function JobRecords() {
  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', height: 'calc(100vh - 48px)' }}>
      <JobFilter />

      <Box
        sx={{
          flex: 1,
          display: 'flex',
          overflow: 'hidden',
        }}
      >
        <JobList />
        <JobDetail />
        <StepDetail />
      </Box>
    </Box>
  );
}
