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

describe('JobFilter', () => {
  it('filters jobs by type when selecting Import', async () => {
    const user = userEvent.setup();
    renderWithProviders(<JobRecords />);

    expect(screen.getAllByText('Data Import Task').length).toBeGreaterThan(0);
    expect(screen.getByText('Report Export Task')).toBeInTheDocument();

    const typeSelects = screen.getAllByLabelText('Type');
    await user.click(typeSelects[0]);
    const importOption = await screen.findByRole('option', { name: 'Import' });
    await user.click(importOption);

    expect(screen.queryByText('Report Export Task')).not.toBeInTheDocument();
    expect(screen.queryByText('Backup Synchronization')).not.toBeInTheDocument();
    expect(screen.getAllByText('Data Import Task').length).toBeGreaterThan(0);
    expect(screen.getByText('Archive Cleanup')).toBeInTheDocument();
  });

  it('shows all jobs when filter is set to All', async () => {
    const user = userEvent.setup();
    renderWithProviders(<JobRecords />);

    const typeSelects = screen.getAllByLabelText('Type');
    await user.click(typeSelects[0]);
    const allOption = await screen.findByRole('option', { name: 'All' });
    await user.click(allOption);

    expect(screen.getAllByText('Data Import Task').length).toBeGreaterThan(0);
    expect(screen.getByText('Report Export Task')).toBeInTheDocument();
    expect(screen.getByText('Backup Synchronization')).toBeInTheDocument();
  });
});
