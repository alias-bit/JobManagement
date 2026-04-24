import React, { useState } from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Chip from '@mui/material/Chip';
import Divider from '@mui/material/Divider';
import IconButton from '@mui/material/IconButton';
import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import DialogActions from '@mui/material/DialogActions';
import Button from '@mui/material/Button';
import DeleteIcon from '@mui/icons-material/DeleteOutlined';
import StepItem from './StepItem';
import FileUploadDialog from './FileUploadDialog';
import { useJobContext } from '@/context/JobContext';

const STEP_ACTION_LABELS = ['Upload', 'Rename', 'Send', 'Signal'];

export default function JobDetail() {
  const { state, dispatch } = useJobContext();
  const [dialogOpen, setDialogOpen] = useState(false);
  const [dialogMode, setDialogMode] = useState('upload');
  const [confirmOpen, setConfirmOpen] = useState(false);
  const job = state.selectedJob;
  const selectedStepIndex = state.selectedStepIndex;

  if (!job) {
    return (
      <Box sx={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <Typography variant="body1" color="text.secondary">
          Select a job to view details
        </Typography>
      </Box>
    );
  }

  const activeStepIndex = job.steps.findIndex((s) => s.status !== 'Completed');

  const handleDeleteJob = () => {
    setConfirmOpen(true);
  };

  const handleConfirmDelete = () => {
    dispatch({ type: 'DELETE_JOB', payload: { jobId: job.id } });
    setConfirmOpen(false);
  };

  const handleSelectStep = (idx) => {
    dispatch({ type: 'SELECT_STEP', payload: idx });
  };

  const handleStepAction = (stepIndex) => {
    if (stepIndex === 0) {
      setDialogMode('upload');
      setDialogOpen(true);
    } else if (stepIndex === 1) {
      setDialogMode('rename');
      setDialogOpen(true);
    } else {
      dispatch({
        type: 'UPDATE_STEP',
        payload: { jobId: job.id, stepIndex, newStatus: 'Completed' },
      });
    }
  };

  const handleUpload = ({ jobId, fileName }) => {
    dispatch({ type: 'UPLOAD_FILE', payload: { jobId, fileName } });
  };

  const handleRename = ({ jobId, originalName, renamedName }) => {
    dispatch({ type: 'RENAME_FILE', payload: { jobId, originalName, renamedName } });
  };

  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        height: '100%',
        backgroundColor: '#ffffff',
        borderLeft: '1px solid #e0e0e0',
        borderRight: '1px solid #e0e0e0',
        width: { md: '25%' },
        overflow: 'hidden',
      }}
    >
      {/* Fixed job info header */}
      <Box sx={{ flexShrink: 0, px: 3, pt: 3, pb: 2 }}>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 0.5 }}>
          {job.jobType}
        </Typography>
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <Typography variant="h4" sx={{ fontWeight: 600 }}>
            {job.jobName}
          </Typography>
          <IconButton size="small" color="danger" onClick={handleDeleteJob}>
            <DeleteIcon fontSize="small" />
          </IconButton>
        </Box>
        <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
          {job.started} → {job.completed || 'In Progress'}
        </Typography>
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <Typography variant="body2" sx={{ mt: 0.5 }}>
            {job.stepsCompleted} steps completed
          </Typography>
          <Chip
            label={job.status}
            color={job.status === 'Completed' ? 'success' : job.status === 'Running' ? 'info' : 'default'}
            size="small"
            variant="outlined"
          />
        </Box>
      </Box>

      <Divider />

      <Box
        sx={{
          flex: 1,
          overflowY: 'auto',
          px: 3,
          py: 2,
          backgroundColor: '#F8F9FA',
          '&::-webkit-scrollbar': { display: 'none' },
          scrollbarWidth: 'none',
        }}
      >
        {job.steps.map((step, idx) => (
          <StepItem
            key={step.id}
            step={step}
            index={idx}
            isSelected={idx === selectedStepIndex}
            actionLabel={STEP_ACTION_LABELS[idx]}
            onClick={() => handleSelectStep(idx)}
            onAction={() => handleStepAction(idx)}
          />
        ))}
      </Box>

      <FileUploadDialog
        open={dialogOpen}
        onClose={() => setDialogOpen(false)}
        mode={dialogMode}
        jobId={job.id}
        step={selectedStepIndex !== null ? job.steps[selectedStepIndex] : null}
        onUpload={handleUpload}
        onRename={handleRename}
      />

      <Dialog open={confirmOpen} onClose={() => setConfirmOpen(false)} maxWidth="xs">
        <DialogTitle>Delete Job</DialogTitle>
        <DialogContent>
          <Typography variant="body2">
            Are you sure you want to delete &quot;{job.jobName}&quot;? This action cannot be undone.
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setConfirmOpen(false)} sx={{ textTransform: 'none' }}>Cancel</Button>
          <Button onClick={handleConfirmDelete} variant="contained" color="error" sx={{ textTransform: 'none' }}>Delete</Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}
