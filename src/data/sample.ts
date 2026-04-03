import { ClientRow, ActionItem, Task, LeadEntry, Listing } from '@/types'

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

export const DEFAULT_TASKS: Task[] = [
  { id: 't1', title: 'Lock down listing permissions', description: 'Random edits detected across multiple listings — audit and restrict access immediately.', priority: 'urgent', status: 'todo', deadline: '2026-04-04T09:00:00', assignee: 'Josh', client: 'All', createdAt: '2026-04-02T10:00:00', updatedAt: '2026-04-02T10:00:00' },
  { id: 't2', title: 'Onboard Andy + Joe new units', description: 'Two new units in Chiang Mai. Complete listing setup, photography, and pricing.', priority: 'high', status: 'in-progress', deadline: '2026-04-30T18:00:00', assignee: 'Josh', client: 'Andy, Joe', createdAt: '2026-04-01T09:00:00', updatedAt: '2026-04-02T14:00:00' },
  { id: 't3', title: 'Find cleaner for Zareen Rayong', description: 'New unit launching — need to source and vet a reliable cleaning provider in Rayong.', priority: 'high', status: 'in-progress', deadline: '2026-04-07T18:00:00', assignee: 'Ops', client: 'Zareen', createdAt: '2026-03-29T10:00:00', updatedAt: '2026-04-01T12:00:00' },
  { id: 't4', title: 'Meeth listing and pricing audit', description: 'Below goal 3 months running. Full audit of listing copy, photos, and pricing strategy.', priority: 'urgent', status: 'todo', deadline: '2026-04-05T18:00:00', assignee: 'Josh', client: 'Meeth', createdAt: '2026-04-02T08:00:00', updatedAt: '2026-04-02T08:00:00' },
  { id: 't5', title: 'Pati 3rd unit expansion discussion', description: 'Top-rated client interested in adding a third unit. Schedule call to discuss terms.', priority: 'medium', status: 'todo', deadline: '2026-04-15T12:00:00', assignee: 'Josh', client: 'Pati', createdAt: '2026-04-01T10:00:00', updatedAt: '2026-04-01T10:00:00' },
  { id: 't6', title: 'Danny discount campaign', description: 'Create and launch last-minute discount campaign to fill low-season gaps.', priority: 'medium', status: 'todo', deadline: '2026-04-08T18:00:00', assignee: 'Ops', client: 'Danny', createdAt: '2026-04-01T11:00:00', updatedAt: '2026-04-01T11:00:00' },
  { id: 't7', title: 'Ella review push campaign', description: 'Send automated guest review reminders for all recent stays.', priority: 'low', status: 'todo', deadline: '2026-04-10T18:00:00', assignee: 'Ops', client: 'Ella', createdAt: '2026-03-28T10:00:00', updatedAt: '2026-03-28T10:00:00' },
  { id: 't8', title: 'CAD Q2 summary report', description: 'Prepare quarterly performance summary for CAD portfolio.', priority: 'low', status: 'todo', deadline: '2026-04-20T18:00:00', assignee: 'Josh', client: 'CAD', createdAt: '2026-03-27T10:00:00', updatedAt: '2026-03-27T10:00:00' },
  { id: 't9', title: 'Bebie listing optimisation', description: 'Optimise listing title, description, and pricing for newly onboarded unit.', priority: 'medium', status: 'in-progress', deadline: '2026-04-06T18:00:00', assignee: 'Ops', client: 'Bebie', createdAt: '2026-04-01T09:00:00', updatedAt: '2026-04-02T15:00:00' },
  { id: 't10', title: 'Review Q2 pricing calendar', description: 'Audit and adjust seasonal pricing across all Mohan units for Q2.', priority: 'medium', status: 'todo', deadline: '2026-04-12T18:00:00', assignee: 'Josh', client: 'Mohan', createdAt: '2026-04-01T10:00:00', updatedAt: '2026-04-01T10:00:00' },
]

export const DEFAULT_LISTINGS: Listing[] = [
  { id: 'l1', name: 'Andy — Chiang Mai Villa 1', client: 'Andy', platform: 'airbnb', icalUrl: '', location: 'Chiang Mai', units: 1, status: 'active' },
  { id: 'l2', name: 'Andy — Chiang Mai Villa 2', client: 'Andy', platform: 'airbnb', icalUrl: '', location: 'Chiang Mai', units: 1, status: 'active' },
  { id: 'l3', name: 'Andy — Chiang Mai Condo', client: 'Andy', platform: 'airbnb', icalUrl: '', location: 'Chiang Mai', units: 1, status: 'active' },
  { id: 'l4', name: 'Ella — Bangkok Suite 1', client: 'Ella', platform: 'airbnb', icalUrl: '', location: 'Bangkok', units: 1, status: 'active' },
  { id: 'l5', name: 'Ella — Bangkok Suite 2', client: 'Ella', platform: 'airbnb', icalUrl: '', location: 'Bangkok', units: 1, status: 'active' },
  { id: 'l6', name: 'Ella — Bangkok Loft', client: 'Ella', platform: 'booking', icalUrl: '', location: 'Bangkok', units: 1, status: 'active' },
  { id: 'l7', name: 'Ella — Pattaya Studio', client: 'Ella', platform: 'airbnb', icalUrl: '', location: 'Pattaya', units: 1, status: 'active' },
  { id: 'l8', name: 'Pati — Phuket Pool Villa', client: 'Pati', platform: 'airbnb', icalUrl: '', location: 'Phuket', units: 1, status: 'active' },
  { id: 'l9', name: 'Pati — Phuket Beach Condo', client: 'Pati', platform: 'airbnb', icalUrl: '', location: 'Phuket', units: 1, status: 'active' },
  { id: 'l10', name: 'Joe — Hua Hin Apt 1', client: 'Joe', platform: 'airbnb', icalUrl: '', location: 'Hua Hin', units: 1, status: 'active' },
  { id: 'l11', name: 'Joe — Hua Hin Apt 2', client: 'Joe', platform: 'booking', icalUrl: '', location: 'Hua Hin', units: 1, status: 'active' },
  { id: 'l12', name: 'Zareen — Rayong Unit', client: 'Zareen', platform: 'airbnb', icalUrl: '', location: 'Rayong', units: 1, status: 'pending' },
  { id: 'l13', name: 'Bebie — Krabi Studio', client: 'Bebie', platform: 'airbnb', icalUrl: '', location: 'Krabi', units: 1, status: 'active' },
  { id: 'l14', name: 'Mohan — Samui Villa 1', client: 'Mohan', platform: 'airbnb', icalUrl: '', location: 'Koh Samui', units: 1, status: 'active' },
  { id: 'l15', name: 'Mohan — Samui Villa 2', client: 'Mohan', platform: 'airbnb', icalUrl: '', location: 'Koh Samui', units: 1, status: 'active' },
  { id: 'l16', name: 'Danny — Pattaya Condo', client: 'Danny', platform: 'airbnb', icalUrl: '', location: 'Pattaya', units: 1, status: 'active' },
  { id: 'l17', name: 'CAD — Bangkok Apt 1', client: 'CAD', platform: 'airbnb', icalUrl: '', location: 'Bangkok', units: 1, status: 'active' },
  { id: 'l18', name: 'CAD — Bangkok Apt 2', client: 'CAD', platform: 'airbnb', icalUrl: '', location: 'Bangkok', units: 1, status: 'active' },
  { id: 'l19', name: 'CAD — Bangkok Apt 3', client: 'CAD', platform: 'booking', icalUrl: '', location: 'Bangkok', units: 1, status: 'active' },
  { id: 'l20', name: 'Yumi — Chiang Rai Cottage', client: 'Yumi', platform: 'airbnb', icalUrl: '', location: 'Chiang Rai', units: 1, status: 'active' },
  { id: 'l21', name: 'Meeth — Pattaya Studio', client: 'Meeth', platform: 'airbnb', icalUrl: '', location: 'Pattaya', units: 1, status: 'active' },
]

export const DEFAULT_LEADS: LeadEntry[] = [
  { id: 'ld1', name: 'Sarah T.', source: 'Instagram DM', status: 'new', value: 45000, notes: 'Has 2 units in Chiang Mai, interested in management.', createdAt: '2026-04-02T10:00:00', updatedAt: '2026-04-02T10:00:00' },
  { id: 'ld2', name: 'Mark R.', source: 'Referral (Andy)', status: 'contacted', value: 80000, notes: '3 villas in Phuket. Wants full management. Call scheduled Apr 5.', createdAt: '2026-04-01T14:00:00', updatedAt: '2026-04-02T09:00:00' },
  { id: 'ld3', name: 'Lisa K.', source: 'Facebook Group', status: 'qualified', value: 35000, notes: '1 condo in Bangkok. Ready to onboard.', createdAt: '2026-03-30T11:00:00', updatedAt: '2026-04-01T16:00:00' },
  { id: 'ld4', name: 'Tom W.', source: 'Website', status: 'proposal', value: 120000, notes: '5-unit portfolio in Samui. Sent pricing proposal.', createdAt: '2026-03-28T09:00:00', updatedAt: '2026-04-02T11:00:00' },
  { id: 'ld5', name: 'Nina P.', source: 'Referral (Ella)', status: 'new', value: 25000, notes: 'Studio in Hua Hin. First-time host.', createdAt: '2026-04-03T08:00:00', updatedAt: '2026-04-03T08:00:00' },
  { id: 'ld6', name: 'James L.', source: 'LinkedIn', status: 'lost', value: 60000, notes: 'Went with competitor. Follow up in 3 months.', createdAt: '2026-03-15T10:00:00', updatedAt: '2026-03-29T14:00:00' },
  { id: 'ld7', name: 'Kai M.', source: 'Instagram DM', status: 'won', value: 55000, notes: 'Signed. 2 units in Pattaya. Onboarding started.', createdAt: '2026-03-20T10:00:00', updatedAt: '2026-04-01T10:00:00' },
]
