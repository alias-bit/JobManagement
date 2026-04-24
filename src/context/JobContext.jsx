import React, { createContext, useContext, useReducer } from 'react';
import { mockJobs } from '../data/mockJobs';

const JobContext = createContext(null);

function getDefaultStepIndex(job) {
  if (!job || !job.steps || job.steps.length === 0) return null;
  const runningIdx = job.steps.findIndex((s) => s.status === 'Running');
  return runningIdx !== -1 ? runningIdx : 0;
}

const initialState = {
  jobs: mockJobs,
  selectedJob: mockJobs.length > 0 ? mockJobs[0] : null,
  selectedStepIndex: mockJobs.length > 0 ? getDefaultStepIndex(mockJobs[0]) : null,
  filters: {
    startDate: '',
    endDate: '',
    jobType: 'All',
    jobName: 'All',
    jobStatus: 'All',
  },
};

function jobReducer(state, action) {
  switch (action.type) {
    case 'SET_FILTER': {
      const newFilters = { ...state.filters, ...action.payload };
      const filtered = state.jobs.filter((job) => {
        const matchesName =
          newFilters.jobName === 'All' || job.jobName === newFilters.jobName;
        const matchesType =
          newFilters.jobType === 'All' || job.jobType === newFilters.jobType;
        const matchesStatus =
          newFilters.jobStatus === 'All' || job.status === newFilters.jobStatus;
        const jobDate = job.started.split(' ')[0];
        const matchesStart =
          !newFilters.startDate || jobDate >= newFilters.startDate;
        const matchesEnd =
          !newFilters.endDate || jobDate <= newFilters.endDate;
        return matchesName && matchesType && matchesStatus && matchesStart && matchesEnd;
      });
      const stillSelected = state.selectedJob && filtered.some((j) => j.id === state.selectedJob.id);
      const nextJob = stillSelected ? state.selectedJob : (filtered.length > 0 ? filtered[0] : null);
      return {
        ...state,
        filters: newFilters,
        selectedJob: nextJob,
        selectedStepIndex: getDefaultStepIndex(nextJob),
      };
    }
    case 'SELECT_JOB':
      return {
        ...state,
        selectedJob: action.payload,
        selectedStepIndex: getDefaultStepIndex(action.payload),
      };
    case 'SELECT_STEP':
      return {
        ...state,
        selectedStepIndex: action.payload,
      };
    case 'UPLOAD_FILE': {
      const { jobId, fileName } = action.payload;
      const updatedJobs = state.jobs.map((job) => {
        if (job.id === jobId) {
          const updatedSteps = job.steps.map((step, idx) =>
            idx === 0 ? { ...step, fileName, status: 'Completed' } : step
          );
          return { ...job, steps: updatedSteps };
        }
        return job;
      });
      const updatedSelectedJob =
        state.selectedJob && state.selectedJob.id === jobId
          ? updatedJobs.find((j) => j.id === jobId)
          : state.selectedJob;
      return { ...state, jobs: updatedJobs, selectedJob: updatedSelectedJob };
    }
    case 'RENAME_FILE': {
      const { jobId, originalName, renamedName } = action.payload;
      const updatedJobs = state.jobs.map((job) => {
        if (job.id === jobId) {
          const updatedSteps = job.steps.map((step, idx) =>
            idx === 1 ? { ...step, originalName, renamedName, status: 'Completed' } : step
          );
          return { ...job, steps: updatedSteps };
        }
        return job;
      });
      const updatedSelectedJob =
        state.selectedJob && state.selectedJob.id === jobId
          ? updatedJobs.find((j) => j.id === jobId)
          : state.selectedJob;
      return { ...state, jobs: updatedJobs, selectedJob: updatedSelectedJob };
    }
    case 'UPDATE_STEP': {
      const { jobId, stepIndex, newStatus } = action.payload;
      const updatedJobs = state.jobs.map((job) => {
        if (job.id === jobId) {
          const updatedSteps = job.steps.map((step, idx) =>
            idx === stepIndex ? { ...step, status: newStatus } : step
          );
          return { ...job, steps: updatedSteps };
        }
        return job;
      });
      const updatedSelectedJob =
        state.selectedJob && state.selectedJob.id === jobId
          ? updatedJobs.find((j) => j.id === jobId)
          : state.selectedJob;
      return { ...state, jobs: updatedJobs, selectedJob: updatedSelectedJob };
    }
    case 'DELETE_JOB': {
      const { jobId } = action.payload;
      const idx = state.jobs.findIndex((job) => job.id === jobId);
      const updatedJobs = state.jobs.filter((job) => job.id !== jobId);
      let nextJob = state.selectedJob;
      if (state.selectedJob && state.selectedJob.id === jobId) {
        nextJob = updatedJobs.length > 0
          ? updatedJobs[Math.min(idx, updatedJobs.length - 1)]
          : null;
      }
      return { ...state, jobs: updatedJobs, selectedJob: nextJob, selectedStepIndex: getDefaultStepIndex(nextJob) };
    }
    default:
      return state;
  }
}

export function JobProvider({ children }) {
  const [state, dispatch] = useReducer(jobReducer, initialState);

  const filteredJobs = state.jobs.filter((job) => {
    const matchesName =
      state.filters.jobName === 'All' || job.jobName === state.filters.jobName;
    const matchesType =
      state.filters.jobType === 'All' || job.jobType === state.filters.jobType;
    const matchesStatus =
      state.filters.jobStatus === 'All' || job.status === state.filters.jobStatus;

    const jobDate = job.started.split(' ')[0];
    const matchesStart =
      !state.filters.startDate || jobDate >= state.filters.startDate;
    const matchesEnd =
      !state.filters.endDate || jobDate <= state.filters.endDate;

    return matchesName && matchesType && matchesStatus && matchesStart && matchesEnd;
  });

  return (
    <JobContext.Provider value={{ state, dispatch, filteredJobs }}>
      {children}
    </JobContext.Provider>
  );
}

export function useJobContext() {
  const context = useContext(JobContext);
  if (!context) {
    throw new Error('useJobContext must be used within a JobProvider');
  }
  return context;
}

export default JobContext;
