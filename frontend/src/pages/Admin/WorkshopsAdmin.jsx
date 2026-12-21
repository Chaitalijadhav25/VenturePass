import { useEffect, useMemo, useState } from 'react';
import { ChevronDown, Edit3, Eye, Plus, Search, Trash2 } from 'lucide-react';
import AdminLayout from '../../components/AdminLayout';
import Modal from '../../components/Modal';
import { mockAdminWorkshops } from '../../data/mockAdminWorkshops';

const emptyForm = {
  title: '', shortDescription: '', detailedDescription: '', poster: '', category: '', topics: '', outcomes: '',
  organizedBy: '', instructorName: '', designation: '', bio: '', contactEmail: '',
  date: '', startTime: '', endTime: '', venue: '', mode: 'Offline', meetingLink: '',
  feeType: 'Free', fee: '0', maxParticipants: '', deadline: '', registrationStatus: 'Open',
  requirements: '', certificateAvailable: 'Yes', workshopStatus: 'Upcoming',
};

function formatDate(workshop) {
  if (!workshop.date) return '—';
  const date = new Date(`${workshop.date}T${workshop.startTime || '00:00'}`);
  return Number.isNaN(date.getTime()) ? workshop.date : date.toLocaleString([], { dateStyle: 'medium', timeStyle: workshop.startTime ? 'short' : undefined });
}

function formatDeadline(deadline) {
  if (!deadline) return '—';
  const date = new Date(deadline);
  return Number.isNaN(date.getTime()) ? deadline : date.toLocaleString([], { dateStyle: 'medium', timeStyle: 'short' });
}

export default function WorkshopsAdmin() {
  const [workshops, setWorkshops] = useState(mockAdminWorkshops);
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

  const filtered = useMemo(() => workshops.filter((workshop) => {
    const matchesSearch = `${workshop.title} ${workshop.category} ${workshop.instructorName}`.toLowerCase().includes(search.trim().toLowerCase());
    const matchesStatus = statusFilter === 'All' || workshop.registrationStatus === statusFilter;
    return matchesSearch && matchesStatus;
  }), [workshops, search, statusFilter]);

  const openCreate = () => {
    setEditingId(null);
    setForm(emptyForm);
    setFormError('');
    setFormOpen(true);
  };

  const openEdit = (workshop) => {
    setEditingId(workshop.id);
    setForm({
      ...workshop,
      fee: String(workshop.fee),
      maxParticipants: String(workshop.maxParticipants),
    });
    setFormError('');
    setFormOpen(true);
  };

  const setField = (event) => {
    const { name, value } = event.target;
    setForm((current) => {
      const next = { ...current, [name]: value };
      if (name === 'feeType') next.fee = value === 'Free' ? '0' : '';
      if (name === 'mode' && value === 'Online') next.venue = '';
      if (name === 'mode' && value === 'Offline') next.meetingLink = '';
      return next;
    });
  };

  const saveWorkshop = (event) => {
    event.preventEvent?.();
    event.preventDefault();
    const required = ['title', 'shortDescription', 'detailedDescription', 'category', 'topics', 'outcomes', 'organizedBy', 'instructorName', 'designation', 'bio', 'contactEmail', 'date', 'startTime', 'endTime', 'deadline', 'maxParticipants'];
    if (required.some((field) => !String(form[field]).trim())) {
      setFormError('Please complete all required fields.');
      return;
    }
    if (form.mode === 'Online' && !form.meetingLink.trim()) {
      setFormError('Meeting link is required for an online workshop.');
      return;
    }
    if (form.mode === 'Offline' && !form.venue.trim()) {
      setFormError('Venue is required for an offline workshop.');
      return;
    }
    if (Number(form.maxParticipants) < 1 || (form.feeType === 'Paid' && (!form.fee || Number(form.fee) < 0))) {
      setFormError('Enter a valid participant capacity and fee.');
      return;
    }
    if (form.endTime <= form.startTime) {
      setFormError('End time must be after start time.');
      return;
    }
    const payload = {
      ...form,
      fee: form.feeType === 'Free' ? 0 : Number(form.fee),
      maxParticipants: Number(form.maxParticipants),
    };
    if (editingId) {
      setWorkshops((items) => items.map((item) => item.id === editingId ? { ...item, ...payload } : item));
    } else {
      setWorkshops((items) => [{ id: `workshop-${Date.now()}`, ...payload }, ...items]);
    }
    setFormOpen(false);
  };

  const deleteWorkshop = (workshop) => {
    if (window.confirm(`Delete "${workshop.title}"?`)) {
      setWorkshops((items) => items.filter((item) => item.id !== workshop.id));
    }
  };

  return (
    <AdminLayout title="Workshop Management">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div><p className="text-sm text-violet-300">Workshop administration</p><h2 className="heading mt-1 text-2xl font-bold sm:text-3xl">Workshops</h2><p className="mt-1 text-sm text-slate-400">{workshops.length} workshops configured • Individual registration</p></div>
        <button onClick={openCreate} className="flex items-center justify-center gap-2 rounded-xl bg-violet-500 px-4 py-3 text-sm font-semibold shadow-lg shadow-violet-500/20"><Plus size={18}/> Add Workshop</button>
      </div>

      <div className="mt-7 flex flex-col gap-3 rounded-2xl border border-white/8 bg-white/[.035] p-4 sm:flex-row">
        <div className="flex flex-1 items-center gap-2 rounded-xl border border-white/10 bg-[#080d20] px-3"><Search size={17} className="text-slate-500"/><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search title, category or instructor" className="w-full bg-transparent py-3 text-sm outline-none"/></div>
        <select value={statusFilter} onChange={(event) => setStatusFilter(event.target.value)} className="rounded-xl border border-white/10 bg-[#080d20] px-3 py-3 text-sm outline-none"><option>All</option><option>Open</option><option>Closed</option></select>
      </div>

      <div className="mt-5 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {filtered.map((workshop) => (
          <article key={workshop.id} className="flex min-h-[330px] flex-col overflow-hidden rounded-2xl border border-white/8 bg-white/[.035]">
            {workshop.poster ? <img src={workshop.poster} alt="" className="h-36 w-full object-cover"/> : <div className="grid h-36 place-items-center bg-gradient-to-br from-violet-500/25 to-cyan-400/10 text-violet-300">Workshop</div>}
            <div className="flex flex-1 flex-col p-5">
              <div className="flex items-start justify-between gap-3"><div className="min-w-0"><h3 className="truncate font-semibold">{workshop.title}</h3><p className="mt-1 text-xs text-violet-300">{workshop.category}</p></div><span className={`shrink-0 rounded-full px-2 py-1 text-xs ${workshop.registrationStatus === 'Open' ? 'bg-emerald-400/10 text-emerald-300' : 'bg-rose-400/10 text-rose-300'}`}>{workshop.registrationStatus}</span></div>
              <p className="mt-3 line-clamp-2 text-xs leading-5 text-slate-500">{workshop.shortDescription}</p>
              <dl className="mt-4 grid grid-cols-2 gap-3 text-sm"><div className="col-span-2"><dt className="text-xs text-slate-500">Date & time</dt><dd className="mt-1 text-slate-300">{formatDate(workshop)} • {workshop.startTime}–{workshop.endTime}</dd></div><div><dt className="text-xs text-slate-500">Mode</dt><dd className="mt-1">{workshop.mode}</dd></div><div><dt className="text-xs text-slate-500">Fee</dt><dd className="mt-1">{workshop.feeType === 'Free' ? 'Free' : `₹${workshop.fee}`}</dd></div></dl>
              <div className="relative mt-auto pt-5" data-manage-menu>
                <button onClick={() => setOpenMenuId(openMenuId === workshop.id ? null : workshop.id)} className="flex w-full items-center justify-center gap-2 rounded-xl border border-violet-400/25 bg-violet-500/10 py-2.5 text-sm font-semibold text-violet-300">Manage <ChevronDown size={16} className={openMenuId === workshop.id ? 'rotate-180' : ''}/></button>
                {openMenuId === workshop.id && <div className="absolute bottom-full left-0 right-0 z-20 mb-2 overflow-hidden rounded-xl border border-white/10 bg-[#151b34] p-1 shadow-2xl"><button onClick={() => { setViewing(workshop); setOpenMenuId(null); }} className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-sm text-cyan-300 hover:bg-white/5"><Eye size={16}/>View</button><button onClick={() => { openEdit(workshop); setOpenMenuId(null); }} className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-sm text-violet-300 hover:bg-white/5"><Edit3 size={16}/>Edit</button><button onClick={() => { deleteWorkshop(workshop); setOpenMenuId(null); }} className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-sm text-rose-300 hover:bg-white/5"><Trash2 size={16}/>Delete</button></div>}
              </div>
            </div>
          </article>
        ))}
        {filtered.length === 0 && <p className="rounded-2xl border border-white/8 p-8 text-center text-sm text-slate-500 md:col-span-2 xl:col-span-3">No workshops match your filters.</p>}
      </div>

      <Modal open={formOpen} onClose={() => setFormOpen(false)} title={editingId ? 'Edit Workshop' : 'Add Workshop'} className="max-w-3xl">
        <form onSubmit={saveWorkshop} className="max-h-[72vh] overflow-y-auto pr-1">
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Title" name="title" value={form.title} onChange={setField} required className="sm:col-span-2"/>
            <Field label="Short Description" name="shortDescription" value={form.shortDescription} onChange={setField} required textarea/>
            <Field label="Detailed Description" name="detailedDescription" value={form.detailedDescription} onChange={setField} required textarea/>
            <Field label="Poster/Image URL" name="poster" value={form.poster} onChange={setField}/>
            <Field label="Category" name="category" value={form.category} onChange={setField} required/>
            <Field label="Topics Covered" name="topics" value={form.topics} onChange={setField} required/>
            <Field label="Learning Outcomes" name="outcomes" value={form.outcomes} onChange={setField} required/>
            <Field label="Organized By" name="organizedBy" value={form.organizedBy} onChange={setField} required/>
            <Field label="Instructor Name" name="instructorName" value={form.instructorName} onChange={setField} required/>
            <Field label="Designation" name="designation" value={form.designation} onChange={setField} required/>
            <Field label="Contact Email" name="contactEmail" value={form.contactEmail} onChange={setField} required type="email"/>
            <Field label="Bio" name="bio" value={form.bio} onChange={setField} required textarea className="sm:col-span-2"/>

            <Field label="Date" name="date" value={form.date} onChange={setField} required type="date"/>
            <Field label="Start Time" name="startTime" value={form.startTime} onChange={setField} required type="time"/>
            <Field label="End Time" name="endTime" value={form.endTime} onChange={setField} required type="time"/>
            <SelectField label="Mode" name="mode" value={form.mode} onChange={setField} options={['Offline','Online']}/>
            {form.mode === 'Online'
              ? <Field label="Online Meeting Link" name="meetingLink" value={form.meetingLink} onChange={setField} required type="url"/>
              : <Field label="Venue" name="venue" value={form.venue} onChange={setField} required className="sm:col-span-2"/>}

            <SelectField label="Registration Fee" name="feeType" value={form.feeType} onChange={setField} options={['Free','Paid']}/>
            {form.feeType === 'Paid' && <Field label="Custom Fee (₹)" name="fee" value={form.fee} onChange={setField} required type="number" min="0"/>}
            {form.feeType === 'Free' && <div className="flex items-end pb-3 text-sm text-cyan-300">Fee: ₹0</div>}
            <Field label="Maximum Participants" name="maxParticipants" value={form.maxParticipants} onChange={setField} required type="number" min="1"/>
            <Field label="Registration Deadline" name="deadline" value={form.deadline} onChange={setField} required type="datetime-local"/>
            <SelectField label="Registration Status" name="registrationStatus" value={form.registrationStatus} onChange={setField} options={['Open','Closed']}/>
            <SelectField label="Workshop Status" name="workshopStatus" value={form.workshopStatus} onChange={setField} options={['Upcoming','Completed','Cancelled']}/>
            <Field label="Requirements" name="requirements" value={form.requirements} onChange={setField} textarea className="sm:col-span-2"/>
            <SelectField label="Certificate Available" name="certificateAvailable" value={form.certificateAvailable} onChange={setField} options={['Yes','No']} className="sm:col-span-2"/>
          </div>
          {formError && <p className="mt-4 text-sm text-rose-400">{formError}</p>}
          <div className="mt-5 flex justify-end gap-3"><button type="button" onClick={() => setFormOpen(false)} className="rounded-xl border border-white/10 px-4 py-3 text-sm">Cancel</button><button type="submit" className="rounded-xl bg-violet-500 px-4 py-3 text-sm font-semibold">{editingId ? 'Save Changes' : 'Add Workshop'}</button></div>
        </form>
      </Modal>

      <Modal open={Boolean(viewing)} onClose={() => setViewing(null)} title="Workshop Details" className="max-w-3xl">
        {viewing && <div className="max-h-[72vh] overflow-y-auto pr-1 text-sm">
          {viewing.poster && <img src={viewing.poster} alt="" className="mb-5 h-48 w-full rounded-xl object-cover"/>}
          <h3 className="heading text-xl font-bold">{viewing.title}</h3><p className="mt-2 text-slate-300">{viewing.shortDescription}</p>
          <DetailGrid viewing={viewing}/>
          <div className="flex justify-end pt-5"><button onClick={() => setViewing(null)} className="rounded-xl border border-white/10 px-4 py-2.5">Close</button></div>
        </div>}
      </Modal>
    </AdminLayout>
  );
}

function Field({ label, name, value, onChange, textarea = false, className = '', ...props }) {
  return <label className={`text-sm ${className}`}>{label}{textarea ? <textarea name={name} value={value} onChange={onChange} className="mt-2 min-h-20 w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 outline-none" {...props}/> : <input name={name} value={value} onChange={onChange} className="mt-2 w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 outline-none" {...props}/>}</label>;
}

function SelectField({ label, name, value, onChange, options, className = '' }) {
  return <label className={`text-sm ${className}`}>{label}<select name={name} value={value} onChange={onChange} className="mt-2 w-full rounded-xl border border-white/10 bg-[#080d20] px-4 py-3 outline-none">{options.map((option) => <option key={option}>{option}</option>)}</select></label>;
}

function DetailGrid({ viewing }) {
  const details = [
    ['Detailed description', viewing.detailedDescription], ['Category', viewing.category], ['Topics covered', viewing.topics], ['Learning outcomes', viewing.outcomes],
    ['Organized by', viewing.organizedBy], ['Instructor', `${viewing.instructorName} — ${viewing.designation}`], ['Instructor bio', viewing.bio], ['Contact', viewing.contactEmail],
    ['Date', formatDate(viewing)], ['Time', `${viewing.startTime}–${viewing.endTime}`], ['Mode', viewing.mode], [viewing.mode === 'Online' ? 'Meeting link' : 'Venue', viewing.mode === 'Online' ? viewing.meetingLink : viewing.venue],
    ['Fee', viewing.feeType === 'Free' ? 'Free (₹0)' : `₹${viewing.fee}`], ['Maximum participants', viewing.maxParticipants], ['Registration deadline', formatDeadline(viewing.deadline)], ['Registration status', viewing.registrationStatus],
    ['Requirements', viewing.requirements || '—'], ['Certificate', viewing.certificateAvailable], ['Workshop status', viewing.workshopStatus], ['Registration', 'Individual only'],
  ];
  return <dl className="mt-5 grid gap-4 sm:grid-cols-2">{details.map(([label, value]) => <div key={label} className={['Detailed description','Topics covered','Learning outcomes','Instructor bio','Requirements'].includes(label) ? 'sm:col-span-2' : ''}><dt className="text-xs uppercase tracking-wide text-slate-500">{label}</dt><dd className="mt-1 whitespace-pre-wrap text-slate-300">{value}</dd></div>)}</dl>;
}
