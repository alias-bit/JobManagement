import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { BrowserRouter } from 'react-router-dom';
import { JobProvider } from '../context/JobContext';
import JobRecords from '../pages/Job/Job';

function renderWithProviders(ui) {
  return render(
    <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <JobProvider>{ui}</JobProvider>
    </BrowserRouter>
  );
}

describe('FileUpload and Rename', () => {
  it('opens upload dialog when Upload button is clicked', async () => {
    const user = userEvent.setup();
    renderWithProviders(<JobRecords />);

    const uploadButtons = screen.getAllByRole('button', { name: 'Upload' });
    await user.click(uploadButtons[0]);

    expect(screen.getByText('Upload File')).toBeInTheDocument();
    expect(screen.getByText(/Click or drag file here to upload/i)).toBeInTheDocument();
  });

  it('opens rename dialog when Rename button is clicked', async () => {
    const user = userEvent.setup();
    renderWithProviders(<JobRecords />);

    const renameButtons = screen.getAllByRole('button', { name: 'Rename' });
    await user.click(renameButtons[0]);

    expect(screen.getByText('Rename File')).toBeInTheDocument();
    expect(screen.getByLabelText('Original Name')).toBeInTheDocument();
    expect(screen.getByLabelText('New Name')).toBeInTheDocument();
  });

  it('submit button is disabled when no file is selected', async () => {
    const user = userEvent.setup();
    renderWithProviders(<JobRecords />);

    const uploadButtons = screen.getAllByRole('button', { name: 'Upload' });
    await user.click(uploadButtons[0]);

    const dialogUploadButton = screen.getByRole('button', { name: 'Upload' });
    expect(dialogUploadButton).toBeDisabled();
  });
});
