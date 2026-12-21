export const mockCompetitions = [
  {
    id: 1, name: 'Collegiate Hackathon Clash', category: 'Technology',
    date: '2027-03-14', startTime: '09:00', endTime: '18:00',
    venue: 'Innovation Hub, Bengaluru', mode: 'Offline',
    feePerParticipant: 250, capacity: 100, confirmedParticipants: 72,
    registrationType: 'both', teamMode: 'exact', teamSize: 4, minTeamSize: 4, maxTeamSize: 4,
    registrationDeadline: '2027-03-10', registrationOpen: '2027-01-10',
    status: 'OPEN', waitlistEnabled: true,
    banner: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1200&q=85',
    description: 'A high-energy 8-hour build sprint for student teams solving real-world campus challenges.',
    rules: 'Teams must bring their own laptops. Original work only. A mentor and judging round are included.',
    eligibility: 'College students aged 18–28 with a valid institution ID.',
    prizes: '₹50,000 prize pool, certificates and incubation mentorship.',
  },
  {
    id: 2, name: 'Battle of Bands', category: 'Music',
    date: '2027-04-02', startTime: '17:00', endTime: '22:00',
    venue: 'Open Air Theatre, Pune', mode: 'Offline',
    feePerParticipant: 150, capacity: 60, confirmedParticipants: 60,
    registrationType: 'team', teamMode: 'range', teamSize: 4, minTeamSize: 3, maxTeamSize: 5,
    registrationDeadline: '2027-03-28', registrationOpen: '2027-01-15',
    status: 'CLOSED', waitlistEnabled: true,
    banner: 'https://images.unsplash.com/photo-1524368535928-5b5e00ddc76b?auto=format&fit=crop&w=1200&q=85',
    description: 'A live-stage showdown for emerging student bands across the region.',
    rules: 'A 20-minute set is allowed. Backtracks are limited and original music is preferred.',
    eligibility: 'Student bands of 3–5 members.',
    prizes: '₹30,000 prize pool and recording studio session.',
  },
];

export const mockRegistrations = [
  { id:'VP-COMP-1001', type:'team', teamName:'Null Pointers', leader:'Aarav Patel', competitionId:1, members:['Aarav Patel','Isha Shah','Kabir Rao','Mira Das'], status:'Confirmed', amount:1000, attendance:['Present','Present','Absent','Present'], date:'2027-01-18' },
  { id:'VP-COMP-1002', type:'individual', participant:'Dev Nair', competitionId:1, members:['Dev Nair'], status:'Pending Payment', amount:250, attendance:['Absent'], date:'2027-01-20' },
];
