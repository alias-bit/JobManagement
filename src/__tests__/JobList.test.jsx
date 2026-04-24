import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import { JobProvider } from '../context/JobContext';
import JobList from '../pages/Job/components/JobList';

function renderWithProviders(ui) {
  return render(
    <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <JobProvider>{ui}</JobProvider>
    </BrowserRouter>
  );
}

describe('JobList', () => {
  it('renders the job list with mock job names', () => {
    renderWithProviders(<JobList />);

    expect(screen.getByText('Job List')).toBeInTheDocument();
    expect(screen.getByText('Data Import Task')).toBeInTheDocument();
    expect(screen.getByText('Report Export Task')).toBeInTheDocument();
    expect(screen.getByText('Backup Synchronization')).toBeInTheDocument();
  });

  it('renders job IDs correctly', () => {
    renderWithProviders(<JobList />);

    expect(screen.getByText(/JID-001/)).toBeInTheDocument();
    expect(screen.getByText(/JID-002/)).toBeInTheDocument();
  });

  it('renders status chips for jobs', () => {
    renderWithProviders(<JobList />);

    const completedChips = screen.getAllByText('Completed');
    expect(completedChips.length).toBeGreaterThan(0);
    const runningChips = screen.getAllByText('Running');
    expect(runningChips.length).toBeGreaterThan(0);
  });
});
