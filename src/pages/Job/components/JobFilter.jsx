import React from 'react';
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import MenuItem from '@mui/material/MenuItem';
import Button from '@mui/material/Button';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import ArrowRightIcon from '@mui/icons-material/KeyboardArrowRightOutlined';
import { useJobContext } from '@/context/JobContext';
import { JOB_TYPES, NAME_LIST, STATUS_TYPES } from '@/data/mockJobs';

export default function JobFilter() {
  const { state, dispatch } = useJobContext();
  const { filters } = state;

  const handleFilterChange = (field) => (event) => {
    dispatch({
      type: 'SET_FILTER',
      payload: { [field]: event.target.value },
    });
  };

  const handleDateChange = (field) => (value) => {
    dispatch({
      type: 'SET_FILTER',
      payload: { [field]: value ? value.format('YYYY-MM-DD') : '' },
    });
  };

  return (
    <LocalizationProvider dateAdapter={AdapterDayjs}>
    <Box
      sx={{
        display: 'flex',
        alignItems: 'center',
        gap: 2,
        px: 3,
        py: 1.5,
        backgroundColor: '#ffffff',
        borderBottom: '1px solid #e0e0e0',
        flexWrap: { xs: 'wrap', sm: 'nowrap' },
      }}
    >
      <TextField
        label="Name"
        select
        size="small"
        value={filters.jobName}
        onChange={handleFilterChange('jobName')}
        sx={{ flex: 1 }}
      >
        {NAME_LIST.map((type) => (
          <MenuItem key={type} value={type}>
            {type}
          </MenuItem>
        ))}
      </TextField>
      <TextField
        label="Type"
        select
        size="small"
        value={filters.jobType}
        onChange={handleFilterChange('jobType')}
        sx={{ flex: 1 }}
      >
        {JOB_TYPES.map((type) => (
          <MenuItem key={type} value={type}>
            {type}
          </MenuItem>
        ))}
      </TextField>
      <TextField
        label="Status"
        select
        size="small"
        value={filters.jobStatus}
        onChange={handleFilterChange('jobStatus')}
        sx={{ flex: 1 }}
      >
        {STATUS_TYPES.map((type) => (
          <MenuItem key={type} value={type}>
            {type}
          </MenuItem>
        ))}
      </TextField>
      <DatePicker
        label="Start Date"
        slotProps={{ textField: { size: 'small' } }}
        value={filters.startDate || null}
        onChange={handleDateChange('startDate')}
        sx={{ flex: 1 }}
      />
      <DatePicker
        label="End Date"
        slotProps={{ textField: { size: 'small' } }}
        value={filters.endDate || null}
        onChange={handleDateChange('endDate')}
        sx={{ flex: 1 }}
      />
      <Button
        variant="contained"
        startIcon={<ArrowRightIcon />}
        sx={{ textTransform: 'none', backgroundColor: '#000080', alignItems: 'flex-start' }}
      >
        New Job
      </Button>
    </Box>
    </LocalizationProvider>
  );
}
