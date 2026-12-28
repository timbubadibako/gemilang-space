import { Ticket, DeveloperRateConfig } from '@/types/admin';

export const initialDevelopers: DeveloperRateConfig[] = [
  { devName: 'Seeva (Lead / Fullstack)', role: 'Tech Lead / Architect', hourlyRate: 150000, pointRate: 600000 },
  { devName: 'Rian (Frontend / UI)', role: 'Frontend Engineer', hourlyRate: 100000, pointRate: 400000 },
  { devName: 'Fajar (Backend / DB)', role: 'Backend / DB Specialist', hourlyRate: 120000, pointRate: 500000 },
  { devName: 'Dimas (Hardware / IoT)', role: 'RS232 / POS Hardware Dev', hourlyRate: 125000, pointRate: 550000 },
];

export const initialTickets: Ticket[] = [];
