'use client';

import React from 'react';
import { Typography } from './Typography';
import { theme } from '../config/theme';

interface TeamMember {
  id: string;
  name: string;
  color: string;
}

interface Appointment {
  id: string;
  clientName: string;
  startTime: string;
  endTime: string;
  memberId: string;
  startSlot: number; // Starting time slot (0-8 representing 6am-2pm)
  duration: number; // Duration in time slots
}

interface ScheduleGridProps {
  className?: string;
}

const teamMembers: TeamMember[] = [
  { id: '1', name: 'Member 1', color: theme.colors.team.orange },
  { id: '2', name: 'Mem ber 2', color: theme.colors.team.green },
  { id: '3', name: 'Member 3', color: theme.colors.team.cyan },
  { id: '4', name: 'Member 4', color: theme.colors.team.blue },
  { id: '5', name: 'Member 5', color: theme.colors.team.purple },
  { id: '6', name: 'Member 6', color: theme.colors.team.emerald },
  { id: '7', name: 'Member 7', color: theme.colors.team.amber },
  { id: '8', name: 'Member 8', color: theme.colors.team.red },
  { id: '9', name: 'Member 9', color: theme.colors.team.pink },
  { id: '10', name: 'Member 10', color: theme.colors.team.indigo },
  { id: '11', name: 'Member 11', color: theme.colors.team.yellow }
];

const timeSlots = ['6am', '7am', '8am', '9am', '10am', '11am', '12pm', '1pm','2pm'];

const appointments: Appointment[] = [
  { id: '1', clientName: 'Long Meeting', startTime: '7:00 am', endTime: '9:00 am', memberId: '1', startSlot: 1, duration: 2 },
  { id: '2', clientName: 'Workshop', startTime: '8:30 am', endTime: '11:30 am', memberId: '5', startSlot: 2, duration: 3 },
  { id: '3', clientName: 'Consultation', startTime: '11:00 am', endTime: '1:00 pm', memberId: '7', startSlot: 5, duration: 2 }
];

export const ScheduleGrid: React.FC<ScheduleGridProps> = ({
  className = ''
}) => {
  const getAppointmentForMemberAndSlot = (memberId: string, timeSlot: number) => {
    return appointments.find(
      (apt) => apt.memberId === memberId && apt.startSlot === timeSlot
    );
  };

  const isAppointmentContinuation = (memberId: string, timeSlot: number) => {
    return appointments.some(
      (apt) => apt.memberId === memberId &&
               timeSlot > apt.startSlot &&
               timeSlot < apt.startSlot + apt.duration
    );
  };

  return (
    <div className={`${theme.colors.background.white} overflow-auto ${className}`}>
      <div className="min-w-[800px] lg:min-w-max">
        {/* Header row with time slots */}
        <div className={`flex border-b ${theme.colors.border.gray200}`}>
          {/* Team column header */}
          <div className={`w-[120px] lg:w-[185px] h-[28px] pt-1.5 pr-1.5 pl-3 lg:pl-6 ${theme.colors.background.header} border-r ${theme.colors.border.gray200} flex items-center`}>
            <Typography variant="semibold" className={`${theme.colors.text.secondary} ${theme.typography.fontSize.xs} lg:${theme.typography.fontSize.sm}`}>
              Team
            </Typography>
          </div>

          {/* Time slot headers */}
          {timeSlots.map((time) => (
            <div
              key={time}
              className={`w-[60px] lg:w-[71px] h-[28px] flex items-center justify-center ${theme.colors.background.header} border-r ${theme.colors.border.gray200}`}
            >
              <Typography variant="caption" className={`${theme.colors.text.secondary} ${theme.typography.fontSize.xs}`}>
                {time}
              </Typography>
            </div>
          ))}
        </div>

        {/* Team member rows */}
        {teamMembers.map((member) => (
          <div key={member.id} className={`flex border-b ${theme.colors.border.gray200} hover:${theme.colors.background.gray50}`}>
            {/* Team member name column */}
            <div className={`w-[120px] lg:w-[185px] h-[28px] pt-1.5 pr-1.5 pl-3 lg:pl-6 flex items-center border-r ${theme.colors.border.gray200}`}>
              <div className="flex items-center gap-1 lg:gap-2">
                <div
                  className="w-2 h-2 rounded-full flex-shrink-0"
                  style={{ backgroundColor: member.color }}
                />
                <Typography variant="caption" className={`${theme.colors.text.secondary} ${theme.typography.fontSize.xs} truncate`}>
                  {member.name}
                </Typography>
              </div>
            </div>

            {/* Time slot columns */}
            {timeSlots.map((_, slotIndex) => {
              const appointment = getAppointmentForMemberAndSlot(member.id, slotIndex);
              const isContinuation = isAppointmentContinuation(member.id, slotIndex);

              return (
                <div
                  key={slotIndex}
                  className={`w-[60px] lg:w-[71px] h-[28px] border-r ${theme.colors.border.gray200} relative`}
                >
                  {/* Vertical center line */}
                  <div className="absolute top-0 bottom-0 left-1/2 w-px bg-gray-200 transform -translate-x-1/2"></div>

                  {appointment && (
                    <div
                      className="absolute top-0.5 left-0.5 rounded-[4px] px-1 lg:px-2 py-1 z-10 overflow-hidden"
                      style={{
                        width: `${(60 * appointment.duration - 4)}px`,
                        height: '26px',
                        background: theme.colors.background.appointment
                      }}
                    >
                      <div className="flex flex-col justify-center h-full">
                        <Typography variant="tiny" className={`${theme.colors.text.primary} ${theme.typography.fontWeight.medium} leading-tight truncate ${theme.typography.fontSize.xs}`}>
                          {appointment.clientName}
                        </Typography>
                        <Typography variant="tiny" className={`${theme.colors.text.secondary} leading-tight truncate ${theme.typography.fontSize.xs}`}>
                          {appointment.startTime} - {appointment.endTime}
                        </Typography>
                      </div>
                    </div>
                  )}
                  {isContinuation && (
                    <div className="absolute top-0.5 w-[1px] left-0 right-0 bottom-0.5 bg-white border-t border-b border-blue-400"></div>
                  )}
                </div>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
};
