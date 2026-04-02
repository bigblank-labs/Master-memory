import { ClientRow, ActionItem } from '@/types'

export const SAMPLE_DATA: ClientRow[] = [
  // April 2026
  { client: 'Andy', slug: 'andy', month: '2026-04', revenue: 87000, expenses: 41000, units: 3, occupancy: 82, rating: 4.8, goal: '90K/mo', status: 'Scaling', notes: 'Expanding to 2 new units in Chiang Mai.', actions: 'Onboard new units by Apr 30' },
  { client: 'Joe', slug: 'joe', month: '2026-04', revenue: 54000, expenses: 28000, units: 2, occupancy: 74, rating: 4.6, goal: '60K/mo', status: 'Monitor', notes: 'Occupancy dipped in Feb. Pricing review needed.', actions: 'Review dynamic pricing strategy' },
  { client: 'Zareen', slug: 'zareen', month: '2026-04', revenue: 28000, expenses: 15000, units: 1, occupancy: 68, rating: 4.7, goal: '35K/mo', status: 'Pending', notes: 'Rayong unit launching soon. Cleaner needed.', actions: 'Find cleaner before launch' },
  { client: 'Ella', slug: 'ella', month: '2026-04', revenue: 112000, expenses: 58000, units: 4, occupancy: 71, rating: 4.5, goal: '120K/mo', status: 'On Track', notes: 'Consistent performer. Focus on review push.', actions: 'Send guest review reminders' },
  { client: 'Pati', slug: 'pati', month: '2026-04', revenue: 61000, expenses: 29000, units: 2, occupancy: 79, rating: 4.9, goal: '65K/mo', status: 'On Track', notes: 'Top rated client. Potential for 3rd unit.', actions: 'Discuss 3rd unit expansion' },
  { client: 'Bebie', slug: 'bebie', month: '2026-04', revenue: 22000, expenses: 12000, units: 1, occupancy: 61, rating: 4.4, goal: '30K/mo', status: 'New', notes: 'Just onboarded. Photos and listing live.', actions: 'Optimize listing title and pricing' },
  { client: 'Mohan', slug: 'mohan', month: '2026-04', revenue: 45000, expenses: 22000, units: 2, occupancy: 76, rating: 4.6, goal: '50K/mo', status: 'On Track', notes: 'Solid occupancy. Revenue trending up.', actions: 'Review Q2 pricing calendar' },
  { client: 'Danny', slug: 'danny', month: '2026-04', revenue: 38000, expenses: 20000, units: 1, occupancy: 69, rating: 4.5, goal: '45K/mo', status: 'Monitor', notes: 'Slow bookings in low season.', actions: 'Launch last-minute discount campaign' },
  { client: 'CAD', slug: 'cad', month: '2026-04', revenue: 72000, expenses: 35000, units: 3, occupancy: 83, rating: 4.8, goal: '75K/mo', status: 'On Track', notes: 'High occupancy, strong reviews.', actions: 'Prepare Q2 summary report' },
  { client: 'Yumi', slug: 'yumi', month: '2026-04', revenue: 31000, expenses: 16000, units: 1, occupancy: 72, rating: 4.7, goal: '35K/mo', status: 'On Track', notes: 'Steady growth since onboarding in Jan.', actions: 'Explore second unit option' },
  { client: 'Meeth', slug: 'meeth', month: '2026-04', revenue: 19000, expenses: 11000, units: 1, occupancy: 58, rating: 4.3, goal: '25K/mo', status: 'At Risk', notes: 'Below goal 3 months in a row.', actions: 'Urgent: pricing and listing audit' },
  // March 2026
  { client: 'Andy', slug: 'andy', month: '2026-03', revenue: 79000, expenses: 38000, units: 3, occupancy: 78, rating: 4.8, goal: '90K/mo', status: 'Scaling', notes: '', actions: '' },
  { client: 'Joe', slug: 'joe', month: '2026-03', revenue: 49000, expenses: 25000, units: 2, occupancy: 71, rating: 4.6, goal: '60K/mo', status: 'Monitor', notes: '', actions: '' },
  { client: 'Zareen', slug: 'zareen', month: '2026-03', revenue: 25000, expenses: 13000, units: 1, occupancy: 64, rating: 4.6, goal: '35K/mo', status: 'Pending', notes: '', actions: '' },
  { client: 'Ella', slug: 'ella', month: '2026-03', revenue: 105000, expenses: 54000, units: 4, occupancy: 68, rating: 4.5, goal: '120K/mo', status: 'On Track', notes: '', actions: '' },
  { client: 'Pati', slug: 'pati', month: '2026-03', revenue: 57000, expenses: 27000, units: 2, occupancy: 76, rating: 4.9, goal: '65K/mo', status: 'On Track', notes: '', actions: '' },
  { client: 'Bebie', slug: 'bebie', month: '2026-03', revenue: 18000, expenses: 10000, units: 1, occupancy: 55, rating: 4.3, goal: '30K/mo', status: 'New', notes: '', actions: '' },
  { client: 'Mohan', slug: 'mohan', month: '2026-03', revenue: 41000, expenses: 21000, units: 2, occupancy: 73, rating: 4.6, goal: '50K/mo', status: 'On Track', notes: '', actions: '' },
  { client: 'Danny', slug: 'danny', month: '2026-03', revenue: 35000, expenses: 19000, units: 1, occupancy: 66, rating: 4.4, goal: '45K/mo', status: 'Monitor', notes: '', actions: '' },
  { client: 'CAD', slug: 'cad', month: '2026-03', revenue: 68000, expenses: 33000, units: 3, occupancy: 80, rating: 4.8, goal: '75K/mo', status: 'On Track', notes: '', actions: '' },
  { client: 'Yumi', slug: 'yumi', month: '2026-03', revenue: 28000, expenses: 14000, units: 1, occupancy: 68, rating: 4.7, goal: '35K/mo', status: 'On Track', notes: '', actions: '' },
  { client: 'Meeth', slug: 'meeth', month: '2026-03', revenue: 17000, expenses: 10000, units: 1, occupancy: 54, rating: 4.3, goal: '25K/mo', status: 'At Risk', notes: '', actions: '' },
  // February 2026
  { client: 'Andy', slug: 'andy', month: '2026-02', revenue: 71000, expenses: 35000, units: 3, occupancy: 74, rating: 4.7, goal: '90K/mo', status: 'Scaling', notes: '', actions: '' },
  { client: 'Joe', slug: 'joe', month: '2026-02', revenue: 44000, expenses: 23000, units: 2, occupancy: 68, rating: 4.5, goal: '60K/mo', status: 'Monitor', notes: '', actions: '' },
  { client: 'Zareen', slug: 'zareen', month: '2026-02', revenue: 22000, expenses: 12000, units: 1, occupancy: 60, rating: 4.5, goal: '35K/mo', status: 'Monitor', notes: '', actions: '' },
  { client: 'Ella', slug: 'ella', month: '2026-02', revenue: 98000, expenses: 51000, units: 4, occupancy: 65, rating: 4.4, goal: '120K/mo', status: 'On Track', notes: '', actions: '' },
  { client: 'Pati', slug: 'pati', month: '2026-02', revenue: 53000, expenses: 26000, units: 2, occupancy: 73, rating: 4.9, goal: '65K/mo', status: 'On Track', notes: '', actions: '' },
  { client: 'Mohan', slug: 'mohan', month: '2026-02', revenue: 37000, expenses: 19000, units: 2, occupancy: 70, rating: 4.5, goal: '50K/mo', status: 'On Track', notes: '', actions: '' },
  { client: 'Danny', slug: 'danny', month: '2026-02', revenue: 32000, expenses: 18000, units: 1, occupancy: 63, rating: 4.4, goal: '45K/mo', status: 'Monitor', notes: '', actions: '' },
  { client: 'CAD', slug: 'cad', month: '2026-02', revenue: 62000, expenses: 31000, units: 3, occupancy: 77, rating: 4.7, goal: '75K/mo', status: 'On Track', notes: '', actions: '' },
  { client: 'Yumi', slug: 'yumi', month: '2026-02', revenue: 24000, expenses: 13000, units: 1, occupancy: 64, rating: 4.6, goal: '35K/mo', status: 'On Track', notes: '', actions: '' },
  { client: 'Meeth', slug: 'meeth', month: '2026-02', revenue: 15000, expenses: 9000, units: 1, occupancy: 51, rating: 4.2, goal: '25K/mo', status: 'At Risk', notes: '', actions: '' },
]

export const ACTION_ITEMS: ActionItem[] = [
  { id: '1', priority: 'red', text: 'Listing permissions — random edits detected, lock down now', meta: 'Immediate · Ops', client: 'All' },
  { id: '2', priority: 'amber', text: 'Andy + Joe new units to onboard by Apr 30', meta: 'Due Apr 30 · Josh', client: 'Andy, Joe' },
  { id: '3', priority: 'amber', text: 'Zareen Rayong — find cleaner before launch', meta: 'This week · Ops', client: 'Zareen' },
  { id: '4', priority: 'green', text: 'Masterclass QC complete — Apr 7 deadline', meta: 'Due Apr 7 · Josh', client: 'Internal' },
  { id: '5', priority: 'amber', text: 'Meeth listing audit — below goal 3 months running', meta: 'This week · Josh', client: 'Meeth' },
  { id: '6', priority: 'green', text: 'Pati 3rd unit expansion discussion', meta: 'Due Apr 15 · Josh', client: 'Pati' },
  { id: '7', priority: 'red', text: 'Meeth urgent: pricing and listing overhaul', meta: 'Immediate · Ops', client: 'Meeth' },
  { id: '8', priority: 'amber', text: 'Danny last-minute discount campaign to fill gaps', meta: 'This week · Ops', client: 'Danny' },
]

export const DIGITAL_PIPELINE: ActionItem[] = [
  { id: 'd1', priority: 'green', text: 'Landing page + SOP pack live', meta: 'Completed' },
  { id: 'd2', priority: 'amber', text: 'Masterclass build in progress', meta: 'Due Apr 7' },
  { id: 'd3', priority: 'amber', text: 'Facebook Group launch', meta: 'This week' },
  { id: 'd4', priority: 'grey', text: 'Meta ads go live', meta: 'Due Apr 11' },
  { id: 'd5', priority: 'grey', text: 'Community onboarding flow', meta: 'Due Apr 20' },
]
