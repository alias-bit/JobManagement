import React, { useState } from 'react';
import Box from '@mui/material/Box';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import JobCard from './JobCard';
import ArrowRightIcon from '@mui/icons-material/KeyboardArrowRightOutlined';
import ArrowLeftIcon from '@mui/icons-material/KeyboardArrowLeftOutlined';
import { useJobContext } from '@/context/JobContext';

export default function JobList() {
  const { state, dispatch, filteredJobs } = useJobContext();
  const [collapsed, setCollapsed] = useState(false);

  const handleSelectJob = (job) => {
    dispatch({ type: 'SELECT_JOB', payload: job });
  };

  return (
    <Box
      sx={{
        width: collapsed ? 40 : { md: '20%' },
        flexShrink: 0,
        display: 'flex',
        flexDirection: 'column',
        height: '100%',
        backgroundColor: '#f0f2f5',
        overflow: 'hidden',
        transition: 'width 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
      }}
    >
      <Box sx={{
        px: 2,
        pt: 2,
        pb: 1,
        display: 'flex',
        justifyContent: collapsed ? 'center' : 'space-between',
        alignItems: 'center',
        flexShrink: 0,
      }}>
        {!collapsed && (
          <Typography variant="h4" noWrap>
            Job List
          </Typography>
        )}
        <IconButton
          size="small"
          onClick={() => setCollapsed(!collapsed)}
          sx={{ border: '1px solid #e0e0e0', borderRadius: 0, p: 0 }}
        >
          {collapsed ? <ArrowRightIcon /> : <ArrowLeftIcon />}
        </IconButton>
      </Box>

      {!collapsed && (
        <Box sx={{
          flex: 1,
          overflowY: 'auto',
          px: 2,
          '&::-webkit-scrollbar': { display: 'none' },
          scrollbarWidth: 'none',
          msOverflowStyle: 'none',
        }}>
          {filteredJobs.length === 0 && (
            <Typography variant="body2" color="text.secondary" sx={{ mt: 2, textAlign: 'center' }}>
              No jobs match the current filters.
            </Typography>
          )}
          {filteredJobs.map((job) => (
            <JobCard
              key={job.id}
              job={job}
              selected={state.selectedJob?.id === job.id}
              onClick={() => handleSelectJob(job)}
            />
          ))}
        </Box>
      )}
    </Box>
  );
}
