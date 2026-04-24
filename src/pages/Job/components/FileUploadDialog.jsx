import React, { useState, useRef, useEffect } from 'react';
import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import DialogActions from '@mui/material/DialogActions';
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import CloudUploadIcon from '@mui/icons-material/CloudUploadOutlined';
import InsertDriveFileIcon from '@mui/icons-material/InsertDriveFileOutlined';

function formatFileSize(bytes) {
  if (bytes < 1024) return bytes + ' B';
  if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
  return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
}

export default function FileUploadDialog({ open, onClose, mode, jobId, step, onUpload, onRename }) {
  const [file, setFile] = useState(null);
  const [originalName, setOriginalName] = useState('');
  const [renamedName, setRenamedName] = useState('');
  const [dragOver, setDragOver] = useState(false);
  const inputRef = useRef(null);

  useEffect(() => {
    if (open && mode === 'rename' && step) {
      setOriginalName(step.originalName || step.fileName || '');
      setRenamedName(step.renamedName || '');
    }
  }, [open, mode, step]);

  const handleFileSelect = (e) => {
    const selected = e.target.files?.[0];
    if (selected) setFile(selected);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragOver(false);
    const dropped = e.dataTransfer.files?.[0];
    if (dropped) setFile(dropped);
  };

  const handleSubmit = () => {
    if (mode === 'upload' && file) {
      onUpload({ jobId, fileName: file.name });
      setFile(null);
      onClose();
    } else if (mode === 'rename' && originalName.trim() && renamedName.trim()) {
      onRename({
        jobId,
        originalName: originalName.trim(),
        renamedName: renamedName.trim(),
      });
      setOriginalName('');
      setRenamedName('');
      onClose();
    }
  };

  const handleClose = () => {
    setFile(null);
    setOriginalName('');
    setRenamedName('');
    setDragOver(false);
    onClose();
  };

  return (
    <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth>
      <DialogTitle>
        {mode === 'upload' ? 'Upload File' : 'Rename File'}
      </DialogTitle>
      <DialogContent>
        {mode === 'upload' ? (
          <Box sx={{ mt: 1 }}>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
              Select or drag a file to upload to the first step&apos;s input directory.
            </Typography>
            <input
              ref={inputRef}
              type="file"
              hidden
              onChange={handleFileSelect}
            />
            {file ? (
              <Box
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 1.5,
                  p: 2,
                  border: '1px solid #e0e0e0',
                  borderRadius: 1,
                  backgroundColor: '#fafafa',
                }}
              >
                <InsertDriveFileIcon sx={{ color: 'primary.main' }} />
                <Box sx={{ flexGrow: 1, minWidth: 0 }}>
                  <Typography variant="body2" sx={{ fontWeight: 600 }} noWrap>
                    {file.name}
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    {formatFileSize(file.size)}
                  </Typography>
                </Box>
                <Button size="small" onClick={() => setFile(null)} sx={{ textTransform: 'none' }}>
                  Remove
                </Button>
              </Box>
            ) : (
              <Box
                onClick={() => inputRef.current?.click()}
                onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
                onDragLeave={() => setDragOver(false)}
                onDrop={handleDrop}
                sx={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  py: 4,
                  border: '2px dashed',
                  borderColor: dragOver ? 'primary.main' : '#cccccc',
                  borderRadius: 1,
                  cursor: 'pointer',
                  backgroundColor: dragOver ? 'rgba(0, 26, 255, 0.04)' : 'transparent',
                  transition: 'border-color 0.2s, background-color 0.2s',
                  '&:hover': { borderColor: 'primary.main' },
                }}
              >
                <CloudUploadIcon sx={{ fontSize: 40, color: '#999999', mb: 1 }} />
                <Typography variant="body2" color="text.secondary">
                  Click or drag file here to upload
                </Typography>
              </Box>
            )}
          </Box>
        ) : (
          <Box sx={{ mt: 1 }}>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
              Enter the original and new file names.
            </Typography>
            <TextField
              label="Original Name"
              fullWidth
              size="small"
              value={originalName}
              InputProps={{ readOnly: true }}
              sx={{ mb: 2 }}
            />
            <TextField
              label="New Name"
              fullWidth
              size="small"
              value={renamedName}
              onChange={(e) => setRenamedName(e.target.value)}
              placeholder="e.g., data.csv"
            />
          </Box>
        )}
      </DialogContent>
      <DialogActions>
        <Button onClick={handleClose} sx={{ textTransform: 'none' }}>
          Cancel
        </Button>
        <Button
          variant="contained"
          onClick={handleSubmit}
          disabled={
            mode === 'upload'
              ? !file
              : !originalName || !renamedName.trim()
          }
          sx={{ textTransform: 'none' }}
        >
          {mode === 'upload' ? 'Upload' : 'Rename'}
        </Button>
      </DialogActions>
    </Dialog>
  );
}
