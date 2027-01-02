import { useCallback, useEffect, useMemo, useState } from 'react';
import { StaffUserRecord, useSiteData } from '../../context/SiteDataContext';
import {
  AuditLogRecord,
  InquiryCategory,
  InquiryRecord,
  InquiryResponseRecord,
  InquiryStatus,
} from '../../data/pmaData';
import { AdminRole, BOOTSTRAPPED_ADMIN_EMAIL } from '../../lib/firebase';

interface TabSharedProps {
  notify: (kind: 'success' | 'error', message: string) => void;
}

function formatTs(ts: unknown): string {
  if (!ts) return '—';
  if (typeof ts === 'object' && ts !== null && 'toDate' in ts && typeof (ts as { toDate: () => Date }).toDate === 'function') {
    return (ts as { toDate: () => Date }).toDate().toLocaleString();
  }
  return String(ts);
}

const INQUIRY_STATUSES: InquiryStatus[] = ['new', 'in_review', 'answered', 'closed'];
const INQUIRY_CATEGORIES: Array<'All' | InquiryCategory> = [
  'All',
  'Cadet Admissions',
  'GP-III / STW',
  'Post-Sea Courses',
  'General / Campus Visit',
  'Media / Press',
];

export function EnquiriesAdminTab({ notify }: TabSharedProps) {
  const { canEditAdmissions, loadInquiries, updateInquiryStatus, loadInquiryResponses, addInquiryResponse } =
    useSiteData();
  const [inquiries, setInquiries] = useState<InquiryRecord[]>([]);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | InquiryStatus>('all');
  const [categoryFilter, setCategoryFilter] = useState<'All' | InquiryCategory>('All');

  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [responses, setResponses] = useState<InquiryResponseRecord[]>([]);
  const [noteText, setNoteText] = useState('');
  const [deliveryMode, setDeliveryMode] = useState<'internal_note' | 'manual_email_logged'>(
    'internal_note'
  );
  const [busy, setBusy] = useState(false);

  const refresh = useCallback(async () => {
    if (!canEditAdmissions) return;
    setLoading(true);
    try {
      const list = await loadInquiries();
      setInquiries(list);
    } catch (err) {
      notify('error', err instanceof Error ? err.message : 'Failed to load enquiries.');
    } finally {
      setLoading(false);
    }
  }, [canEditAdmissions, loadInquiries, notify]);

  useEffect(() => {
    void refresh();
  }, [refresh]);

  useEffect(() => {
    if (!selectedId) {
      setResponses([]);
      return;
    }
    let cancelled = false;
    loadInquiryResponses(selectedId)
      .then((res) => {
        if (!cancelled) setResponses(res);
      })
      .catch(() => {
        if (!cancelled) setResponses([]);
      });
    return () => {
      cancelled = true;
    };
  }, [selectedId, loadInquiryResponses]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return inquiries.filter((inq) => {
      if (statusFilter !== 'all' && inq.status !== statusFilter) return false;
      if (categoryFilter !== 'All' && inq.category !== categoryFilter) return false;
      if (!q) return true;
      return (
        inq.name.toLowerCase().includes(q) ||
        inq.email.toLowerCase().includes(q) ||
        inq.subject.toLowerCase().includes(q) ||
        inq.message.toLowerCase().includes(q)
      );
    });
  }, [inquiries, search, statusFilter, categoryFilter]);

  const selected = inquiries.find((i) => i.id === selectedId) ?? null;

  const handleStatusChange = async (inq: InquiryRecord, nextStatus: InquiryStatus) => {
    setBusy(true);
    try {
      await updateInquiryStatus(inq.id, nextStatus);
      setInquiries((prev) => prev.map((x) => (x.id === inq.id ? { ...x, status: nextStatus } : x)));
      notify('success', `Enquiry status updated to "${nextStatus}".`);
    } catch (err) {
      notify('error', err instanceof Error ? err.message : 'Failed to update enquiry status.');
    } finally {
      setBusy(false);
    }
  };

  const handleAddResponse = async () => {
    if (!selected || !noteText.trim()) return;
    setBusy(true);
    try {
      await addInquiryResponse(selected.id, noteText, deliveryMode);
      const updated = await loadInquiryResponses(selected.id);
      setResponses(updated);
      setNoteText('');
      notify(
        'success',
        'Response note logged in Firestore (note: no automated email was sent).'
      );
    } catch (err) {
      notify('error', err instanceof Error ? err.message : 'Failed to log response.');
    } finally {
      setBusy(false);
    }
  };

  if (!canEditAdmissions) {
    return (
      <div className="bg-amber-50 border border-amber-300 rounded-md p-6 text-sm text-amber-950">
        Access to public enquiries requires <strong>admissions_editor</strong>,{' '}
        <strong>admin</strong>, or <strong>super_admin</strong> role.
      </div>
    );
  }

  return (
    <div className="bg-white border border-light-outline-variant rounded-md p-gutter-xl flex flex-col gap-gutter-lg">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-3">
        <div>
          <h2 className="font-headline text-title-lg text-[#0B2D63]">Public Enquiries Queue</h2>
          <p className="font-body text-xs text-slate-600">
            Stored in Firestore <code>inquiries</code> collection. Automated email replies are not
            configured — log manual email replies or internal notes below.
          </p>
        </div>
        <button
          type="button"
          onClick={() => void refresh()}
          className="px-3 py-1.5 border border-[#0B2D63] text-[#0B2D63] text-xs font-label rounded-sm cursor-pointer hover:bg-[#F0F3FF]"
        >
          Refresh Queue
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <input
          type="search"
          placeholder="Search name, email, subject..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="border border-slate-300 rounded-sm px-3 py-2 text-sm"
        />
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value as 'all' | InquiryStatus)}
          className="border border-slate-300 rounded-sm px-3 py-2 text-sm bg-white"
        >
          <option value="all">All Statuses</option>
          {INQUIRY_STATUSES.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
        <select
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value as 'All' | InquiryCategory)}
          className="border border-slate-300 rounded-sm px-3 py-2 text-sm bg-white"
        >
          {INQUIRY_CATEGORIES.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-md">
        <div className="lg:col-span-6 flex flex-col gap-2 max-h-[520px] overflow-y-auto pr-1">
          {loading ? (
            <p className="text-sm text-slate-500">Loading enquiries…</p>
          ) : filtered.length === 0 ? (
            <p className="text-sm text-slate-500 border border-dashed border-slate-300 rounded-sm p-4">
              No enquiries match your filters.
            </p>
          ) : (
            filtered.map((inq) => (
              <button
                key={inq.id}
                type="button"
                onClick={() => setSelectedId(inq.id)}
                className={`text-left p-3.5 rounded-sm border transition-colors cursor-pointer flex flex-col gap-1 ${
                  selectedId === inq.id
                    ? 'bg-[#F0F3FF] border-[#0B2D63]'
                    : 'bg-slate-50 border-slate-200 hover:border-[#0B2D63]/50'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-label text-xs text-[#0B2D63] font-semibold truncate">
                    {inq.subject}
                  </span>
                  <span className="font-mono text-[10px] uppercase px-1.5 py-0.5 rounded-sm bg-white border border-slate-300 text-slate-700 shrink-0">
                    {inq.status}
                  </span>
                </div>
                <span className="text-xs text-slate-600 truncate">
                  {inq.name} · {inq.email}
                </span>
                <span className="font-mono text-[10px] text-slate-500">
                  {inq.category} · {formatTs(inq.createdAt)}
                </span>
              </button>
            ))
          )}
        </div>

        <div className="lg:col-span-6 border border-slate-200 rounded-sm p-4 bg-slate-50 flex flex-col gap-4">
          {!selected ? (
            <p className="text-sm text-slate-500">Select an enquiry on the left to review details and log notes.</p>
          ) : (
            <>
              <div className="flex flex-wrap items-start justify-between gap-2 border-b border-slate-200 pb-3">
                <div>
                  <h3 className="font-headline text-title-md text-[#0B2D63]">{selected.subject}</h3>
                  <p className="text-xs text-slate-600">
                    {selected.name} · <a href={`mailto:${selected.email}`} className="underline">{selected.email}</a>
                    {selected.phone ? ` · ${selected.phone}` : ''}
                  </p>
                  <p className="font-mono text-[10px] text-slate-500 mt-0.5">
                    ID: {selected.id} · {selected.category}
                  </p>
                </div>
                <select
                  disabled={busy}
                  value={selected.status}
                  onChange={(e) => void handleStatusChange(selected, e.target.value as InquiryStatus)}
                  className="border border-slate-300 rounded-sm px-2 py-1 text-xs bg-white"
                >
                  {INQUIRY_STATUSES.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>

              <p className="text-sm text-slate-800 whitespace-pre-wrap bg-white border border-slate-200 rounded-sm p-3">
                {selected.message}
              </p>

              <div className="flex flex-col gap-2">
                <h4 className="font-label text-xs uppercase tracking-wider text-slate-700">
                  Response Log ({responses.length})
                </h4>
                {responses.length === 0 ? (
                  <p className="text-xs text-slate-500">No logged notes or replies yet.</p>
                ) : (
                  <ul className="space-y-2 max-h-40 overflow-y-auto">
                    {responses.map((r) => (
                      <li key={r.id} className="bg-white border border-slate-200 rounded-sm p-2.5 text-xs">
                        <div className="flex justify-between gap-2 text-[10px] font-mono text-slate-500 mb-1">
                          <span>{r.deliveryMode === 'manual_email_logged' ? 'Manual Email Logged' : 'Internal Note'}</span>
                          <span>{r.respondedByEmail}</span>
                        </div>
                        <p className="text-slate-800 whitespace-pre-wrap">{r.note}</p>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <div className="border-t border-slate-200 pt-3 flex flex-col gap-2">
                <select
                  value={deliveryMode}
                  onChange={(e) =>
                    setDeliveryMode(e.target.value as 'internal_note' | 'manual_email_logged')
                  }
                  className="border border-slate-300 rounded-sm px-2.5 py-1.5 text-xs bg-white"
                >
                  <option value="internal_note">Internal Staff Note (no email sent)</option>
                  <option value="manual_email_logged">Log Manual Email Sent Outside App</option>
                </select>
                <textarea
                  rows={3}
                  value={noteText}
                  onChange={(e) => setNoteText(e.target.value)}
                  placeholder="Write staff note or summary of manual reply..."
                  className="border border-slate-300 rounded-sm px-3 py-2 text-sm bg-white"
                />
                <button
                  type="button"
                  disabled={busy || !noteText.trim()}
                  onClick={() => void handleAddResponse()}
                  className="self-start px-4 py-2 bg-[#0B2D63] hover:bg-[#071E44] disabled:opacity-50 text-white text-xs font-label rounded-sm cursor-pointer"
                >
                  Add Log Entry
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

const ROLE_OPTIONS: AdminRole[] = ['super_admin', 'admin', 'content_editor', 'admissions_editor'];

export function StaffRolesAdminTab({ notify }: TabSharedProps) {
  const { isSuperAdmin, isFullAdmin, loadStaffUsers, saveStaffUser, deleteStaffUser } = useSiteData();
  const [staff, setStaff] = useState<StaffUserRecord[]>([]);
  const [uidInput, setUidInput] = useState('');
  const [emailInput, setEmailInput] = useState('');
  const [roleInput, setRoleInput] = useState<AdminRole>('content_editor');
  const [busy, setBusy] = useState(false);

  const refresh = useCallback(async () => {
    if (!isFullAdmin) return;
    try {
      const list = await loadStaffUsers();
      setStaff(list);
    } catch (err) {
      notify('error', err instanceof Error ? err.message : 'Failed to load staff users.');
    }
  }, [isFullAdmin, loadStaffUsers, notify]);

  useEffect(() => {
    void refresh();
  }, [refresh]);

  if (!isFullAdmin) {
    return (
      <div className="bg-amber-50 border border-amber-300 rounded-md p-6 text-sm text-amber-950">
        Viewing staff roles requires <strong>admin</strong> or <strong>super_admin</strong> role.
      </div>
    );
  }

  const handleAdd = async () => {
    setBusy(true);
    try {
      await saveStaffUser(uidInput, emailInput, roleInput, true);
      setUidInput('');
      setEmailInput('');
      await refresh();
      notify('success', 'Staff role saved in Firestore.');
    } catch (err) {
      notify('error', err instanceof Error ? err.message : 'Failed to add staff role.');
    } finally {
      setBusy(false);
    }
  };

  const handleUpdateRole = async (member: StaffUserRecord, nextRole: AdminRole) => {
    setBusy(true);
    try {
      await saveStaffUser(member.uid, member.email, nextRole, false);
      await refresh();
      notify('success', `Updated role for ${member.email} to ${nextRole}.`);
    } catch (err) {
      notify('error', err instanceof Error ? err.message : 'Failed to update role.');
    } finally {
      setBusy(false);
    }
  };

  const handleRemove = async (member: StaffUserRecord) => {
    if (!window.confirm(`Remove staff access for ${member.email} (${member.uid})?`)) return;
    setBusy(true);
    try {
      await deleteStaffUser(member.uid);
      await refresh();
      notify('success', `Removed ${member.email}.`);
    } catch (err) {
      notify('error', err instanceof Error ? err.message : 'Failed to remove staff user.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="bg-white border border-light-outline-variant rounded-md p-gutter-xl flex flex-col gap-gutter-lg">
      <div className="border-b border-slate-200 pb-3">
        <h2 className="font-headline text-title-lg text-[#0B2D63]">Staff &amp; RBAC Roles</h2>
        <p className="font-body text-xs text-slate-600">
          Primary bootstrapped super admin: <span className="font-mono">{BOOTSTRAPPED_ADMIN_EMAIL}</span>.
          Only the verified super admin can add, modify, or remove staff documents in{' '}
          <code>admins/&#123;uid&#125;</code>.
        </p>
      </div>

      {isSuperAdmin && (
        <div className="bg-slate-50 border border-slate-200 rounded-sm p-4 grid grid-cols-1 sm:grid-cols-12 gap-3 items-end">
          <div className="sm:col-span-4 flex flex-col gap-1">
            <label className="font-label text-xs text-slate-700">Firebase Auth UID</label>
            <input
              type="text"
              placeholder="Paste user UID..."
              value={uidInput}
              onChange={(e) => setUidInput(e.target.value)}
              className="border border-slate-300 rounded-sm px-3 py-2 text-sm bg-white"
            />
          </div>
          <div className="sm:col-span-4 flex flex-col gap-1">
            <label className="font-label text-xs text-slate-700">Verified Email</label>
            <input
              type="email"
              placeholder="staff@pakistanmarineacademy.edu.pk"
              value={emailInput}
              onChange={(e) => setEmailInput(e.target.value)}
              className="border border-slate-300 rounded-sm px-3 py-2 text-sm bg-white"
            />
          </div>
          <div className="sm:col-span-2 flex flex-col gap-1">
            <label className="font-label text-xs text-slate-700">Role</label>
            <select
              value={roleInput}
              onChange={(e) => setRoleInput(e.target.value as AdminRole)}
              className="border border-slate-300 rounded-sm px-2.5 py-2 text-sm bg-white"
            >
              {ROLE_OPTIONS.map((r) => (
                <option key={r} value={r}>
                  {r}
                </option>
              ))}
            </select>
          </div>
          <button
            type="button"
            disabled={busy || !uidInput.trim() || !emailInput.trim()}
            onClick={() => void handleAdd()}
            className="sm:col-span-2 px-4 py-2 bg-[#0B2D63] hover:bg-[#071E44] disabled:opacity-50 text-white text-xs font-label rounded-sm cursor-pointer"
          >
            Add Staff
          </button>
        </div>
      )}

      <div className="overflow-x-auto border border-slate-200 rounded-sm">
        <table className="w-full text-left border-collapse text-sm">
          <thead>
            <tr className="bg-slate-100 text-slate-700 font-label text-xs uppercase">
              <th className="px-4 py-2.5">Email</th>
              <th className="px-4 py-2.5">UID</th>
              <th className="px-4 py-2.5">Role</th>
              <th className="px-4 py-2.5 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {staff.length === 0 ? (
              <tr>
                <td colSpan={4} className="px-4 py-4 text-xs text-slate-500">
                  No additional staff records found in <code>admins</code> collection.
                </td>
              </tr>
            ) : (
              staff.map((m) => (
                <tr key={m.uid}>
                  <td className="px-4 py-2.5 font-medium">{m.email}</td>
                  <td className="px-4 py-2.5 font-mono text-xs text-slate-600">{m.uid}</td>
                  <td className="px-4 py-2.5">
                    {isSuperAdmin ? (
                      <select
                        disabled={busy}
                        value={m.role}
                        onChange={(e) => void handleUpdateRole(m, e.target.value as AdminRole)}
                        className="border border-slate-300 rounded-sm px-2 py-1 text-xs bg-white"
                      >
                        {ROLE_OPTIONS.map((r) => (
                          <option key={r} value={r}>
                            {r}
                          </option>
                        ))}
                      </select>
                    ) : (
                      <span className="font-mono text-xs">{m.role}</span>
                    )}
                  </td>
                  <td className="px-4 py-2.5 text-right">
                    {isSuperAdmin ? (
                      <button
                        type="button"
                        disabled={busy}
                        onClick={() => void handleRemove(m)}
                        className="text-xs text-rose-700 hover:underline font-label cursor-pointer"
                      >
                        Remove
                      </button>
                    ) : (
                      <span className="text-xs text-slate-400">View only</span>
                    )}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function AuditLogsAdminTab({ notify }: TabSharedProps) {
  const { isFullAdmin, loadAuditLogs } = useSiteData();
  const [logs, setLogs] = useState<AuditLogRecord[]>([]);
  const [loading, setLoading] = useState(false);

  const refresh = useCallback(async () => {
    if (!isFullAdmin) return;
    setLoading(true);
    try {
      const list = await loadAuditLogs();
      setLogs(list);
    } catch (err) {
      notify('error', err instanceof Error ? err.message : 'Failed to load audit logs.');
    } finally {
      setLoading(false);
    }
  }, [isFullAdmin, loadAuditLogs, notify]);

  useEffect(() => {
    void refresh();
  }, [refresh]);

  if (!isFullAdmin) {
    return (
      <div className="bg-amber-50 border border-amber-300 rounded-md p-6 text-sm text-amber-950">
        Viewing audit logs requires <strong>admin</strong> or <strong>super_admin</strong> role.
      </div>
    );
  }

  return (
    <div className="bg-white border border-light-outline-variant rounded-md p-gutter-xl flex flex-col gap-gutter-md">
      <div className="flex items-center justify-between border-b border-slate-200 pb-3">
        <div>
          <h2 className="font-headline text-title-lg text-[#0B2D63]">Append-Only Audit Logs</h2>
          <p className="font-body text-xs text-slate-600">
            Recent 100 administrative actions recorded in Firestore <code>auditLogs</code>.
          </p>
        </div>
        <button
          type="button"
          onClick={() => void refresh()}
          className="px-3 py-1.5 border border-[#0B2D63] text-[#0B2D63] text-xs font-label rounded-sm cursor-pointer hover:bg-[#F0F3FF]"
        >
          Refresh
        </button>
      </div>

      <div className="overflow-x-auto border border-slate-200 rounded-sm">
        <table className="w-full text-left border-collapse text-xs">
          <thead>
            <tr className="bg-slate-100 text-slate-700 font-label uppercase">
              <th className="px-3 py-2">Timestamp</th>
              <th className="px-3 py-2">Actor</th>
              <th className="px-3 py-2">Action</th>
              <th className="px-3 py-2">Target</th>
              <th className="px-3 py-2">Summary</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {loading ? (
              <tr>
                <td colSpan={5} className="px-3 py-4 text-slate-500">
                  Loading audit logs…
                </td>
              </tr>
            ) : logs.length === 0 ? (
              <tr>
                <td colSpan={5} className="px-3 py-4 text-slate-500">
                  No audit log entries recorded yet.
                </td>
              </tr>
            ) : (
              logs.map((l) => (
                <tr key={l.id}>
                  <td className="px-3 py-2 font-mono whitespace-nowrap text-slate-600">
                    {formatTs(l.createdAt)}
                  </td>
                  <td className="px-3 py-2 whitespace-nowrap">{l.actorEmail}</td>
                  <td className="px-3 py-2 font-mono text-[#0B2D63]">{l.action}</td>
                  <td className="px-3 py-2 font-mono text-slate-600">
                    {l.targetType}/{l.targetId}
                  </td>
                  <td className="px-3 py-2 text-slate-800">{l.summary}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
