'use client';

import React from 'react';
import { JobCard } from './JobCard';

interface Job {
  id: string;
  name: string;
  address: string;
  city: string;
  state: string;
  zipCode: string;
  jobNumber: string;
}

interface JobListProps {
  className?: string;
}

const jobs: Job[] = [
  {
    id: '1',
    name: 'Cameron Williamson',
    address: '4140 Parker Rd.',
    city: 'Allentown',
    state: 'New Mexico',
    zipCode: '31134',
    jobNumber: 'JOB106731'
  },
  {
    id: '2',
    name: 'Cameron Williamson',
    address: '4140 Parker Rd.',
    city: 'Allentown',
    state: 'New Mexico',
    zipCode: '31134',
    jobNumber: 'JOB106731'
  },
  {
    id: '3',
    name: 'Cameron Williamson',
    address: '4140 Parker Rd.',
    city: 'Allentown',
    state: 'New Mexico',
    zipCode: '31134',
    jobNumber: 'JOB106731'
  },
  {
    id: '4',
    name: 'Cameron Williamson',
    address: '',
    city: 'Allentown',
    state: 'New Mexico',
    zipCode: '31134',
    jobNumber: 'JOB106731'
  }
];

export const JobList: React.FC<JobListProps> = ({
  className = ''
}) => {
  const handleAssign = (jobId: string) => {
    console.log('Assign job:', jobId);
  };

  return (
    <div className={`bg-gray-50 ${className}`}>
      {jobs.map((job) => (
        <JobCard
          key={job.id}
          name={job.name}
          address={job.address}
          city={job.city}
          state={job.state}
          zipCode={job.zipCode}
          jobNumber={job.jobNumber}
          onAssign={() => handleAssign(job.id)}
        />
      ))}
    </div>
  );
};
