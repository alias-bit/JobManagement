import React from 'react';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import Chip from '@mui/material/Chip';
import Box from '@mui/material/Box';

export default function JobCard({ job, selected, onClick }) {
  const statusColor = job.status === 'Completed' ? 'success' : 'info';

  return (
    <Card
      onClick={onClick}
      sx={{
        mb: 1,
        cursor: 'pointer',
        borderRadius: 0,
        position: 'relative',
        border: selected ? '1px solid #001AFF' : '1px solid #e0e0e0',
        backgroundColor: selected ? '#F0F4FF' : '#ffffff',
        '&:hover': {
          borderColor: '#001AFF',
        },
        boxShadow: '0px 2px 2px rgba(0, 0, 0, 0.06)',
      }}
      variant="outlined"
    >
      {selected && (
        <Box
          sx={{
            position: 'absolute',
            left: 0,
            top: 0,
            bottom: 0,
            width: 4,
            backgroundColor: '#001AFF',
          }}
        />
      )}
      <CardContent sx={{ py: 1.5, px: 2, '&:last-child': { pb: 1.5 } }}>
        <Typography variant="body2" color="text.secondary">
          {job.jobType && `Job Type ${job.jobType}`}
        </Typography>
        <Typography variant="h4" fontWeight={600} noWrap sx={{ mt: 0.5 }}>
          {job.jobName}
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
          Job ID: {job.id}
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
          Started: {job.started}
        </Typography>
        <Chip label={job.status} variant="outlined" color={statusColor} size="small"  sx={{ mt: 0.5 }}/>
        <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
          Runtime ID: {job.runtimeId}
        </Typography>
      </CardContent>
    </Card>
  );
}
