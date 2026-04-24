import React from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Chip from '@mui/material/Chip';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import Card from '@mui/material/Card';
import { useJobContext } from '@/context/JobContext';

function TabPanel({ children, value, index }) {
  return value === index ? <Box>{children}</Box> : null;
}

export default function StepDetail() {
  const { state } = useJobContext();
  const job = state.selectedJob;
  const stepIndex = state.selectedStepIndex;

  if (!job || stepIndex === null || stepIndex === undefined) {
    return (
      <Box
        sx={{
          flex: 1,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <Typography variant="body1" color="text.secondary">
          Select a step to view details
        </Typography>
      </Box>
    );
  }

  const step = job.steps[stepIndex];

  if (!step) {
    return (
      <Box
        sx={{
          flex: 1,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <Typography variant="body1" color="text.secondary">
          Step not found
        </Typography>
      </Box>
    );
  }

  return (
    <Box sx={{ flex: 1, overflowY: 'auto', px: 3, py: 2, backgroundColor: '#f0f2f5' }}>
      <Box sx={{ mb: 2 }}>
        <Typography variant="h5" sx={{ fontWeight: 600 }}>
          {step.name}
        </Typography>
        <Typography variant="body2" color="text.secondary">
          {step.description}
        </Typography>
      </Box>

      <Card
        sx={{
          border: '1px solid #e0e0e0',
          borderRadius: 0,
          overflow: 'hidden',
        }}
      >
        <Tabs value={0} sx={{ borderBottom: '1px solid #e0e0e0' }}>
          <Tab label="Overview" />
        </Tabs>

        <TabPanel value={0} index={0}>
          <Box sx={{ px: 2.5, py: 2 }}>
            <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap', flexDirection: 'column' }}>
              <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>Step Status</Typography>
              <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                <Typography variant="body2" color="text.secondary">State</Typography>
                <Chip
                  label={step.status}
                  color={step.status === 'Completed' ? 'success' : step.status === 'Running' ? 'info' : 'default'}
                  size="small"
                  variant="outlined"
                />
              </Box>
              <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                <Typography variant="body2" color="text.secondary">Detail</Typography>
                <Typography variant="body2" sx={{ fontWeight: 600 }}>{step.status}</Typography>
              </Box>
              <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                <Typography variant="body2" color="text.secondary">Step ID</Typography>
                <Typography variant="body2" sx={{ fontWeight: 600 }}>{step.id}</Typography>
              </Box>
              <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                <Typography variant="body2" color="text.secondary">Job ID</Typography>
                <Typography variant="body2" sx={{ fontWeight: 600 }}>{job.id}</Typography>
              </Box>
              <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                <Typography variant="body2" color="text.secondary">Runtime step id</Typography>
                <Typography variant="body2" sx={{ fontWeight: 600 }}>{job.runtimeId}</Typography>
              </Box>
              {step.fileName && (
                <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                  <Typography variant="body2" color="text.secondary">File Name</Typography>
                  <Typography variant="body2" sx={{ fontWeight: 600 }}>{step.fileName}</Typography>
                </Box>
              )}
              {step.originalName && (
                <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                  <Typography variant="body2" color="text.secondary">Original Name</Typography>
                  <Typography variant="body2" sx={{ fontWeight: 600 }}>{step.originalName}</Typography>
                </Box>
              )}
              {step.renamedName && (
                <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                  <Typography variant="body2" color="text.secondary">Renamed Name</Typography>
                  <Typography variant="body2" sx={{ fontWeight: 600 }}>{step.renamedName}</Typography>
                </Box>
              )}
              <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                <Typography variant="body2" color="text.secondary">Runtime</Typography>
                <Typography variant="body2" sx={{ fontWeight: 600 }}>{job.runtime}</Typography>
              </Box>
              <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                <Typography variant="body2" color="text.secondary">Runtime status</Typography>
                <Typography variant="body2" sx={{ fontWeight: 600 }}>{step.status.toUpperCase()}</Typography>
              </Box>
            </Box>
          </Box>
        </TabPanel>
      </Card>
    </Box>
  );
}
