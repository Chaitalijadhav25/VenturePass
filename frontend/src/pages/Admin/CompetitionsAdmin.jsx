import { useEffect, useMemo, useState } from 'react';
import { ChevronDown, Edit3, Eye, Plus, Search, Trash2 } from 'lucide-react';
import AdminLayout from '../../components/AdminLayout';
import Modal from '../../components/Modal';
import { mockAdminCompetitions } from '../../data/mockAdminCompetitions';

const emptyForm = {
  name: '',
  description: '',
  date: '',
  time: '',
  venue: '',
  deadline: '',
  feePerParticipant: '',
  maxParticipants: '',
  registrationType: 'Both Individual and Team',
  teamMode: 'Exact',
  teamSize: '',
  minTeamSize: '',
  maxTeamSize: '',
  status: 'Open',
};

function formatDate(date, time) {
  if (!date) return '—';
  const value = new Date(`${date}T${time || '00:00'}`);
  if (Number.isNaN(value.getTime())) return date;
  return value.toLocaleString([], { dateStyle: 'medium', timeStyle: time ? 'short' : undefined });
}

function formatDeadline(deadline) {
  if (!deadline) return '—';
  const value = new Date(deadline);
  return Number.isNaN(value.getTime()) ? deadline : value.toLocaleString([], { dateStyle: 'medium', timeStyle: 'short' });
}

export default function CompetitionsAdmin() {
  const [competitions, setCompetitions] = useState(mockAdminCompetitions);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [formOpen, setFormOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [viewing, setViewing] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [formError, setFormError] = useState('');
  const [openMenuId, setOpenMenuId] = useState(null);

  useEffect(() => {
    const closeMenu = (event) => {
      if (!event.target.closest('[data-manage-menu]')) setOpenMenuId(null);
    };
    document.addEventListener('mousedown', closeMenu);
    return () => document.removeEventListener('mousedown', closeMenu);
  }, []);

  const filtered = useMemo(() => competitions.filter((competition) => {
    const matchesSearch = `${competition.name} ${competition.venue}`.toLowerCase().includes(search.trim().toLowerCase());
    const matchesStatus = statusFilter === 'All' || competition.status === statusFilter;
    return matchesSearch && matchesStatus;
  }), [competitions, search, statusFilter]);

  const openCreate = () => {
    setEditingId(null);
    setForm(emptyForm);
    setFormError('');
    setFormOpen(true);
  };

  const openEdit = (competition) => {
    setEditingId(competition.id);
    setForm({
      name: competition.name,
      description: competition.description,
      date: competition.date,
      time: competition.time,
      venue: competition.venue,
      deadline: competition.deadline,
      feePerParticipant: String(competition.feePerParticipant ?? competition.fee ?? ''),
      maxParticipants: String(competition.capacity ?? competition.maxParticipants ?? ''),
      registrationType: competition.registrationType === 'Both' ? 'Both Individual and Team' : competition.registrationType === 'Team' ? 'Team Only' : competition.registrationType === 'Individual' ? 'Individual Only' : (competition.registrationType || 'Both Individual and Team'),
      teamMode: competition.teamMode || 'Exact',
      teamSize: String(competition.teamSize ?? ''),
      minTeamSize: String(competition.minTeamSize ?? ''),
      maxTeamSize: String(competition.maxTeamSize ?? ''),
      status: competition.status,
    });
    setFormError('');
    setFormOpen(true);
  };

  const saveCompetition = (event) => {
    event.preventDefault();
    if (!form.name.trim() || !form.description.trim() || !form.date || !form.time || !form.venue.trim() || !form.deadline) {
      setFormError('Please complete all required fields.');
      return;
    }
    if (Number(form.feePerParticipant) < 0 || Number(form.maxParticipants) < 1) {
      setFormError('Fee cannot be negative and maximum participants must be at least 1.');
      return;
    }
    if (form.registrationType !== 'Individual Only') {
      if (form.teamMode === 'Exact' && Number(form.teamSize) < 1) {
        setFormError('Enter a valid exact team size.');
        return;
      }
      if (form.teamMode === 'Range' && (Number(form.minTeamSize) < 1 || Number(form.maxTeamSize) < Number(form.minTeamSize))) {
        setFormError('Enter a valid minimum and maximum team size.');
        return;
      }
    }

    const payload = {
      ...form,
      name: form.name.trim(),
      description: form.description.trim(),
      venue: form.venue.trim(),
      feePerParticipant: Number(form.feePerParticipant),
      maxParticipants: Number(form.maxParticipants),
      teamSize: form.teamSize ? Number(form.teamSize) : null,
      minTeamSize: form.minTeamSize ? Number(form.minTeamSize) : null,
      maxTeamSize: form.maxTeamSize ? Number(form.maxTeamSize) : null,
    };

    if (editingId) {
      setCompetitions((items) => items.map((item) => item.id === editingId ? { ...item, ...payload } : item));
    } else {
      setCompetitions((items) => [{ id: `comp-${Date.now()}`, ...payload }, ...items]);
    }
    setFormOpen(false);
  };

  const deleteCompetition = (competition) => {
    if (window.confirm(`Delete "${competition.name}"?`)) {
      setCompetitions((items) => items.filter((item) => item.id !== competition.id));
    }
  };

  const setField = (event) => setForm((current) => ({ ...current, [event.target.name]: event.target.value }));

  return (
    <AdminLayout title="Competition Management">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div><p className="text-sm text-violet-300">Competition administration</p><h2 className="heading mt-1 text-2xl font-bold sm:text-3xl">Competitions</h2><p className="mt-1 text-sm text-slate-400">{competitions.length} competitions configured</p></div>
        <button onClick={openCreate} className="flex items-center justify-center gap-2 rounded-xl bg-violet-500 px-4 py-3 text-sm font-semibold shadow-lg shadow-violet-500/20"><Plus size={18}/> Add Competition</button>
      </div>

      <div className="mt-7 flex flex-col gap-3 rounded-2xl border border-white/8 bg-white/[.035] p-4 sm:flex-row">
        <div className="flex flex-1 items-center gap-2 rounded-xl border border-white/10 bg-[#080d20] px-3"><Search size={17} className="text-slate-500"/><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search name or venue" className="w-full bg-transparent py-3 text-sm outline-none"/></div>
        <select value={statusFilter} onChange={(event) => setStatusFilter(event.target.value)} className="rounded-xl border border-white/10 bg-[#080d20] px-3 py-3 text-sm outline-none"><option>All</option><option>Open</option><option>Closed</option></select>
      </div>

      <div className="mt-5 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {filtered.map((competition) => {
          const fee = competition.feePerParticipant ?? competition.fee ?? 0;
          const capacity = competition.capacity ?? competition.maxParticipants ?? 0;
          const isIndividualOnly = competition.registrationType === 'Individual Only' || competition.registrationType === 'Individual';
          const teamLabel = isIndividualOnly
            ? 'Individual'
            : competition.teamMode === 'Exact'
              ? `${competition.teamMode} team • ${competition.teamSize}`
              : `${competition.teamMode} team • ${competition.minTeamSize}-${competition.maxTeamSize}`;
          return (
            <article key={competition.id} className="flex min-h-[330px] flex-col rounded-2xl border border-white/8 bg-white/[.035] p-5">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <h3 className="truncate font-semibold">{competition.name}</h3>
                  <p className="mt-2 line-clamp-2 text-xs leading-5 text-slate-500">{competition.description}</p>
                </div>
                <span className={`shrink-0 rounded-full px-2.5 py-1 text-xs ${competition.status === 'Open' ? 'bg-emerald-400/10 text-emerald-300' : 'bg-rose-400/10 text-rose-300'}`}>{competition.status}</span>
              </div>

              <dl className="mt-5 grid grid-cols-2 gap-x-3 gap-y-4 text-sm">
                <div className="col-span-2"><dt className="text-xs text-slate-500">Date & time</dt><dd className="mt-1 text-slate-300">{formatDate(competition.date, competition.time)}</dd></div>
                <div className="col-span-2"><dt className="text-xs text-slate-500">Venue</dt><dd className="mt-1 truncate text-slate-300">{competition.venue}</dd></div>
                <div><dt className="text-xs text-slate-500">Fee / participant</dt><dd className="mt-1">₹{fee}</dd></div>
                <div><dt className="text-xs text-slate-500">Maximum participants</dt><dd className="mt-1">{capacity}</dd></div>
                <div className="col-span-2"><dt className="text-xs text-slate-500">Registration</dt><dd className="mt-1 text-slate-300">{competition.registrationType} • {teamLabel}</dd></div>
              </dl>

              <div className="relative mt-auto pt-5" data-manage-menu>
                <button onClick={() => setOpenMenuId(openMenuId === competition.id ? null : competition.id)} className="flex w-full items-center justify-center gap-2 rounded-xl border border-violet-400/25 bg-violet-500/10 py-2.5 text-sm font-semibold text-violet-300">
                  Manage <ChevronDown size={16} className={openMenuId === competition.id ? 'rotate-180' : ''}/>
                </button>
                {openMenuId === competition.id && (
                  <div className="absolute bottom-full left-0 right-0 z-20 mb-2 overflow-hidden rounded-xl border border-white/10 bg-[#151b34] p-1 shadow-2xl">
                    <button onClick={() => { setViewing(competition); setOpenMenuId(null); }} className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-sm text-cyan-300 hover:bg-white/5"><Eye size={16}/>View</button>
                    <button onClick={() => { openEdit(competition); setOpenMenuId(null); }} className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-sm text-violet-300 hover:bg-white/5"><Edit3 size={16}/>Edit</button>
                    <button onClick={() => { deleteCompetition(competition); setOpenMenuId(null); }} className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-sm text-rose-300 hover:bg-white/5"><Trash2 size={16}/>Delete</button>
                  </div>
                )}
              </div>
            </article>
          );
        })}
        {filtered.length === 0 && <p className="rounded-2xl border border-white/8 p-8 text-center text-sm text-slate-500 md:col-span-2 xl:col-span-3">No competitions match your filters.</p>}
      </div>

      <Modal open={formOpen} onClose={() => setFormOpen(false)} title={editingId ? 'Edit Competition' : 'Add Competition'} className="max-w-2xl">
        <form onSubmit={saveCompetition} className="max-h-[70vh] overflow-y-auto pr-1">
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="text-sm sm:col-span-2">Competition Name<input required name="name" value={form.name} onChange={setField} className="mt-2 w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 outline-none focus:border-violet-400"/></label>
            <label className="text-sm sm:col-span-2">Description<textarea required name="description" value={form.description} onChange={setField} className="mt-2 min-h-24 w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 outline-none focus:border-violet-400"/></label>
            <label className="text-sm">Date<input required type="date" name="date" value={form.date} onChange={setField} className="mt-2 w-full rounded-xl border border-white/10 bg-[#080d20] px-4 py-3 outline-none"/></label>
            <label className="text-sm">Time<input required type="time" name="time" value={form.time} onChange={setField} className="mt-2 w-full rounded-xl border border-white/10 bg-[#080d20] px-4 py-3 outline-none"/></label>
            <label className="text-sm sm:col-span-2">Venue<input required name="venue" value={form.venue} onChange={setField} className="mt-2 w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 outline-none"/></label>
            <label className="text-sm sm:col-span-2">Registration Deadline<input required type="datetime-local" name="deadline" value={form.deadline} onChange={setField} className="mt-2 w-full rounded-xl border border-white/10 bg-[#080d20] px-4 py-3 outline-none"/></label>
            <fieldset className="rounded-xl border border-white/10 p-4 sm:col-span-2">
              <legend className="px-2 text-sm font-semibold text-violet-300">Registration Configuration</legend>
              <label className="text-sm">Registration Type<select name="registrationType" value={form.registrationType} onChange={setField} className="mt-2 w-full rounded-xl border border-white/10 bg-[#080d20] px-4 py-3 outline-none"><option>Individual Only</option><option>Team Only</option><option>Both Individual and Team</option></select></label>
              {form.registrationType !== 'Individual Only' && (
                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  <label className="text-sm sm:col-span-2">Team Size Configuration<select name="teamMode" value={form.teamMode} onChange={setField} className="mt-2 w-full rounded-xl border border-white/10 bg-[#080d20] px-4 py-3 outline-none"><option>Exact</option><option>Range</option></select></label>
                  {form.teamMode === 'Exact'
                    ? <label className="text-sm sm:col-span-2">Exactly N Members<input required type="number" min="1" name="teamSize" value={form.teamSize} onChange={setField} className="mt-2 w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 outline-none"/></label>
                    : <><label className="text-sm">Minimum Team Size<input required type="number" min="1" name="minTeamSize" value={form.minTeamSize} onChange={setField} className="mt-2 w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 outline-none"/></label><label className="text-sm">Maximum Team Size<input required type="number" min="1" name="maxTeamSize" value={form.maxTeamSize} onChange={setField} className="mt-2 w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 outline-none"/></label></>}
                </div>
              )}
            </fieldset>
            <fieldset className="rounded-xl border border-white/10 p-4 sm:col-span-2">
              <legend className="px-2 text-sm font-semibold text-cyan-300">Fee Configuration</legend>
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="text-sm">Fee per Participant (₹)<input required type="number" min="0" name="feePerParticipant" value={form.feePerParticipant} onChange={setField} className="mt-2 w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 outline-none"/></label>
                <label className="text-sm">Maximum Participants (individual count)<input required type="number" min="1" name="maxParticipants" value={form.maxParticipants} onChange={setField} className="mt-2 w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 outline-none"/></label>
              </div>
              {form.registrationType !== 'Individual Only' && Number(form.feePerParticipant) >= 0 && (
                <p className="mt-3 text-xs text-slate-400">
                  Team total fee: {form.teamMode === 'Exact' && Number(form.teamSize) > 0
                    ? `₹${Number(form.feePerParticipant) * Number(form.teamSize)} for ${form.teamSize} members`
                    : Number(form.minTeamSize) > 0 && Number(form.maxTeamSize) >= Number(form.minTeamSize)
                      ? `₹${Number(form.feePerParticipant) * Number(form.minTeamSize)}–₹${Number(form.feePerParticipant) * Number(form.maxTeamSize)} (${form.minTeamSize}–${form.maxTeamSize} members)`
                      : 'Enter team size to calculate'}
                </p>
              )}
            </fieldset>
            <label className="text-sm sm:col-span-2">Registration Status<select name="status" value={form.status} onChange={setField} className="mt-2 w-full rounded-xl border border-white/10 bg-[#080d20] px-4 py-3 outline-none"><option>Open</option><option>Closed</option></select></label>
          </div>
          {formError && <p className="mt-4 text-sm text-rose-400">{formError}</p>}
          <div className="mt-5 flex justify-end gap-3"><button type="button" onClick={() => setFormOpen(false)} className="rounded-xl border border-white/10 px-4 py-3 text-sm">Cancel</button><button type="submit" className="rounded-xl bg-violet-500 px-4 py-3 text-sm font-semibold">{editingId ? 'Save Changes' : 'Add Competition'}</button></div>
        </form>
      </Modal>

      <Modal open={Boolean(viewing)} onClose={() => setViewing(null)} title="Competition Details" className="max-w-2xl">
        {viewing && <div className="space-y-4 text-sm">
          <div><p className="text-xs uppercase tracking-wide text-slate-500">Name</p><p className="mt-1 text-lg font-semibold">{viewing.name}</p></div>
          <div><p className="text-xs uppercase tracking-wide text-slate-500">Description</p><p className="mt-1 text-slate-300">{viewing.description}</p></div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div><p className="text-xs uppercase tracking-wide text-slate-500">Date & time</p><p className="mt-1 text-slate-300">{formatDate(viewing.date, viewing.time)}</p></div>
            <div><p className="text-xs uppercase tracking-wide text-slate-500">Venue</p><p className="mt-1 text-slate-300">{viewing.venue}</p></div>
            <div><p className="text-xs uppercase tracking-wide text-slate-500">Registration deadline</p><p className="mt-1 text-slate-300">{formatDeadline(viewing.deadline)}</p></div>
            <div><p className="text-xs uppercase tracking-wide text-slate-500">Registration status</p><p className="mt-1 text-slate-300">{viewing.status}</p></div>
            <div><p className="text-xs uppercase tracking-wide text-slate-500">Fee per participant</p><p className="mt-1 text-slate-300">₹{viewing.feePerParticipant ?? viewing.fee}</p></div>
            <div><p className="text-xs uppercase tracking-wide text-slate-500">Participant capacity</p><p className="mt-1 text-slate-300">{viewing.capacity ?? viewing.maxParticipants}</p></div>
            <div><p className="text-xs uppercase tracking-wide text-slate-500">Registration type</p><p className="mt-1 text-slate-300">{viewing.registrationType}</p></div>
            {(viewing.registrationType === 'Both' || viewing.registrationType === 'Both Individual and Team') && <div className="sm:col-span-2"><p className="text-xs uppercase tracking-wide text-slate-500">Student selection</p><p className="mt-1 text-slate-300">Students can choose Individual or Team at registration.</p></div>}
            {(viewing.registrationType !== 'Individual' && viewing.registrationType !== 'Individual Only') && (
              <div>
                <p className="text-xs uppercase tracking-wide text-slate-500">Team size</p>
                <p className="mt-1 text-slate-300">{viewing.teamMode === 'Exact' ? `Exactly ${viewing.teamSize} members` : `${viewing.minTeamSize}-${viewing.maxTeamSize} members`}</p>
              </div>
            )}
            {(viewing.registrationType !== 'Individual' && viewing.registrationType !== 'Individual Only') && (
              <div className="sm:col-span-2">
                <p className="text-xs uppercase tracking-wide text-slate-500">Team fee</p>
                <p className="mt-1 text-cyan-300">
                  {viewing.teamMode === 'Exact'
                    ? `₹${(viewing.feePerParticipant ?? viewing.fee ?? 0) * viewing.teamSize} (${viewing.teamSize} × ₹${viewing.feePerParticipant ?? viewing.fee})`
                    : `₹${(viewing.feePerParticipant ?? viewing.fee ?? 0) * viewing.minTeamSize}–₹${(viewing.feePerParticipant ?? viewing.fee ?? 0) * viewing.maxTeamSize} (${viewing.minTeamSize}–${viewing.maxTeamSize} members)`}
                </p>
              </div>
            )}
          </div>
          <div className="flex justify-end pt-2"><button onClick={() => setViewing(null)} className="rounded-xl border border-white/10 px-4 py-2.5">Close</button></div>
        </div>}
      </Modal>
    </AdminLayout>
  );
}
