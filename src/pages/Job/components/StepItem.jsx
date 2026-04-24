import React from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Chip from '@mui/material/Chip';
import Button from '@mui/material/Button';

export default function StepItem({ step, index, isSelected, actionLabel, onClick, onAction }) {
  return (
    <Box
      onClick={onClick}
      sx={{
        position: 'relative',
        backgroundColor: isSelected ? '#F0F4FF' : '#ffffff',
        borderRadius: 0,
        overflow: 'hidden',
        border: isSelected ? '1px solid #001AFF' : '1px solid #e0e0e0',
        mb: 2,
        cursor: 'pointer',
        transition: 'background-color 0.15s, border-color 0.15s',
        '&:hover': { borderColor: '#001AFF' },
      }}
    >
      {isSelected && (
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

      <Box sx={{ px: 2.5, pt: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Typography variant="body1" sx={{ fontWeight: 700, color: '#111111' }}>
          {index + 1} {step.name}
        </Typography>
        <Chip
          label={step.status}
          color={step.status === 'Completed' ? 'success' : step.status === 'Running' ? 'info' : 'default'}
          size="small"
          variant="outlined"
        />
      </Box>

      <Box sx={{ px: 2.5, pt: 0.5, pb: 1.5 }}>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 1.5 }}>
          {step.description}
        </Typography>
        <Button
          variant="outlined"
          size="small"
          onClick={(e) => { e.stopPropagation(); onAction(); }}
          sx={{
            borderColor: '#CCCCCC',
            color: '#111111',
            borderRadius: '2px',
            textTransform: 'none',
            '&:hover': {
              borderColor: '#BBBBBB',
              backgroundColor: '#F5F5F5',
            },
          }}
        >
          {actionLabel}
        </Button>
      </Box>
    </Box>
  );
}
