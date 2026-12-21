import { useMemo, useState } from 'react';
import { ChevronDown, Search, Users } from 'lucide-react';
import AdminLayout from '../../components/AdminLayout';
import Modal from '../../components/Modal';
import { mockAdminCompetitions } from '../../data/mockAdminCompetitions';
import { mockAdminWorkshops } from '../../data/mockAdminWorkshops';
import { mockAdminRegistrations } from '../../data/mockAdminRegistrations';

const statusStyles = {
  Confirmed: 'bg-emerald-400/10 text-emerald-300',
  Pending: 'bg-amber-400/10 text-amber-300',
  Cancelled: 'bg-rose-400/10 text-rose-300',
};

function formatDate(value) {
  return new Date(`${value}T00:00:00`).toLocaleDateString([], { day: '2-digit', month: 'short', year: 'numeric' });
}

export default function RegistrationsAdmin() {
  const [search, setSearch] = useState('');
  const [competition, setCompetition] = useState('All');
  const [workshop, setWorkshop] = useState('All');
  const [registrationType, setRegistrationType] = useState('All');
  const [date, setDate] = useState('');
  const [openMenuId, setOpenMenuId] = useState(null);
  const [viewing, setViewing] = useState(null);

  const counts = useMemo(() => ({
    total: mockAdminRegistrations.length,
    competitions: mockAdminRegistrations.filter((item) => item.eventType === 'Competition').length,
    workshops: mockAdminRegistrations.filter((item) => item.eventType === 'Workshop').length,
  }), []);

  const filtered = useMemo(() => mockAdminRegistrations.filter((item) => {
    const term = search.trim().toLowerCase();
    const matchesSearch = !term || [item.participant.name, item.participant.email, item.id].some((value) => value.toLowerCase().includes(term));
    const matchesCompetition = competition === 'All' || (item.eventType === 'Competition' && item.eventId === competition);
    const matchesWorkshop = workshop === 'All' || (item.eventType === 'Workshop' && item.eventId === workshop);
    const matchesType = registrationType === 'All' || item.registrationType === registrationType;
    const matchesDate = !date || item.registrationDate === date;
    return matchesSearch && matchesCompetition && matchesWorkshop && matchesType && matchesDate;
  }), [search, competition, workshop, registrationType, date]);

  return (
    <AdminLayout title="Registrations & Participants">
      <div>
        <p className="text-sm text-violet-300">Registration administration</p>
        <h2 className="heading mt-1 text-2xl font-bold sm:text-3xl">Registrations & Participants</h2>
      </div>

      <div className="mt-7 grid gap-4 sm:grid-cols-3">
        <StatCard label="Total registrations" value={counts.total} />
        <StatCard label="Competition registrations" value={counts.competitions} accent="violet" />
        <StatCard label="Workshop registrations" value={counts.workshops} accent="cyan" />
      </div>

      <div className="mt-5 grid gap-3 rounded-2xl border border-white/8 bg-white/[.035] p-4 md:grid-cols-2 xl:grid-cols-5">
        <label className="relative flex items-center gap-2 rounded-xl border border-white/10 bg-[#080d20] px-3 md:col-span-2 xl:col-span-1">
          <Search size={17} className="shrink-0 text-slate-500" />
          <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Name, email or ID" className="min-w-0 flex-1 bg-transparent py-3 text-sm outline-none" />
        </label>
        <select aria-label="Competition" value={competition} onChange={(event) => setCompetition(event.target.value)} className="rounded-xl border border-white/10 bg-[#080d20] px-3 py-3 text-sm outline-none">
          <option value="All">All competitions</option>
          {mockAdminCompetitions.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}
        </select>
        <select aria-label="Workshop" value={workshop} onChange={(event) => setWorkshop(event.target.value)} className="rounded-xl border border-white/10 bg-[#080d20] px-3 py-3 text-sm outline-none">
          <option value="All">All workshops</option>
          {mockAdminWorkshops.map((item) => <option key={item.id} value={item.id}>{item.title}</option>)}
        </select>
        <select aria-label="Registration type" value={registrationType} onChange={(event) => setRegistrationType(event.target.value)} className="rounded-xl border border-white/10 bg-[#080d20] px-3 py-3 text-sm outline-none">
          <option>All</option>
          <option>Individual</option>
          <option>Team</option>
        </select>
        <input aria-label="Registration date" type="date" value={date} onChange={(event) => setDate(event.target.value)} className="rounded-xl border border-white/10 bg-[#080d20] px-3 py-3 text-sm outline-none" />
      </div>

      <div className="mt-5 overflow-hidden rounded-2xl border border-white/8 bg-white/[.035]">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[980px] text-left text-sm">
            <thead className="bg-white/[.025] text-xs text-slate-500">
              <tr><th className="px-5 py-3 font-medium">Registration ID</th><th className="px-5 py-3 font-medium">Participant</th><th className="px-5 py-3 font-medium">Event</th><th className="px-5 py-3 font-medium">Type</th><th className="px-5 py-3 font-medium">Registered</th><th className="px-5 py-3 font-medium">Status</th><th className="px-5 py-3 font-medium">Manage</th></tr>
            </thead>
            <tbody>
              {filtered.map((item) => (
                <tr key={item.id} className="border-t border-white/[.06]">
                  <td className="px-5 py-4 font-mono text-xs text-cyan-300">{item.id}</td>
                  <td className="px-5 py-4"><p className="font-medium">{item.participant.name}</p><p className="mt-1 text-xs text-slate-500">{item.participant.email}</p></td>
                  <td className="px-5 py-4"><p>{item.eventName}</p><p className="mt-1 text-xs text-slate-500">{item.eventType}</p></td>
                  <td className="px-5 py-4">{item.registrationType}</td>
                  <td className="px-5 py-4 text-slate-400">{formatDate(item.registrationDate)}</td>
                  <td className="px-5 py-4"><span className={`rounded-full px-2 py-1 text-xs ${statusStyles[item.status]}`}>{item.status}</span></td>
                  <td className="relative px-5 py-4" data-registration-menu>
                    <button onClick={() => setOpenMenuId(openMenuId === item.id ? null : item.id)} className="flex items-center gap-2 rounded-lg border border-violet-400/25 bg-violet-500/10 px-3 py-2 text-xs font-semibold text-violet-300">Manage <ChevronDown size={14} /></button>
                    {openMenuId === item.id && (
                      <div className="absolute right-5 top-12 z-20 w-36 overflow-hidden rounded-xl border border-white/10 bg-[#151b34] p-1 shadow-2xl">
                        <button onClick={() => { setViewing(item); setOpenMenuId(null); }} className="w-full rounded-lg px-3 py-2 text-left text-sm text-cyan-300 hover:bg-white/5">View Details</button>
                      </div>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {filtered.length === 0 && <p className="p-8 text-center text-sm text-slate-500">No registrations match your filters.</p>}
      </div>

      <Modal open={Boolean(viewing)} onClose={() => setViewing(null)} title="Registration Details" className="max-w-3xl">
        {viewing && <RegistrationDetails item={viewing} onClose={() => setViewing(null)} />}
      </Modal>
    </AdminLayout>
  );
}

function StatCard({ label, value, accent }) {
  const accentClass = accent === 'cyan' ? 'bg-cyan-400/10 text-cyan-300' : accent === 'violet' ? 'bg-violet-500/10 text-violet-300' : 'bg-white/5 text-slate-300';
  return (
    <article className="rounded-2xl border border-white/8 bg-white/[.035] p-5">
      <div className={`grid size-10 place-items-center rounded-xl ${accentClass}`}><Users size={20} /></div>
      <p className="mt-4 text-sm text-slate-400">{label}</p>
      <p className="heading mt-1 text-3xl font-bold">{value}</p>
    </article>
  );
}

function RegistrationDetails({ item, onClose }) {
  const people = item.eventType === 'Competition' && item.registrationType === 'Team' ? item.teamMembers : [item.participant];
  return (
    <div className="max-h-[72vh] overflow-y-auto pr-1">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div><p className="font-mono text-xs text-cyan-300">{item.id}</p><h3 className="heading mt-2 text-xl font-bold">{item.eventName}</h3><p className="mt-1 text-sm text-slate-400">{item.eventType} • {item.registrationType}</p></div>
        <span className={`rounded-full px-2 py-1 text-xs ${statusStyles[item.status]}`}>{item.status}</span>
      </div>
      <dl className="mt-5 grid grid-cols-2 gap-4 rounded-xl border border-white/8 bg-white/[.025] p-4 text-sm">
        <Detail label="Registration date" value={formatDate(item.registrationDate)} />
        {item.eventType === 'Competition' && item.registrationType === 'Team' && <Detail label="Team name" value={item.teamName} />}
        {item.eventType === 'Competition' && item.registrationType === 'Team' && <Detail label="Team leader" value={item.teamLeader} />}
      </dl>
      <h4 className="heading mt-6 font-bold">{item.eventType === 'Competition' && item.registrationType === 'Team' ? 'Team members' : 'Participant details'}</h4>
      <div className="mt-3 space-y-3">
        {people.map((person) => (
          <article key={person.email} className="rounded-xl border border-white/8 bg-white/[.025] p-4">
            <p className="font-semibold text-violet-300">{person.name}</p>
            <dl className="mt-3 grid gap-3 text-sm sm:grid-cols-2">
              <Detail label="Email" value={person.email} />
              <Detail label="Phone" value={person.phone} />
              <Detail label="College" value={person.college} />
              <Detail label="Department" value={person.department} />
              <Detail label="Year" value={person.year} />
            </dl>
          </article>
        ))}
      </div>
      <div className="mt-5 flex justify-end"><button onClick={onClose} className="rounded-xl border border-white/10 px-4 py-2.5 text-sm">Close</button></div>
    </div>
  );
}

function Detail({ label, value }) {
  return <div><dt className="text-xs text-slate-500">{label}</dt><dd className="mt-1 break-words text-slate-300">{value}</dd></div>;
}
