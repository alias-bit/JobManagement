import { describe, it, expect } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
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

describe('Page Render', () => {
  it('renders the full job page with core elements', () => {
    renderWithProviders(<JobRecords />);

    // Left panel: job list header
    expect(screen.getByText('Job List')).toBeInTheDocument();

    // Filter bar: Type dropdown exists
    expect(screen.getAllByLabelText('Type').length).toBeGreaterThan(0);

    // Default selected job (mockJobs[0]) shown in both list and detail panel
    expect(screen.getAllByText('Data Import Task').length).toBeGreaterThanOrEqual(2);

    // Step items rendered for selected job (4 steps for JID-001)
    expect(screen.getByText('1 Upload')).toBeInTheDocument();
    expect(screen.getByText('2 Rename File')).toBeInTheDocument();
  });
});

describe('Filter Functionality', () => {
  it('filters jobs and updates selected job accordingly', async () => {
    const user = userEvent.setup();
    renderWithProviders(<JobRecords />);

    // Before filter: both Import and Export jobs visible
    expect(screen.getAllByText('Report Export Task').length).toBeGreaterThan(0);
    expect(screen.getAllByText('Data Import Task').length).toBeGreaterThan(0);

    // Select Type = "Export"
    const typeSelects = screen.getAllByLabelText('Type');
    await user.click(typeSelects[0]);
    const exportOption = await screen.findByRole('option', { name: 'Export' });
    await user.click(exportOption);

    // Only Export jobs remain — Import jobs gone from both list and detail
    expect(screen.queryByText('Data Import Task')).not.toBeInTheDocument();
    expect(screen.getAllByText('Report Export Task').length).toBeGreaterThan(0);

    // Reset to "All"
    await user.click(typeSelects[0]);
    const allOption = await screen.findByRole('option', { name: 'All' });
    await user.click(allOption);

    // All jobs visible again
    expect(screen.getAllByText('Data Import Task').length).toBeGreaterThan(0);
    expect(screen.getAllByText('Report Export Task').length).toBeGreaterThan(0);
  });
});

describe('Upload and Rename Buttons', () => {
  it('opens upload and rename dialogs when buttons are clicked', async () => {
    const user = userEvent.setup();
    renderWithProviders(<JobRecords />);

    // Click the first Upload button (step action)
    const uploadButtons = screen.getAllByRole('button', { name: 'Upload' });
    await user.click(uploadButtons[0]);

    // Upload dialog opens
    expect(screen.getByText('Upload File')).toBeInTheDocument();
    expect(screen.getByText(/Click or drag file here to upload/i)).toBeInTheDocument();

    // Close dialog via Cancel
    await user.click(screen.getByRole('button', { name: 'Cancel' }));

    // Wait for dialog to close, then find Rename buttons
    await waitFor(() => {
      expect(screen.queryByText('Upload File')).not.toBeInTheDocument();
    });

    const renameButtons = screen.getAllByRole('button', { name: 'Rename' });
    await user.click(renameButtons[0]);

    // Rename dialog opens
    expect(screen.getByText('Rename File')).toBeInTheDocument();
    expect(screen.getByLabelText('Original Name')).toBeInTheDocument();
    expect(screen.getByLabelText('New Name')).toBeInTheDocument();
  });
});
