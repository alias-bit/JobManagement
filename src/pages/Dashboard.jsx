import React from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';

export default function Dashboard() {
  return (
    <Box
      sx={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        height: 'calc(100vh - 48px)',
      }}
    >
      <Typography variant="h4" color="text.secondary">
        Dashboard (Coming Soon)
      </Typography>
    </Box>
  );
}
