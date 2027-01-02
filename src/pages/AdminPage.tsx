import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  AuditLogsAdminTab,
  EnquiriesAdminTab,
  StaffRolesAdminTab,
} from '../components/admin/InquiriesStaffAuditTabs';
import { UploadProgressControl } from '../components/admin/UploadProgressControl';
import { Breadcrumb } from '../components/Breadcrumb';
import {
  ContentStatus,
  RecognitionItem,
  useSiteData,
} from '../context/SiteDataContext';
import {
  AdmissionCycleData,
  ApplicationStatus,
  AuditLogRecord,
  CadetHouse,
  DailyScheduleItem,
  DEFAULT_ADMISSION_CYCLE,
  DocumentAssetItem,
  DOWNLOAD_CATEGORIES,
  DownloadSectionId,
  InquiryRecord,
  MEDIA_CATEGORIES,
  MediaAlbum,
  MediaCategory,
  MediaGalleryItem,
  OperationalState,
  PetStandardItem,
  RoutePath,
  ScheduleCategory,
  SiteConfigData,
} from '../data/pmaData';
import {
  ALEVEL_GRADES,
  ALevelGrade,
  DOMICILES,
  DomicileOption,
} from '../lib/eligibility';
import {
  BOOTSTRAPPED_ADMIN_EMAIL,
  extractYouTubeId,
  sanitizeUrl,
  signInWithGoogle,
  signOutAdmin,
} from '../lib/firebase';

interface AdminPageProps {
  onNavigate: (to: RoutePath) => void;
}

type AdminTab =
  | 'dashboard'
  | 'pages'
  | 'media'
  | 'albums'
  | 'admissions'
  | 'documents'
  | 'enquiries'
  | 'staff'
  | 'audit';

interface StatusBanner {
  kind: 'success' | 'error';
  message: string;
}

const SCHEDULE_CATEGORIES: ScheduleCategory[] = [
  'PT & Drill',
  'Routine',
  'Academics',
  'Practical',
  'Sports',
  'Study',
];

const NAV_TABS: { id: AdminTab; label: string }[] = [
  { id: 'dashboard', label: 'Dashboard' },
  { id: 'pages', label: 'Pages & Copy' },
  { id: 'media', label: 'Media Manager' },
  { id: 'albums', label: 'Albums' },
  { id: 'admissions', label: 'Admissions' },
  { id: 'documents', label: 'Documents' },
  { id: 'enquiries', label: 'Enquiries' },
  { id: 'staff', label: 'Staff & Roles' },
  { id: 'audit', label: 'Audit Logs' },
];

export function AdminPage({ onNavigate }: AdminPageProps) {
  const {
    authReady,
    user,
    userRole,
    isAdmin,
    isFullAdmin,
    canEditContent,
    canEditAdmissions,
    siteConfig,
    admissionCycle,
    admissionCyclesList,
    houses,
    dailySchedule,
    recognitionItems,
    heroCopy,
    aboutCopy,
    mediaAlbums,
    documents,
    isUsingCloudData,
    saveSiteConfig,
    saveAdmissionCycle,
    setActiveCycle,
    saveContentSection,
    saveMediaAlbum,
    deleteMediaAlbum,
    loadAlbumItems,
    saveMediaItem,
    deleteMediaItem,
    seedInitialAlbums,
    saveDocument,
    deleteDocument,
    loadInquiries,
    loadAuditLogs,
  } = useSiteData();

  const [tab, setTab] = useState<AdminTab>('dashboard');
  const [busy, setBusy] = useState(false);
  const [banner, setBanner] = useState<StatusBanner | null>(null);

  // Dashboard metrics
  const [dashInquiries, setDashInquiries] = useState<InquiryRecord[]>([]);
  const [dashLogs, setDashLogs] = useState<AuditLogRecord[]>([]);

  // Pages & Copy drafts
  const [configDraft, setConfigDraft] = useState<SiteConfigData>(siteConfig);
  const [heroDraft, setHeroDraft] = useState<{
    heading: string;
    subheading: string;
    status: ContentStatus;
  }>({
    heading: heroCopy.heading,
    subheading: heroCopy.subheading,
    status: heroCopy.status ?? 'published',
  });
  const [aboutDraft, setAboutDraft] = useState<{
    heading: string;
    body: string;
    status: ContentStatus;
  }>({
    heading: aboutCopy.heading,
    body: aboutCopy.body,
    status: aboutCopy.status ?? 'published',
  });
  const [housesDraft, setHousesDraft] = useState<CadetHouse[]>(houses);
  const [scheduleDraft, setScheduleDraft] = useState<DailyScheduleItem[]>(dailySchedule);
  const [recognitionDraft, setRecognitionDraft] = useState<RecognitionItem[]>(recognitionItems);

  // Admissions drafts + cycle switcher
  const [editingCycleId, setEditingCycleId] = useState<string>('current');
  const [cycleDraft, setCycleDraft] = useState<AdmissionCycleData>(admissionCycle);
  const [newCity, setNewCity] = useState('');
  const [newCycleSlug, setNewCycleSlug] = useState('');

  // Albums state
  const [newAlbumTitle, setNewAlbumTitle] = useState('');
  const [newAlbumCategory, setNewAlbumCategory] = useState<MediaCategory>('Institutional Activities');
  const [newAlbumBatchId, setNewAlbumBatchId] = useState('');
  const [newAlbumDesc, setNewAlbumDesc] = useState('');
  const [newAlbumDate, setNewAlbumDate] = useState('');
  const [newAlbumCoverUrl, setNewAlbumCoverUrl] = useState('');
  const [newAlbumCoverStoragePath, setNewAlbumCoverStoragePath] = useState('');

  // Media Manager state
  const [selectedAlbumId, setSelectedAlbumId] = useState<string>('');
  const [albumItems, setAlbumItems] = useState<MediaGalleryItem[]>([]);
  const [editingItemId, setEditingItemId] = useState<string | null>(null);
  const [itemType, setItemType] = useState<'photo' | 'video'>('photo');
  const [itemTitle, setItemTitle] = useState('');
  const [itemCaption, setItemCaption] = useState('');
  const [itemAlt, setItemAlt] = useState('');
  const [itemDateLabel, setItemDateLabel] = useState('');
  const [itemUrl, setItemUrl] = useState('');
  const [itemPosterUrl, setItemPosterUrl] = useState('');
  const [itemYouTubeInput, setItemYouTubeInput] = useState('');
  const [itemStoragePath, setItemStoragePath] = useState('');
  const [itemFeatured, setItemFeatured] = useState(false);
  const [itemPublished, setItemPublished] = useState(true);
  const [itemSortOrder, setItemSortOrder] = useState<number>(1);

  // Documents CRUD state
  const [docEditingId, setDocEditingId] = useState<string | null>(null);
  const [docTitle, setDocTitle] = useState('');
  const [docSectionId, setDocSectionId] = useState<DownloadSectionId>('advertisements');
  const [docCategory, setDocCategory] = useState('Admission Advertisements');
  const [docDesc, setDocDesc] = useState('');
  const [docHref, setDocHref] = useState('');
  const [docStoragePath, setDocStoragePath] = useState('');
  const [docFileSize, setDocFileSize] = useState('');
  const [docPublished, setDocPublished] = useState(true);

  useEffect(() => setConfigDraft(siteConfig), [siteConfig]);
  useEffect(() => {
    setHeroDraft({
      heading: heroCopy.heading,
      subheading: heroCopy.subheading,
      status: heroCopy.status ?? 'published',
    });
  }, [heroCopy]);
  useEffect(() => {
    setAboutDraft({
      heading: aboutCopy.heading,
      body: aboutCopy.body,
      status: aboutCopy.status ?? 'published',
    });
  }, [aboutCopy]);
  useEffect(() => setHousesDraft(houses), [houses]);
  useEffect(() => setScheduleDraft(dailySchedule), [dailySchedule]);
  useEffect(() => setRecognitionDraft(recognitionItems), [recognitionItems]);
  useEffect(() => {
    if (editingCycleId === 'current') setCycleDraft(admissionCycle);
  }, [admissionCycle, editingCycleId]);

  const selectedAlbum: MediaAlbum | undefined = mediaAlbums.find((a) => a.id === selectedAlbumId);

  useEffect(() => {
    if (!selectedAlbumId && mediaAlbums.length > 0) setSelectedAlbumId(mediaAlbums[0].id);
  }, [mediaAlbums, selectedAlbumId]);

  useEffect(() => {
    if (!selectedAlbumId) {
      setAlbumItems([]);
      return;
    }
    let cancelled = false;
    loadAlbumItems(selectedAlbumId)
      .then((res) => {
        if (!cancelled) setAlbumItems(res);
      })
      .catch(() => {
        if (!cancelled) setAlbumItems([]);
      });
    return () => {
      cancelled = true;
    };
  }, [selectedAlbumId, loadAlbumItems, mediaAlbums]);

  const notify = useCallback((kind: StatusBanner['kind'], message: string) => {
    setBanner({ kind, message });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  // Load dashboard metrics
  useEffect(() => {
    if (!isAdmin || tab !== 'dashboard') return;
    if (canEditAdmissions) {
      loadInquiries()
        .then(setDashInquiries)
        .catch(() => setDashInquiries([]));
    }
    if (isFullAdmin) {
      loadAuditLogs()
        .then((l) => setDashLogs(l.slice(0, 6)))
        .catch(() => setDashLogs([]));
    }
  }, [isAdmin, tab, canEditAdmissions, isFullAdmin, loadInquiries, loadAuditLogs]);

  const totalMediaCount = useMemo(
    () => mediaAlbums.reduce((sum, a) => sum + (a.photoCount ?? 0) + (a.videoCount ?? 0), 0),
    [mediaAlbums]
  );

  const publishedAlbumsCount = useMemo(
    () => mediaAlbums.filter((a) => a.published).length,
    [mediaAlbums]
  );

  const inquiryCounts = useMemo(() => {
    return {
      total: dashInquiries.length,
      new: dashInquiries.filter((i) => i.status === 'new').length,
      inReview: dashInquiries.filter((i) => i.status === 'in_review').length,
      answered: dashInquiries.filter((i) => i.status === 'answered').length,
    };
  }, [dashInquiries]);

  const handleSignIn = async () => {
    setBanner(null);
    setBusy(true);
    try {
      await signInWithGoogle();
    } catch (err) {
      notify('error', `Sign-in failed: ${err instanceof Error ? err.message : String(err)}`);
    } finally {
      setBusy(false);
    }
  };

  /* ---------------- Handlers: Pages & Copy ---------------- */
  const handleSavePagesAndCopy = async () => {
    setBusy(true);
    setBanner(null);
    try {
      if (isFullAdmin) {
        await saveSiteConfig(configDraft);
      }
      if (canEditContent) {
        await saveContentSection('hero', {
          heading: heroDraft.heading,
          subheading: heroDraft.subheading,
          status: heroDraft.status,
        });
        await saveContentSection('about', {
          heading: aboutDraft.heading,
          body: aboutDraft.body,
          status: aboutDraft.status,
        });
        await saveContentSection('cadetHouses', {
          heading: 'Cadet Houses',
          status: 'published',
          items: housesDraft,
        });
        await saveContentSection('dailySchedule', {
          heading: 'Typical Daily Schedule (Illustrative)',
          status: 'published',
          items: scheduleDraft,
        });
        await saveContentSection('leadershipAwards', {
          heading: 'Cadet Rewards & Leadership',
          status: 'published',
          items: recognitionDraft,
        });
      }
      notify('success', 'Pages, operational status, social URLs, Cadet Houses, Schedule, and Rewards saved to Firestore.');
    } catch (err) {
      notify('error', err instanceof Error ? err.message : 'Failed to save changes.');
    } finally {
      setBusy(false);
    }
  };

  /* ---------------- Handlers: Admissions ---------------- */
  const handleSelectCycle = (id: string) => {
    setEditingCycleId(id);
    const found = admissionCyclesList.find((c) => c.id === id);
    if (found) setCycleDraft(found);
  };

  const handleCreateCycleDraft = () => {
    const slug = newCycleSlug
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9_-]+/g, '-')
      .replace(/^-|-$/g, '');
    if (!slug) {
      notify('error', 'Enter a cycle ID (e.g. batch-66-2028) before creating.');
      return;
    }
    setEditingCycleId(slug);
    setCycleDraft({
      ...DEFAULT_ADMISSION_CYCLE,
      id: slug,
      cycleName: `New Cycle (${slug})`,
      applicationStatus: 'UPCOMING',
      isActive: false,
    });
    setNewCycleSlug('');
    notify('success', `Prepared new cycle draft "${slug}". Edit fields below and click Save.`);
  };

  const handleSaveCycle = async () => {
    setBusy(true);
    setBanner(null);
    try {
      await saveAdmissionCycle(cycleDraft, editingCycleId);
      notify('success', `Admission cycle "${editingCycleId}" saved to Firestore.`);
    } catch (err) {
      notify('error', err instanceof Error ? err.message : 'Failed to save admission cycle.');
    } finally {
      setBusy(false);
    }
  };

  const handleActivateCycle = async () => {
    if (!window.confirm(`Make "${cycleDraft.cycleName}" the live active cycle on the public website?`)) return;
    setBusy(true);
    try {
      await setActiveCycle(cycleDraft);
      setEditingCycleId('current');
      notify('success', `"${cycleDraft.cycleName}" is now active on the public site.`);
    } catch (err) {
      notify('error', err instanceof Error ? err.message : 'Failed to activate cycle.');
    } finally {
      setBusy(false);
    }
  };

  const toggleDomicile = (dom: DomicileOption) => {
    const current = cycleDraft.eligibilityRules.designatedDomiciles;
    const next = current.includes(dom) ? current.filter((d) => d !== dom) : [...current, dom];
    setCycleDraft({
      ...cycleDraft,
      eligibilityRules: { ...cycleDraft.eligibilityRules, designatedDomiciles: next },
    });
  };

  const updatePetItem = (idx: number, patch: Partial<PetStandardItem>) => {
    const next = cycleDraft.petStandards.map((item, i) => (i === idx ? { ...item, ...patch } : item));
    setCycleDraft({ ...cycleDraft, petStandards: next });
  };

  /* ---------------- Handlers: Albums ---------------- */
  const handleCreateAlbum = async () => {
    if (!newAlbumTitle.trim()) {
      notify('error', 'Please enter an album title.');
      return;
    }
    const slug = `${newAlbumTitle
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '')}-${Date.now().toString(36).slice(-4)}`;
    setBusy(true);
    try {
      await saveMediaAlbum(
        {
          id: slug,
          title: newAlbumTitle.trim(),
          category: newAlbumCategory,
          description: newAlbumDesc.trim(),
          batchId: newAlbumBatchId.trim(),
          eventDate: newAlbumDate.trim(),
          coverUrl: newAlbumCoverUrl.trim(),
          coverStoragePath: newAlbumCoverStoragePath,
          isIllustrative: false,
          published: true,
          sortOrder: mediaAlbums.length + 1,
        },
        true
      );
      setNewAlbumTitle('');
      setNewAlbumBatchId('');
      setNewAlbumDesc('');
      setNewAlbumDate('');
      setNewAlbumCoverUrl('');
      setNewAlbumCoverStoragePath('');
      setSelectedAlbumId(slug);
      notify('success', 'Album created in Firestore.');
    } catch (err) {
      notify('error', err instanceof Error ? err.message : 'Failed to create album.');
    } finally {
      setBusy(false);
    }
  };

  const handleDeleteAlbum = async (album: MediaAlbum) => {
    if (!window.confirm(`Permanently delete album "${album.title}" and all items inside it?`)) return;
    setBusy(true);
    try {
      await deleteMediaAlbum(album.id, album.coverStoragePath);
      if (selectedAlbumId === album.id) setSelectedAlbumId('');
      notify('success', `Deleted album "${album.title}".`);
    } catch (err) {
      notify('error', err instanceof Error ? err.message : 'Failed to delete album.');
    } finally {
      setBusy(false);
    }
  };

  /* ---------------- Handlers: Media Manager ---------------- */
  const resetMediaForm = () => {
    setEditingItemId(null);
    setItemType('photo');
    setItemTitle('');
    setItemCaption('');
    setItemAlt('');
    setItemDateLabel('');
    setItemUrl('');
    setItemPosterUrl('');
    setItemYouTubeInput('');
    setItemStoragePath('');
    setItemFeatured(false);
    setItemPublished(true);
    setItemSortOrder(albumItems.length + 1);
  };

  const handleEditMediaItem = (item: MediaGalleryItem) => {
    setEditingItemId(item.id);
    setItemType(item.type);
    setItemTitle(item.title);
    setItemCaption(item.caption);
    setItemAlt(item.alt);
    setItemDateLabel(item.dateLabel ?? '');
    setItemUrl(item.url);
    setItemPosterUrl(item.posterUrl ?? '');
    setItemYouTubeInput(item.youtubeId ?? '');
    setItemStoragePath(item.storagePath ?? '');
    setItemFeatured(Boolean(item.featured));
    setItemPublished(item.published ?? true);
    setItemSortOrder(item.sortOrder ?? 1);
  };

  const handleSaveMediaItem = async () => {
    if (!selectedAlbum) return;
    if (!itemTitle.trim()) {
      notify('error', 'Please enter a title for the media item.');
      return;
    }
    const ytId = itemType === 'video' ? extractYouTubeId(itemYouTubeInput) : '';
    const safeItemUrl = sanitizeUrl(itemUrl) || (itemUrl.startsWith('/assets/') ? itemUrl.trim() : '');
    if (itemType === 'photo' && !safeItemUrl) {
      notify('error', 'Upload an image or provide a valid HTTPS / /assets/ URL.');
      return;
    }
    if (itemType === 'video' && !ytId && !safeItemUrl) {
      notify('error', 'Enter a YouTube URL/ID or upload/link an MP4 URL.');
      return;
    }
    setBusy(true);
    try {
      const payload: MediaGalleryItem = {
        id: editingItemId ?? `item-${Date.now().toString(36)}`,
        type: itemType,
        title: itemTitle.trim(),
        caption: itemCaption.trim(),
        alt: itemAlt.trim() || itemTitle.trim(),
        url: safeItemUrl,
        posterUrl: sanitizeUrl(itemPosterUrl) || (itemPosterUrl.startsWith('/assets/') ? itemPosterUrl.trim() : ''),
        storagePath: itemStoragePath,
        youtubeId: ytId,
        dateLabel: itemDateLabel.trim(),
        featured: itemFeatured,
        published: itemPublished,
        isIllustrative: false,
        sortOrder: Number.isFinite(itemSortOrder) ? itemSortOrder : albumItems.length + 1,
      };
      await saveMediaItem(selectedAlbum.id, payload, !editingItemId);
      const updated = await loadAlbumItems(selectedAlbum.id);
      setAlbumItems(updated);
      resetMediaForm();
      notify('success', editingItemId ? 'Media item updated.' : 'Media item added to album.');
    } catch (err) {
      notify('error', err instanceof Error ? err.message : 'Failed to save media item.');
    } finally {
      setBusy(false);
    }
  };

  /* ---------------- Handlers: Documents ---------------- */
  const resetDocForm = () => {
    setDocEditingId(null);
    setDocTitle('');
    setDocSectionId('advertisements');
    setDocCategory('Admission Advertisements');
    setDocDesc('');
    setDocHref('');
    setDocStoragePath('');
    setDocFileSize('');
    setDocPublished(true);
  };

  const handleSaveDoc = async () => {
    if (!docTitle.trim()) {
      notify('error', 'Document title is required.');
      return;
    }
    const cleanHref = docHref.trim();
    if (cleanHref && !sanitizeUrl(cleanHref) && !cleanHref.startsWith('/assets/')) {
      notify('error', 'Document URL must be HTTPS (or an internal /assets/ path).');
      return;
    }
    setBusy(true);
    try {
      const payload: DocumentAssetItem = {
        id: docEditingId ?? `doc-${Date.now().toString(36)}`,
        title: docTitle.trim(),
        sectionId: docSectionId,
        category: docCategory.trim() || 'Official Document',
        description: docDesc.trim(),
        href: cleanHref,
        storagePath: docStoragePath,
        fileSize: docFileSize,
        published: docPublished,
      };
      await saveDocument(payload, !docEditingId);
      resetDocForm();
      notify('success', docEditingId ? 'Document updated in Firestore.' : 'Document published to Firestore.');
    } catch (err) {
      notify('error', err instanceof Error ? err.message : 'Failed to save document.');
    } finally {
      setBusy(false);
    }
  };

  /* ---------------- Auth Guards ---------------- */
  if (!authReady) {
    return (
      <section className="py-section-lg max-w-4xl mx-auto px-4 text-center font-body text-slate-600">
        Checking administrator authentication…
      </section>
    );
  }

  if (!user) {
    return (
      <div className="page-enter">
        <Breadcrumb items={[{ label: 'Home', to: '/' }, { label: 'Admin CMS' }]} onNavigate={onNavigate} />
        <section className="py-section-lg max-w-xl mx-auto px-4">
          <div className="bg-white border border-light-outline-variant rounded-md p-gutter-xl shadow-sm flex flex-col gap-gutter-md text-center items-center">
            <span className="material-symbols-outlined text-5xl text-[#0B2D63]" aria-hidden="true">
              admin_panel_settings
            </span>
            <h1 className="font-headline text-headline-md text-[#0B2D63]">
              PMA Website Administration
            </h1>
            <p className="font-body text-body-md text-slate-600">
              Sign in with an authorized Google staff account to manage pages, media albums,
              admission cycles, documents, enquiries, staff roles, and audit logs.
            </p>
            <button
              type="button"
              disabled={busy}
              onClick={handleSignIn}
              className="px-6 py-3 bg-[#0B2D63] hover:bg-[#071E44] text-white font-label text-label-lg rounded-sm transition-colors cursor-pointer disabled:opacity-60"
            >
              Sign in with Google
            </button>
            {banner && (
              <p className="font-body text-xs text-rose-700 bg-rose-50 border border-rose-200 rounded-sm p-3 w-full text-left">
                {banner.message}
              </p>
            )}
          </div>
        </section>
      </div>
    );
  }

  if (!isAdmin) {
    return (
      <div className="page-enter">
        <Breadcrumb items={[{ label: 'Home', to: '/' }, { label: 'Admin CMS' }]} onNavigate={onNavigate} />
        <section className="py-section-lg max-w-xl mx-auto px-4">
          <div className="bg-white border border-rose-300 rounded-md p-gutter-xl flex flex-col gap-gutter-md text-center items-center">
            <span className="material-symbols-outlined text-5xl text-cta-crimson" aria-hidden="true">
              gpp_bad
            </span>
            <h1 className="font-headline text-headline-md text-slate-900">Access Restricted</h1>
            <p className="font-body text-body-sm text-slate-600">
              Signed in as <strong>{user.email}</strong>. This account is not assigned an active
              staff role in <code>admins</code>. Primary super admin:{' '}
              <span className="font-mono">{BOOTSTRAPPED_ADMIN_EMAIL}</span>.
            </p>
            <button
              type="button"
              onClick={() => signOutAdmin()}
              className="px-5 py-2 border border-slate-300 text-slate-700 hover:bg-slate-50 font-label text-label-md rounded-sm cursor-pointer"
            >
              Sign Out
            </button>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="page-enter bg-light-surface min-h-screen">
      <Breadcrumb items={[{ label: 'Home', to: '/' }, { label: 'Admin CMS' }]} onNavigate={onNavigate} />

      <section className="py-gutter-xl max-w-7xl mx-auto px-4 sm:px-6 lg:px-page-margin flex flex-col gap-gutter-lg">
        {/* Top Bar */}
        <div className="bg-[#0B2D63] text-white rounded-md p-gutter-lg flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="font-headline text-headline-md text-white">PMA Admin CMS</h1>
              <span className="font-mono text-[11px] uppercase px-2 py-0.5 rounded-sm bg-academy-gold text-[#0B2D63] font-bold">
                Role: {userRole}
              </span>
            </div>
            <p className="font-body text-xs text-white/80 mt-0.5">
              Signed in as <span className="font-mono">{user.email}</span> · Database-backed with
              Firestore RBAC &amp; audit logging.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => onNavigate('/')}
              className="px-3.5 py-2 border border-white/30 text-white hover:bg-white/10 font-label text-xs rounded-sm cursor-pointer"
            >
              View Live Site
            </button>
            <button
              type="button"
              onClick={() => signOutAdmin()}
              className="px-3.5 py-2 bg-cta-crimson hover:bg-cta-crimson-hover text-white font-label text-xs rounded-sm cursor-pointer"
            >
              Sign Out
            </button>
          </div>
        </div>

        {/* Feedback Banner */}
        {banner && (
          <div
            role="status"
            className={`rounded-sm p-4 border text-sm font-body ${
              banner.kind === 'success'
                ? 'bg-emerald-50 border-emerald-400 text-emerald-950'
                : 'bg-rose-50 border-rose-400 text-rose-950'
            }`}
          >
            {banner.message}
          </div>
        )}

        {/* 9-Section Navigation Tabs */}
        <div className="flex flex-wrap gap-1.5 border-b border-light-outline-variant pb-3">
          {NAV_TABS.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              className={`px-3.5 py-2 rounded-sm font-label text-xs border cursor-pointer transition-colors ${
                tab === t.id
                  ? 'bg-[#0B2D63] text-white border-[#0B2D63]'
                  : 'bg-white text-[#0B2D63] border-light-outline-variant hover:border-[#0B2D63]'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* 1. DASHBOARD */}
        {tab === 'dashboard' && (
          <div className="flex flex-col gap-gutter-lg">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-white border border-light-outline-variant rounded-md p-5 flex flex-col gap-1">
                <span className="font-mono text-xs text-slate-500 uppercase">Published Albums</span>
                <span className="font-headline text-display-md text-[#0B2D63] tabular-nums">
                  {publishedAlbumsCount} / {mediaAlbums.length}
                </span>
                <span className="text-xs text-slate-600">{totalMediaCount} total items indexed</span>
              </div>
              <div className="bg-white border border-light-outline-variant rounded-md p-5 flex flex-col gap-1">
                <span className="font-mono text-xs text-slate-500 uppercase">Cloud Documents</span>
                <span className="font-headline text-display-md text-[#0B2D63] tabular-nums">
                  {documents.length}
                </span>
                <span className="text-xs text-slate-600">
                  {documents.filter((d) => d.published).length} published on Downloads
                </span>
              </div>
              <div className="bg-white border border-light-outline-variant rounded-md p-5 flex flex-col gap-1">
                <span className="font-mono text-xs text-slate-500 uppercase">Enquiries Queue</span>
                <span className="font-headline text-display-md text-[#0B2D63] tabular-nums">
                  {canEditAdmissions ? inquiryCounts.total : '—'}
                </span>
                <span className="text-xs text-slate-600">
                  {canEditAdmissions
                    ? `${inquiryCounts.new} new · ${inquiryCounts.inReview} in review`
                    : 'Admissions role required'}
                </span>
              </div>
              <div className="bg-white border border-light-outline-variant rounded-md p-5 flex flex-col gap-1">
                <span className="font-mono text-xs text-slate-500 uppercase">Active Intake</span>
                <span className="font-headline text-title-lg text-[#0B2D63]">
                  {admissionCycle.applicationStatus}
                </span>
                <span className="text-xs text-slate-600 truncate">{admissionCycle.cycleName}</span>
              </div>
            </div>

            <div className="bg-amber-50 border-l-4 border-amber-600 rounded-sm p-4 text-xs text-amber-950 font-body">
              <strong>Storage &amp; Integration Status Note:</strong> Firebase Storage bucket
              (<code>ecstatic-dogfish-tcf5x.firebasestorage.app</code>) previously returned HTTP 404
              during audit — direct file uploads may fail until enabled in Firebase Console. All
              upload forms support verified HTTPS URL fallback. Automated email delivery and App
              Check require external setup.
            </div>

            {isFullAdmin && (
              <div className="bg-white border border-light-outline-variant rounded-md p-5 flex flex-col gap-3">
                <div className="flex items-center justify-between">
                  <h2 className="font-headline text-title-md text-[#0B2D63]">Recent Audit Activity</h2>
                  <button
                    type="button"
                    onClick={() => setTab('audit')}
                    className="text-xs text-light-secondary hover:underline font-label cursor-pointer"
                  >
                    View Full Log →
                  </button>
                </div>
                {dashLogs.length === 0 ? (
                  <p className="text-xs text-slate-500">No audit entries recorded yet.</p>
                ) : (
                  <ul className="divide-y divide-slate-200 text-xs">
                    {dashLogs.map((l) => (
                      <li key={l.id} className="py-2 flex flex-wrap justify-between gap-2">
                        <span>
                          <strong className="font-mono text-[#0B2D63]">{l.action}</strong> — {l.summary}
                        </span>
                        <span className="text-slate-500 font-mono">{l.actorEmail}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            )}

            <div className="text-xs text-slate-500 font-mono">
              Cloud sources active: siteConfig={String(isUsingCloudData.siteConfig)} · admissionCycle=
              {String(isUsingCloudData.admissionCycle)} · mediaAlbums={String(isUsingCloudData.mediaAlbums)} ·
              documents={String(isUsingCloudData.documents)}
            </div>
          </div>
        )}

        {/* 2. PAGES & COPY */}
        {tab === 'pages' && (
          <div className="bg-white border border-light-outline-variant rounded-md p-gutter-xl flex flex-col gap-gutter-lg">
            <h2 className="font-headline text-title-lg text-[#0B2D63] border-b border-slate-200 pb-2">
              Pages, Operational Status, Contact, Social Links &amp; Cadet Life Copy
            </h2>

            {isFullAdmin && (
              <>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
                  <div className="flex flex-col gap-1">
                    <label className="font-label text-xs text-slate-700">Operational Status Label</label>
                    <input
                      type="text"
                      value={configDraft.operationalStatusLabel}
                      onChange={(e) =>
                        setConfigDraft({ ...configDraft, operationalStatusLabel: e.target.value })
                      }
                      className="border border-slate-300 rounded-sm px-3 py-2 text-sm"
                    />
                  </div>
                  <div className="flex flex-col gap-1">
                    <label className="font-label text-xs text-slate-700">Operational State</label>
                    <select
                      value={configDraft.operationalStatusState}
                      onChange={(e) =>
                        setConfigDraft({
                          ...configDraft,
                          operationalStatusState: e.target.value as OperationalState,
                        })
                      }
                      className="border border-slate-300 rounded-sm px-3 py-2 text-sm bg-white"
                    >
                      <option value="open">Open</option>
                      <option value="limited">Limited</option>
                      <option value="closed">Closed</option>
                      <option value="maintenance">Maintenance</option>
                    </select>
                  </div>
                  <div className="flex flex-col gap-1">
                    <label className="font-label text-xs text-slate-700">Address Line 1</label>
                    <input
                      type="text"
                      value={configDraft.addressLine1}
                      onChange={(e) =>
                        setConfigDraft({ ...configDraft, addressLine1: e.target.value })
                      }
                      className="border border-slate-300 rounded-sm px-3 py-2 text-sm"
                    />
                  </div>
                  <div className="flex flex-col gap-1">
                    <label className="font-label text-xs text-slate-700">Address Line 2</label>
                    <input
                      type="text"
                      value={configDraft.addressLine2}
                      onChange={(e) =>
                        setConfigDraft({ ...configDraft, addressLine2: e.target.value })
                      }
                      className="border border-slate-300 rounded-sm px-3 py-2 text-sm"
                    />
                  </div>
                  <div className="flex flex-col gap-1">
                    <label className="font-label text-xs text-slate-700">Phone</label>
                    <input
                      type="text"
                      value={configDraft.phone}
                      onChange={(e) => setConfigDraft({ ...configDraft, phone: e.target.value })}
                      className="border border-slate-300 rounded-sm px-3 py-2 text-sm"
                    />
                  </div>
                  <div className="flex flex-col gap-1">
                    <label className="font-label text-xs text-slate-700">Email</label>
                    <input
                      type="email"
                      value={configDraft.email}
                      onChange={(e) => setConfigDraft({ ...configDraft, email: e.target.value })}
                      className="border border-slate-300 rounded-sm px-3 py-2 text-sm"
                    />
                  </div>
                </div>

                <div className="border-t border-slate-200 pt-4 grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
                  <h3 className="md:col-span-2 font-headline text-title-md text-[#0B2D63]">
                    Official Social Channels (All 5 appear in footer) &amp; Map
                  </h3>
                  {[
                    { key: 'youtubeUrl' as const, label: 'YouTube URL' },
                    { key: 'facebookUrl' as const, label: 'Facebook URL' },
                    { key: 'instagramUrl' as const, label: 'Instagram URL' },
                    { key: 'xUrl' as const, label: 'X / Twitter URL' },
                    { key: 'tiktokUrl' as const, label: 'TikTok URL' },
                    { key: 'mapUrl' as const, label: 'Google Maps Place URL' },
                    { key: 'mapEmbedUrl' as const, label: 'Google Maps Embed URL' },
                  ].map((f) => (
                    <div key={f.key} className="flex flex-col gap-1">
                      <label className="font-label text-xs text-slate-700">{f.label}</label>
                      <input
                        type="url"
                        value={configDraft[f.key]}
                        onChange={(e) =>
                          setConfigDraft({ ...configDraft, [f.key]: e.target.value })
                        }
                        className="border border-slate-300 rounded-sm px-3 py-2 text-sm"
                      />
                    </div>
                  ))}
                </div>
              </>
            )}

            {canEditContent && (
              <>
                <div className="border-t border-slate-200 pt-4 grid grid-cols-1 gap-gutter-md">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-headline text-title-md text-[#0B2D63]">Homepage Hero Copy</h3>
                    <select
                      value={heroDraft.status}
                      onChange={(e) =>
                        setHeroDraft({ ...heroDraft, status: e.target.value as ContentStatus })
                      }
                      className="border border-slate-300 rounded-sm px-2 py-1 text-xs bg-white"
                    >
                      <option value="published">published</option>
                      <option value="draft">draft</option>
                      <option value="archived">archived</option>
                    </select>
                  </div>
                  <input
                    type="text"
                    value={heroDraft.heading}
                    onChange={(e) => setHeroDraft({ ...heroDraft, heading: e.target.value })}
                    className="border border-slate-300 rounded-sm px-3 py-2 text-sm"
                  />
                  <textarea
                    rows={2}
                    value={heroDraft.subheading}
                    onChange={(e) => setHeroDraft({ ...heroDraft, subheading: e.target.value })}
                    className="border border-slate-300 rounded-sm px-3 py-2 text-sm"
                  />

                  <div className="flex flex-wrap items-center justify-between gap-2 pt-2">
                    <h3 className="font-headline text-title-md text-[#0B2D63]">About Summary</h3>
                    <select
                      value={aboutDraft.status}
                      onChange={(e) =>
                        setAboutDraft({ ...aboutDraft, status: e.target.value as ContentStatus })
                      }
                      className="border border-slate-300 rounded-sm px-2 py-1 text-xs bg-white"
                    >
                      <option value="published">published</option>
                      <option value="draft">draft</option>
                      <option value="archived">archived</option>
                    </select>
                  </div>
                  <input
                    type="text"
                    value={aboutDraft.heading}
                    onChange={(e) => setAboutDraft({ ...aboutDraft, heading: e.target.value })}
                    className="border border-slate-300 rounded-sm px-3 py-2 text-sm"
                  />
                  <textarea
                    rows={3}
                    value={aboutDraft.body}
                    onChange={(e) => setAboutDraft({ ...aboutDraft, body: e.target.value })}
                    className="border border-slate-300 rounded-sm px-3 py-2 text-sm"
                  />
                </div>

                {/* Cadet Houses */}
                <div className="border-t border-slate-200 pt-4 flex flex-col gap-3">
                  <div className="flex items-center justify-between">
                    <h3 className="font-headline text-title-md text-[#0B2D63]">
                      Cadet Houses ({housesDraft.length})
                    </h3>
                    <button
                      type="button"
                      onClick={() =>
                        setHousesDraft([
                          ...housesDraft,
                          { name: 'New House', status: 'Residential Division', note: '' },
                        ])
                      }
                      className="px-3 py-1 bg-[#0B2D63] text-white text-xs rounded-sm cursor-pointer"
                    >
                      + Add House
                    </button>
                  </div>
                  {housesDraft.map((h, i) => (
                    <div key={`${i}-${h.name}`} className="grid grid-cols-1 sm:grid-cols-12 gap-2 p-2 bg-slate-50 rounded-sm border border-slate-200">
                      <input
                        className="sm:col-span-3 border border-slate-300 rounded-sm px-2.5 py-1.5 text-sm bg-white"
                        value={h.name}
                        onChange={(e) => {
                          const next = [...housesDraft];
                          next[i] = { ...next[i], name: e.target.value };
                          setHousesDraft(next);
                        }}
                      />
                      <input
                        className="sm:col-span-3 border border-slate-300 rounded-sm px-2.5 py-1.5 text-sm bg-white"
                        value={h.status}
                        onChange={(e) => {
                          const next = [...housesDraft];
                          next[i] = { ...next[i], status: e.target.value };
                          setHousesDraft(next);
                        }}
                      />
                      <input
                        className="sm:col-span-5 border border-slate-300 rounded-sm px-2.5 py-1.5 text-sm bg-white"
                        value={h.note}
                        onChange={(e) => {
                          const next = [...housesDraft];
                          next[i] = { ...next[i], note: e.target.value };
                          setHousesDraft(next);
                        }}
                      />
                      <button
                        type="button"
                        onClick={() => setHousesDraft(housesDraft.filter((_, idx) => idx !== i))}
                        className="sm:col-span-1 text-rose-700 text-xs font-bold cursor-pointer"
                      >
                        Del
                      </button>
                    </div>
                  ))}
                </div>

                {/* Daily Schedule */}
                <div className="border-t border-slate-200 pt-4 flex flex-col gap-3">
                  <div className="flex items-center justify-between">
                    <h3 className="font-headline text-title-md text-[#0B2D63]">
                      Daily Schedule (Illustrative Proposed Timetable)
                    </h3>
                    <button
                      type="button"
                      onClick={() =>
                        setScheduleDraft([
                          ...scheduleDraft,
                          {
                            id: `slot-${Date.now().toString(36)}`,
                            time: '00:00 – 00:00',
                            startTime: '08:00',
                            endTime: '09:00',
                            category: 'Routine',
                            title: 'New Period',
                            description: '',
                            order: scheduleDraft.length + 1,
                          },
                        ])
                      }
                      className="px-3 py-1 bg-[#0B2D63] text-white text-xs rounded-sm cursor-pointer"
                    >
                      + Add Period
                    </button>
                  </div>
                  {scheduleDraft.map((s, i) => (
                    <div key={s.id} className="grid grid-cols-1 sm:grid-cols-12 gap-2 p-2.5 bg-slate-50 rounded-sm border border-slate-200">
                      <input
                        className="sm:col-span-2 border border-slate-300 rounded-sm px-2 py-1.5 text-xs bg-white font-mono"
                        placeholder="Start"
                        value={s.startTime ?? ''}
                        onChange={(e) => {
                          const next = [...scheduleDraft];
                          next[i] = { ...next[i], startTime: e.target.value };
                          setScheduleDraft(next);
                        }}
                      />
                      <input
                        className="sm:col-span-2 border border-slate-300 rounded-sm px-2 py-1.5 text-xs bg-white font-mono"
                        placeholder="End"
                        value={s.endTime ?? ''}
                        onChange={(e) => {
                          const next = [...scheduleDraft];
                          next[i] = { ...next[i], endTime: e.target.value };
                          setScheduleDraft(next);
                        }}
                      />
                      <select
                        className="sm:col-span-2 border border-slate-300 rounded-sm px-2 py-1.5 text-xs bg-white"
                        value={s.category ?? 'Routine'}
                        onChange={(e) => {
                          const next = [...scheduleDraft];
                          next[i] = { ...next[i], category: e.target.value as ScheduleCategory };
                          setScheduleDraft(next);
                        }}
                      >
                        {SCHEDULE_CATEGORIES.map((cat) => (
                          <option key={cat} value={cat}>
                            {cat}
                          </option>
                        ))}
                      </select>
                      <input
                        className="sm:col-span-3 border border-slate-300 rounded-sm px-2 py-1.5 text-xs bg-white"
                        placeholder="Title"
                        value={s.title}
                        onChange={(e) => {
                          const next = [...scheduleDraft];
                          next[i] = { ...next[i], title: e.target.value };
                          setScheduleDraft(next);
                        }}
                      />
                      <input
                        type="number"
                        className="sm:col-span-2 border border-slate-300 rounded-sm px-2 py-1.5 text-xs bg-white"
                        placeholder="Order"
                        value={s.order ?? i + 1}
                        onChange={(e) => {
                          const next = [...scheduleDraft];
                          next[i] = { ...next[i], order: Number(e.target.value) };
                          setScheduleDraft(next);
                        }}
                      />
                      <button
                        type="button"
                        onClick={() => setScheduleDraft(scheduleDraft.filter((_, idx) => idx !== i))}
                        className="sm:col-span-1 text-rose-700 text-xs font-bold cursor-pointer"
                      >
                        Del
                      </button>
                      <input
                        className="sm:col-span-12 border border-slate-300 rounded-sm px-2 py-1.5 text-xs bg-white"
                        placeholder="Description"
                        value={s.description}
                        onChange={(e) => {
                          const next = [...scheduleDraft];
                          next[i] = { ...next[i], description: e.target.value };
                          setScheduleDraft(next);
                        }}
                      />
                    </div>
                  ))}
                </div>

                {/* Cadet Rewards & Leadership */}
                <div className="border-t border-slate-200 pt-4 flex flex-col gap-3">
                  <div className="flex items-center justify-between">
                    <h3 className="font-headline text-title-md text-[#0B2D63]">
                      Cadet Rewards &amp; Leadership Cards
                    </h3>
                    <button
                      type="button"
                      onClick={() =>
                        setRecognitionDraft([
                          ...recognitionDraft,
                          {
                            id: `rec-${Date.now().toString(36)}`,
                            category: 'awards',
                            kicker: 'AWARD · EDITABLE',
                            title: 'New Recognition',
                            desc: '',
                          },
                        ])
                      }
                      className="px-3 py-1 bg-[#0B2D63] text-white text-xs rounded-sm cursor-pointer"
                    >
                      + Add Card
                    </button>
                  </div>
                  {recognitionDraft.map((r, i) => (
                    <div key={r.id} className="grid grid-cols-1 sm:grid-cols-12 gap-2 p-2.5 bg-slate-50 rounded-sm border border-slate-200">
                      <select
                        className="sm:col-span-2 border border-slate-300 rounded-sm px-2 py-1.5 text-xs bg-white"
                        value={r.category}
                        onChange={(e) => {
                          const next = [...recognitionDraft];
                          next[i] = { ...next[i], category: e.target.value as 'leadership' | 'awards' };
                          setRecognitionDraft(next);
                        }}
                      >
                        <option value="leadership">leadership</option>
                        <option value="awards">awards</option>
                      </select>
                      <input
                        className="sm:col-span-3 border border-slate-300 rounded-sm px-2 py-1.5 text-xs bg-white"
                        value={r.kicker}
                        onChange={(e) => {
                          const next = [...recognitionDraft];
                          next[i] = { ...next[i], kicker: e.target.value };
                          setRecognitionDraft(next);
                        }}
                      />
                      <input
                        className="sm:col-span-6 border border-slate-300 rounded-sm px-2 py-1.5 text-xs bg-white"
                        value={r.title}
                        onChange={(e) => {
                          const next = [...recognitionDraft];
                          next[i] = { ...next[i], title: e.target.value };
                          setRecognitionDraft(next);
                        }}
                      />
                      <button
                        type="button"
                        onClick={() => setRecognitionDraft(recognitionDraft.filter((_, idx) => idx !== i))}
                        className="sm:col-span-1 text-rose-700 text-xs font-bold cursor-pointer"
                      >
                        Del
                      </button>
                      <input
                        className="sm:col-span-12 border border-slate-300 rounded-sm px-2 py-1.5 text-xs bg-white"
                        value={r.desc}
                        onChange={(e) => {
                          const next = [...recognitionDraft];
                          next[i] = { ...next[i], desc: e.target.value };
                          setRecognitionDraft(next);
                        }}
                      />
                    </div>
                  ))}
                </div>
              </>
            )}

            <div>
              <button
                type="button"
                disabled={busy || (!isFullAdmin && !canEditContent)}
                onClick={() => void handleSavePagesAndCopy()}
                className="px-6 py-2.5 bg-cta-crimson hover:bg-cta-crimson-hover text-white font-label text-label-md rounded-sm cursor-pointer disabled:opacity-50"
              >
                {busy ? 'Saving…' : 'Save Pages & Copy'}
              </button>
            </div>
          </div>
        )}

        {/* 3. MEDIA MANAGER */}
        {tab === 'media' && (
          <div className="bg-white border border-light-outline-variant rounded-md p-gutter-xl flex flex-col gap-gutter-lg">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-3">
              <div>
                <h2 className="font-headline text-title-lg text-[#0B2D63]">Media Manager</h2>
                <p className="font-body text-xs text-slate-600">
                  Upload photos/videos with progress tracking or provide verified HTTPS / <code>/assets/</code> URLs.
                </p>
              </div>
              <select
                value={selectedAlbumId}
                onChange={(e) => {
                  setSelectedAlbumId(e.target.value);
                  resetMediaForm();
                }}
                className="border border-slate-300 rounded-sm px-3 py-2 text-sm bg-white"
              >
                {mediaAlbums.map((a) => (
                  <option key={a.id} value={a.id}>
                    {a.title} ({a.photoCount}p / {a.videoCount}v)
                  </option>
                ))}
              </select>
            </div>

            {selectedAlbum && canEditContent && (
              <div className="bg-slate-50 border border-slate-200 rounded-sm p-4 flex flex-col gap-3">
                <h3 className="font-headline text-title-md text-[#0B2D63]">
                  {editingItemId ? `Editing Item: ${editingItemId}` : `Add Media to "${selectedAlbum.title}"`}
                </h3>

                <UploadProgressControl
                  label={itemType === 'video' ? 'Upload MP4 Video (≤200 MB)' : 'Upload Image (≤10 MB)'}
                  folder={`media/${selectedAlbum.id}`}
                  accept={itemType === 'video' ? 'video/mp4' : 'image/*'}
                  category={itemType === 'video' ? 'video' : 'image'}
                  onUploaded={(res) => {
                    setItemUrl(res.downloadUrl);
                    setItemStoragePath(res.storagePath);
                    notify('success', `Upload ready (${res.fileSizeLabel}). Click Save Media Item.`);
                  }}
                />

                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  <select
                    value={itemType}
                    onChange={(e) => setItemType(e.target.value as 'photo' | 'video')}
                    className="border border-slate-300 rounded-sm px-3 py-2 text-sm bg-white"
                  >
                    <option value="photo">Photo</option>
                    <option value="video">Video</option>
                  </select>
                  <input
                    type="text"
                    placeholder="Title *"
                    value={itemTitle}
                    onChange={(e) => setItemTitle(e.target.value)}
                    className="border border-slate-300 rounded-sm px-3 py-2 text-sm bg-white md:col-span-2"
                  />
                  <input
                    type="text"
                    placeholder="Image / Video URL (HTTPS or /assets/...)"
                    value={itemUrl}
                    onChange={(e) => setItemUrl(e.target.value)}
                    className="border border-slate-300 rounded-sm px-3 py-2 text-sm bg-white md:col-span-2"
                  />
                  <input
                    type="text"
                    placeholder="Date Label (e.g. Oct 2026)"
                    value={itemDateLabel}
                    onChange={(e) => setItemDateLabel(e.target.value)}
                    className="border border-slate-300 rounded-sm px-3 py-2 text-sm bg-white"
                  />
                  {itemType === 'video' && (
                    <>
                      <input
                        type="text"
                        placeholder="YouTube URL or Video ID (optional)"
                        value={itemYouTubeInput}
                        onChange={(e) => setItemYouTubeInput(e.target.value)}
                        className="border border-slate-300 rounded-sm px-3 py-2 text-sm bg-white md:col-span-2"
                      />
                      <input
                        type="text"
                        placeholder="Poster Image URL (optional)"
                        value={itemPosterUrl}
                        onChange={(e) => setItemPosterUrl(e.target.value)}
                        className="border border-slate-300 rounded-sm px-3 py-2 text-sm bg-white"
                      />
                    </>
                  )}
                  <input
                    type="text"
                    placeholder="Alt text (accessibility)"
                    value={itemAlt}
                    onChange={(e) => setItemAlt(e.target.value)}
                    className="border border-slate-300 rounded-sm px-3 py-2 text-sm bg-white md:col-span-2"
                  />
                  <input
                    type="number"
                    placeholder="Sort Order"
                    value={itemSortOrder}
                    onChange={(e) => setItemSortOrder(Number(e.target.value))}
                    className="border border-slate-300 rounded-sm px-3 py-2 text-sm bg-white"
                  />
                  <textarea
                    rows={2}
                    placeholder="Caption / description"
                    value={itemCaption}
                    onChange={(e) => setItemCaption(e.target.value)}
                    className="border border-slate-300 rounded-sm px-3 py-2 text-sm bg-white md:col-span-3"
                  />
                </div>

                <div className="flex flex-wrap items-center gap-4 text-xs font-label">
                  <label className="inline-flex items-center gap-1.5 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={itemFeatured}
                      onChange={(e) => setItemFeatured(e.target.checked)}
                    />
                    Featured item
                  </label>
                  <label className="inline-flex items-center gap-1.5 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={itemPublished}
                      onChange={(e) => setItemPublished(e.target.checked)}
                    />
                    Published
                  </label>
                </div>

                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    disabled={busy}
                    onClick={() => void handleSaveMediaItem()}
                    className="px-5 py-2 bg-cta-crimson hover:bg-cta-crimson-hover text-white text-xs font-label rounded-sm cursor-pointer disabled:opacity-50"
                  >
                    {editingItemId ? 'Update Media Item' : 'Add Item to Album'}
                  </button>
                  {editingItemId && (
                    <button
                      type="button"
                      onClick={resetMediaForm}
                      className="px-4 py-2 border border-slate-300 text-slate-700 text-xs font-label rounded-sm cursor-pointer"
                    >
                      Cancel Edit
                    </button>
                  )}
                </div>
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {albumItems.length === 0 ? (
                <p className="text-sm text-slate-500 col-span-full">No items in this album yet.</p>
              ) : (
                albumItems.map((item) => (
                  <article key={item.id} className="border border-slate-200 rounded-sm overflow-hidden flex flex-col">
                    {item.type === 'photo' && item.url ? (
                      <img src={item.url} alt={item.alt} className="w-full h-36 object-cover bg-slate-100" />
                    ) : (
                      <div className="h-36 bg-[#0B2D63]/10 flex items-center justify-center text-xs font-mono text-[#0B2D63]">
                        VIDEO {item.youtubeId ? `(${item.youtubeId})` : ''}
                      </div>
                    )}
                    <div className="p-3 flex flex-col gap-1 flex-1 justify-between">
                      <div>
                        <h4 className="font-label text-xs font-bold text-[#0B2D63]">{item.title}</h4>
                        <p className="text-[11px] text-slate-600 line-clamp-2">{item.caption}</p>
                        <div className="flex flex-wrap gap-1.5 mt-1 font-mono text-[10px]">
                          <span className="px-1.5 py-0.5 bg-slate-100 rounded-sm">#{item.sortOrder ?? 1}</span>
                          {item.featured && <span className="px-1.5 py-0.5 bg-amber-100 text-amber-900 rounded-sm">featured</span>}
                          {item.published === false && <span className="px-1.5 py-0.5 bg-rose-100 text-rose-900 rounded-sm">hidden</span>}
                        </div>
                      </div>
                      {canEditContent && selectedAlbum && (
                        <div className="flex gap-3 pt-2 border-t border-slate-100 text-xs font-label">
                          <button
                            type="button"
                            onClick={() => handleEditMediaItem(item)}
                            className="text-[#0B2D63] hover:underline cursor-pointer"
                          >
                            Edit
                          </button>
                          <button
                            type="button"
                            onClick={async () => {
                              if (!window.confirm(`Delete "${item.title}"?`)) return;
                              await deleteMediaItem(selectedAlbum.id, item);
                              const updated = await loadAlbumItems(selectedAlbum.id);
                              setAlbumItems(updated);
                              notify('success', `Deleted "${item.title}".`);
                            }}
                            className="text-rose-700 hover:underline cursor-pointer"
                          >
                            Delete
                          </button>
                        </div>
                      )}
                    </div>
                  </article>
                ))
              )}
            </div>
          </div>
        )}

        {/* 4. ALBUMS */}
        {tab === 'albums' && (
          <div className="bg-white border border-light-outline-variant rounded-md p-gutter-xl flex flex-col gap-gutter-lg">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-3">
              <h2 className="font-headline text-title-lg text-[#0B2D63]">Media Albums ({mediaAlbums.length})</h2>
              {canEditContent && (
                <button
                  type="button"
                  disabled={busy}
                  onClick={async () => {
                    if (!window.confirm('Seed verified default PMA albums into Firestore?')) return;
                    setBusy(true);
                    try {
                      await seedInitialAlbums();
                      notify('success', 'Verified default PMA albums seeded to Firestore.');
                    } catch (err) {
                      notify('error', err instanceof Error ? err.message : 'Seeding failed.');
                    } finally {
                      setBusy(false);
                    }
                  }}
                  className="px-3.5 py-2 border border-[#0B2D63] text-[#0B2D63] hover:bg-[#F0F3FF] text-xs font-label rounded-sm cursor-pointer"
                >
                  Seed Verified Default Albums
                </button>
              )}
            </div>

            {canEditContent && (
              <div className="bg-slate-50 border border-slate-200 rounded-sm p-4 flex flex-col gap-3">
                <h3 className="font-headline text-title-md text-[#0B2D63]">Create New Album</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  <input
                    type="text"
                    placeholder="Album Title *"
                    value={newAlbumTitle}
                    onChange={(e) => setNewAlbumTitle(e.target.value)}
                    className="border border-slate-300 rounded-sm px-3 py-2 text-sm bg-white"
                  />
                  <select
                    value={newAlbumCategory}
                    onChange={(e) => setNewAlbumCategory(e.target.value as MediaCategory)}
                    className="border border-slate-300 rounded-sm px-3 py-2 text-sm bg-white"
                  >
                    {MEDIA_CATEGORIES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                  <input
                    type="text"
                    placeholder="Event Date / Batch (optional)"
                    value={newAlbumDate}
                    onChange={(e) => setNewAlbumDate(e.target.value)}
                    className="border border-slate-300 rounded-sm px-3 py-2 text-sm bg-white"
                  />
                  <input
                    type="text"
                    placeholder="Batch ID (optional)"
                    value={newAlbumBatchId}
                    onChange={(e) => setNewAlbumBatchId(e.target.value)}
                    className="border border-slate-300 rounded-sm px-3 py-2 text-sm bg-white"
                  />
                  <input
                    type="text"
                    placeholder="Cover Image URL (HTTPS or /assets/...)"
                    value={newAlbumCoverUrl}
                    onChange={(e) => setNewAlbumCoverUrl(e.target.value)}
                    className="border border-slate-300 rounded-sm px-3 py-2 text-sm bg-white md:col-span-2"
                  />
                  <textarea
                    rows={2}
                    placeholder="Album Description"
                    value={newAlbumDesc}
                    onChange={(e) => setNewAlbumDesc(e.target.value)}
                    className="border border-slate-300 rounded-sm px-3 py-2 text-sm bg-white md:col-span-3"
                  />
                </div>
                <UploadProgressControl
                  label="Upload Album Cover Image"
                  folder="media/covers"
                  accept="image/*"
                  category="image"
                  onUploaded={(res) => {
                    setNewAlbumCoverUrl(res.downloadUrl);
                    setNewAlbumCoverStoragePath(res.storagePath);
                  }}
                />
                <button
                  type="button"
                  disabled={busy}
                  onClick={() => void handleCreateAlbum()}
                  className="self-start px-5 py-2 bg-cta-crimson text-white text-xs font-label rounded-sm cursor-pointer disabled:opacity-50"
                >
                  Create Album
                </button>
              </div>
            )}

            <div className="divide-y divide-slate-200 border border-slate-200 rounded-sm">
              {mediaAlbums.map((album) => (
                <div key={album.id} className="p-4 flex flex-wrap items-center justify-between gap-3">
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-headline text-title-md text-[#0B2D63]">{album.title}</span>
                      <span className="font-mono text-[10px] px-1.5 py-0.5 bg-slate-100 rounded-sm">
                        {album.category}
                      </span>
                      <span
                        className={`font-mono text-[10px] px-1.5 py-0.5 rounded-sm ${
                          album.published ? 'bg-emerald-100 text-emerald-900' : 'bg-amber-100 text-amber-900'
                        }`}
                      >
                        {album.published ? 'published' : 'hidden'}
                      </span>
                    </div>
                    <p className="text-xs text-slate-600 mt-0.5">
                      {album.photoCount} photos · {album.videoCount} videos · order #{album.sortOrder ?? 1}
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedAlbumId(album.id);
                        setTab('media');
                      }}
                      className="px-3 py-1 border border-[#0B2D63] text-[#0B2D63] text-xs font-label rounded-sm cursor-pointer"
                    >
                      Manage Items
                    </button>
                    {canEditContent && (
                      <button
                        type="button"
                        onClick={async () => {
                          await saveMediaAlbum({ ...album, published: !album.published }, false);
                          notify('success', `Album visibility updated.`);
                        }}
                        className="px-3 py-1 border border-slate-300 text-slate-700 text-xs font-label rounded-sm cursor-pointer"
                      >
                        {album.published ? 'Unpublish' : 'Publish'}
                      </button>
                    )}
                    {isFullAdmin && (
                      <button
                        type="button"
                        onClick={() => void handleDeleteAlbum(album)}
                        className="px-3 py-1 text-rose-700 hover:underline text-xs font-label cursor-pointer"
                      >
                        Delete
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 5. ADMISSIONS (Multiple Cycle Switcher + Rules + Prospectus) */}
        {tab === 'admissions' && (
          <div className="bg-white border border-light-outline-variant rounded-md p-gutter-xl flex flex-col gap-gutter-lg">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-3">
              <div>
                <h2 className="font-headline text-title-lg text-[#0B2D63]">Admissions &amp; Cycle Management</h2>
                <p className="text-xs text-slate-600">
                  Switch, create, edit, or activate admission cycles. Live public site reads{' '}
                  <code>admissionCycles/current</code>.
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                <select
                  value={editingCycleId}
                  onChange={(e) => handleSelectCycle(e.target.value)}
                  className="border border-slate-300 rounded-sm px-2.5 py-1.5 text-xs bg-white"
                >
                  {admissionCyclesList.map((c) => (
                    <option key={c.id ?? 'current'} value={c.id ?? 'current'}>
                      {c.id === 'current' ? `[ACTIVE] ${c.cycleName}` : `${c.id}: ${c.cycleName}`}
                    </option>
                  ))}
                </select>
                <input
                  type="text"
                  placeholder="new-cycle-id"
                  value={newCycleSlug}
                  onChange={(e) => setNewCycleSlug(e.target.value)}
                  className="border border-slate-300 rounded-sm px-2.5 py-1.5 text-xs w-36"
                />
                <button
                  type="button"
                  onClick={handleCreateCycleDraft}
                  className="px-3 py-1.5 bg-[#0B2D63] text-white text-xs font-label rounded-sm cursor-pointer"
                >
                  + New Cycle
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
              <div className="flex flex-col gap-1">
                <label className="font-label text-xs text-slate-700">Cycle Name</label>
                <input
                  type="text"
                  value={cycleDraft.cycleName}
                  onChange={(e) => setCycleDraft({ ...cycleDraft, cycleName: e.target.value })}
                  className="border border-slate-300 rounded-sm px-3 py-2 text-sm"
                />
              </div>
              <div className="flex flex-col gap-1">
                <label className="font-label text-xs text-slate-700">Application Status</label>
                <select
                  value={cycleDraft.applicationStatus}
                  onChange={(e) =>
                    setCycleDraft({
                      ...cycleDraft,
                      applicationStatus: e.target.value as ApplicationStatus,
                    })
                  }
                  className="border border-slate-300 rounded-sm px-3 py-2 text-sm bg-white"
                >
                  <option value="OPEN">OPEN</option>
                  <option value="UPCOMING">UPCOMING</option>
                  <option value="CLOSED">CLOSED</option>
                </select>
              </div>
              <div className="flex flex-col gap-1">
                <label className="font-label text-xs text-slate-700">Cadet Batch Label</label>
                <input
                  type="text"
                  value={cycleDraft.cadetBatchLabel}
                  onChange={(e) => setCycleDraft({ ...cycleDraft, cadetBatchLabel: e.target.value })}
                  className="border border-slate-300 rounded-sm px-3 py-2 text-sm"
                />
              </div>
              <div className="flex flex-col gap-1">
                <label className="font-label text-xs text-slate-700">GP-III Batch Label</label>
                <input
                  type="text"
                  value={cycleDraft.gp3BatchLabel}
                  onChange={(e) => setCycleDraft({ ...cycleDraft, gp3BatchLabel: e.target.value })}
                  className="border border-slate-300 rounded-sm px-3 py-2 text-sm"
                />
              </div>
              <div className="flex flex-col gap-1">
                <label className="font-label text-xs text-slate-700">Open Date</label>
                <input
                  type="date"
                  value={cycleDraft.openDate ?? ''}
                  onChange={(e) => setCycleDraft({ ...cycleDraft, openDate: e.target.value })}
                  className="border border-slate-300 rounded-sm px-3 py-2 text-sm"
                />
              </div>
              <div className="flex flex-col gap-1">
                <label className="font-label text-xs text-slate-700">Close Date (Deadline)</label>
                <input
                  type="date"
                  value={cycleDraft.closeDate ?? ''}
                  onChange={(e) => setCycleDraft({ ...cycleDraft, closeDate: e.target.value })}
                  className="border border-slate-300 rounded-sm px-3 py-2 text-sm"
                />
              </div>
              <div className="flex flex-col gap-1">
                <label className="font-label text-xs text-slate-700">NTS Test Date</label>
                <input
                  type="date"
                  value={cycleDraft.testDate ?? ''}
                  onChange={(e) => setCycleDraft({ ...cycleDraft, testDate: e.target.value })}
                  className="border border-slate-300 rounded-sm px-3 py-2 text-sm"
                />
              </div>
              <div className="flex flex-col gap-1">
                <label className="font-label text-xs text-slate-700">Age Cutoff Date</label>
                <input
                  type="date"
                  value={cycleDraft.ageCutoffDate}
                  onChange={(e) => setCycleDraft({ ...cycleDraft, ageCutoffDate: e.target.value })}
                  className="border border-slate-300 rounded-sm px-3 py-2 text-sm"
                />
              </div>
              <div className="flex flex-col gap-1">
                <label className="font-label text-xs text-slate-700">Application Portal URL</label>
                <input
                  type="url"
                  value={cycleDraft.applicationUrl}
                  onChange={(e) => setCycleDraft({ ...cycleDraft, applicationUrl: e.target.value })}
                  className="border border-slate-300 rounded-sm px-3 py-2 text-sm"
                />
              </div>
              <div className="flex flex-col gap-1">
                <label className="font-label text-xs text-slate-700">Admission Ad Poster URL</label>
                <input
                  type="text"
                  value={cycleDraft.admissionAdUrl ?? ''}
                  onChange={(e) => setCycleDraft({ ...cycleDraft, admissionAdUrl: e.target.value })}
                  className="border border-slate-300 rounded-sm px-3 py-2 text-sm"
                />
              </div>
              <div className="flex flex-col gap-1 md:col-span-2">
                <label className="font-label text-xs text-slate-700">Admit / Roll Slip Timing Note</label>
                <input
                  type="text"
                  value={cycleDraft.slipTimingNote ?? ''}
                  onChange={(e) => setCycleDraft({ ...cycleDraft, slipTimingNote: e.target.value })}
                  className="border border-slate-300 rounded-sm px-3 py-2 text-sm"
                />
              </div>
              <div className="flex flex-col gap-1 md:col-span-2">
                <label className="font-label text-xs text-slate-700">PET &amp; Interview Timing Note</label>
                <textarea
                  rows={2}
                  value={cycleDraft.petInterviewNote ?? ''}
                  onChange={(e) => setCycleDraft({ ...cycleDraft, petInterviewNote: e.target.value })}
                  className="border border-slate-300 rounded-sm px-3 py-2 text-sm"
                />
              </div>
            </div>

            {/* NTS Cities */}
            <div className="border-t border-slate-200 pt-4 flex flex-col gap-3">
              <h3 className="font-headline text-title-md text-[#0B2D63]">
                NTS Test Centres ({cycleDraft.ntsCentres.length} Cities)
              </h3>
              <p className="text-xs text-amber-800 bg-amber-50 border border-amber-200 rounded-sm p-2.5">
                Verification note: The uploaded 65th Batch ad poster lists <strong>Rawalpindi</strong>{' '}
                whereas the default list has <strong>Islamabad</strong>. Confirm with PMA before launch.
              </p>
              <div className="flex flex-wrap gap-2">
                {cycleDraft.ntsCentres.map((city) => (
                  <span
                    key={city}
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-sm bg-light-surface-container border border-light-outline-variant text-sm"
                  >
                    <span>{city}</span>
                    <button
                      type="button"
                      onClick={() =>
                        setCycleDraft({
                          ...cycleDraft,
                          ntsCentres: cycleDraft.ntsCentres.filter((c) => c !== city),
                        })
                      }
                      className="text-rose-700 font-bold cursor-pointer"
                    >
                      ×
                    </button>
                  </span>
                ))}
              </div>
              <div className="flex gap-2 max-w-sm">
                <input
                  type="text"
                  placeholder="Add city..."
                  value={newCity}
                  onChange={(e) => setNewCity(e.target.value)}
                  className="flex-1 border border-slate-300 rounded-sm px-3 py-1.5 text-sm"
                />
                <button
                  type="button"
                  onClick={() => {
                    const t = newCity.trim();
                    if (t && !cycleDraft.ntsCentres.includes(t)) {
                      setCycleDraft({ ...cycleDraft, ntsCentres: [...cycleDraft.ntsCentres, t] });
                      setNewCity('');
                    }
                  }}
                  className="px-4 py-1.5 bg-[#0B2D63] text-white rounded-sm text-xs font-label cursor-pointer"
                >
                  Add City
                </button>
              </div>
            </div>

            {/* PET Standards */}
            <div className="border-t border-slate-200 pt-4 flex flex-col gap-2">
              <h3 className="font-headline text-title-md text-[#0B2D63]">PET Fitness Standards</h3>
              {cycleDraft.petStandards.map((item, idx) => (
                <div key={item.id} className="grid grid-cols-1 sm:grid-cols-3 gap-2 p-2 bg-slate-50 rounded-sm border border-slate-200">
                  <input
                    value={item.exercise}
                    onChange={(e) => updatePetItem(idx, { exercise: e.target.value })}
                    className="border border-slate-300 rounded-sm px-2.5 py-1.5 text-sm bg-white"
                  />
                  <input
                    value={item.requirement}
                    onChange={(e) => updatePetItem(idx, { requirement: e.target.value })}
                    className="border border-slate-300 rounded-sm px-2.5 py-1.5 text-sm bg-white"
                  />
                  <input
                    value={item.timeLimit}
                    onChange={(e) => updatePetItem(idx, { timeLimit: e.target.value })}
                    className="border border-slate-300 rounded-sm px-2.5 py-1.5 text-sm bg-white"
                  />
                </div>
              ))}
            </div>

            {/* Eligibility Rules */}
            <div className="border-t border-slate-200 pt-4 flex flex-col gap-3">
              <h3 className="font-headline text-title-md text-[#0B2D63]">Eligibility Checker Rules</h3>
              <label className="inline-flex items-center gap-2 text-sm font-label cursor-pointer">
                <input
                  type="checkbox"
                  checked={cycleDraft.eligibilityRules.cadetAgeRuleConfirmed}
                  onChange={(e) =>
                    setCycleDraft({
                      ...cycleDraft,
                      eligibilityRules: {
                        ...cycleDraft.eligibilityRules,
                        cadetAgeRuleConfirmed: e.target.checked,
                      },
                    })
                  }
                />
                <span>Official Cadet age limit &amp; domicile mapping confirmed</span>
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
                <input
                  type="number"
                  value={cycleDraft.eligibilityRules.cadetStandardMaxAge}
                  onChange={(e) =>
                    setCycleDraft({
                      ...cycleDraft,
                      eligibilityRules: {
                        ...cycleDraft.eligibilityRules,
                        cadetStandardMaxAge: Number(e.target.value),
                      },
                    })
                  }
                  placeholder="Standard Max Age"
                  className="border border-slate-300 rounded-sm px-3 py-1.5 text-sm"
                />
                <input
                  type="number"
                  value={cycleDraft.eligibilityRules.cadetDesignatedMaxAge}
                  onChange={(e) =>
                    setCycleDraft({
                      ...cycleDraft,
                      eligibilityRules: {
                        ...cycleDraft.eligibilityRules,
                        cadetDesignatedMaxAge: Number(e.target.value),
                      },
                    })
                  }
                  placeholder="Designated Max Age"
                  className="border border-slate-300 rounded-sm px-3 py-1.5 text-sm"
                />
                <input
                  type="number"
                  value={cycleDraft.eligibilityRules.cadetMinPercentage ?? ''}
                  onChange={(e) =>
                    setCycleDraft({
                      ...cycleDraft,
                      eligibilityRules: {
                        ...cycleDraft.eligibilityRules,
                        cadetMinPercentage: e.target.value === '' ? null : Number(e.target.value),
                      },
                    })
                  }
                  placeholder="Min % (blank=manual)"
                  className="border border-slate-300 rounded-sm px-3 py-1.5 text-sm"
                />
                <select
                  value={cycleDraft.eligibilityRules.cadetMinALevelGrade ?? ''}
                  onChange={(e) =>
                    setCycleDraft({
                      ...cycleDraft,
                      eligibilityRules: {
                        ...cycleDraft.eligibilityRules,
                        cadetMinALevelGrade: e.target.value === '' ? null : (e.target.value as ALevelGrade),
                      },
                    })
                  }
                  className="border border-slate-300 rounded-sm px-3 py-1.5 text-sm bg-white"
                >
                  <option value="">A-Level unconfirmed</option>
                  {ALEVEL_GRADES.map((g) => (
                    <option key={g} value={g}>
                      {g}
                    </option>
                  ))}
                </select>
              </div>
              <div className="flex flex-wrap gap-3">
                {DOMICILES.map((d) => (
                  <label key={d} className="inline-flex items-center gap-1.5 text-xs cursor-pointer">
                    <input
                      type="checkbox"
                      checked={cycleDraft.eligibilityRules.designatedDomiciles.includes(d)}
                      onChange={() => toggleDomicile(d)}
                    />
                    <span>{d}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Prospectus PDF */}
            <div className="border-t border-slate-200 pt-4 flex flex-col gap-3">
              <h3 className="font-headline text-title-md text-[#0B2D63]">Official Prospectus PDF</h3>
              <UploadProgressControl
                label="Upload Prospectus PDF (≤25 MB)"
                folder="prospectus"
                accept="application/pdf"
                category="pdf"
                onUploaded={(res) =>
                  setCycleDraft({
                    ...cycleDraft,
                    prospectus: {
                      ...cycleDraft.prospectus,
                      pdfUrl: res.downloadUrl,
                      storagePath: res.storagePath,
                      fileSize: res.fileSizeLabel,
                      available: true,
                    },
                  })
                }
              />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input
                  type="text"
                  placeholder="Prospectus Title"
                  value={cycleDraft.prospectus.title}
                  onChange={(e) =>
                    setCycleDraft({
                      ...cycleDraft,
                      prospectus: { ...cycleDraft.prospectus, title: e.target.value },
                    })
                  }
                  className="border border-slate-300 rounded-sm px-3 py-2 text-sm"
                />
                <input
                  type="url"
                  placeholder="Prospectus HTTPS PDF URL fallback"
                  value={cycleDraft.prospectus.pdfUrl}
                  onChange={(e) =>
                    setCycleDraft({
                      ...cycleDraft,
                      prospectus: {
                        ...cycleDraft.prospectus,
                        pdfUrl: e.target.value,
                        available: Boolean(e.target.value.trim()),
                      },
                    })
                  }
                  className="border border-slate-300 rounded-sm px-3 py-2 text-sm"
                />
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                disabled={busy || !canEditAdmissions}
                onClick={() => void handleSaveCycle()}
                className="px-6 py-2.5 bg-cta-crimson hover:bg-cta-crimson-hover text-white font-label text-label-md rounded-sm cursor-pointer disabled:opacity-50"
              >
                {busy ? 'Saving…' : `Save Cycle "${editingCycleId}"`}
              </button>
              {editingCycleId !== 'current' && canEditAdmissions && (
                <button
                  type="button"
                  disabled={busy}
                  onClick={() => void handleActivateCycle()}
                  className="px-5 py-2.5 bg-[#0B2D63] text-white font-label text-label-md rounded-sm cursor-pointer"
                >
                  Set as Active Live Cycle
                </button>
              )}
            </div>
          </div>
        )}

        {/* 6. DOCUMENTS */}
        {tab === 'documents' && (
          <div className="bg-white border border-light-outline-variant rounded-md p-gutter-xl flex flex-col gap-gutter-lg">
            <div className="border-b border-slate-200 pb-3">
              <h2 className="font-headline text-title-lg text-[#0B2D63]">Documents &amp; Downloads Manager</h2>
              <p className="text-xs text-slate-600">
                Published items appear live on <code>/downloads</code> under their matching section.
              </p>
            </div>

            {(canEditContent || canEditAdmissions) && (
              <div className="bg-slate-50 border border-slate-200 rounded-sm p-4 flex flex-col gap-3">
                <h3 className="font-headline text-title-md text-[#0B2D63]">
                  {docEditingId ? `Edit Document (${docEditingId})` : 'Add Document'}
                </h3>
                <UploadProgressControl
                  label="Upload PDF / Document (≤25 MB)"
                  folder="documents"
                  accept="application/pdf,image/*"
                  category="any"
                  onUploaded={(res) => {
                    setDocHref(res.downloadUrl);
                    setDocStoragePath(res.storagePath);
                    setDocFileSize(res.fileSizeLabel);
                  }}
                />
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <input
                    type="text"
                    placeholder="Document Title *"
                    value={docTitle}
                    onChange={(e) => setDocTitle(e.target.value)}
                    className="border border-slate-300 rounded-sm px-3 py-2 text-sm bg-white"
                  />
                  <select
                    value={docSectionId}
                    onChange={(e) => {
                      const nextId = e.target.value as DownloadSectionId;
                      setDocSectionId(nextId);
                      const found = DOWNLOAD_CATEGORIES.find((c) => c.id === nextId);
                      if (found) setDocCategory(found.title);
                    }}
                    className="border border-slate-300 rounded-sm px-3 py-2 text-sm bg-white"
                  >
                    {DOWNLOAD_CATEGORIES.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.title}
                      </option>
                    ))}
                  </select>
                  <input
                    type="text"
                    placeholder="HTTPS URL or /assets/... path (optional)"
                    value={docHref}
                    onChange={(e) => setDocHref(e.target.value)}
                    className="border border-slate-300 rounded-sm px-3 py-2 text-sm bg-white"
                  />
                  <input
                    type="text"
                    placeholder="File Size Label (e.g. 2.4 MB)"
                    value={docFileSize}
                    onChange={(e) => setDocFileSize(e.target.value)}
                    className="border border-slate-300 rounded-sm px-3 py-2 text-sm bg-white"
                  />
                  <textarea
                    rows={2}
                    placeholder="Description"
                    value={docDesc}
                    onChange={(e) => setDocDesc(e.target.value)}
                    className="border border-slate-300 rounded-sm px-3 py-2 text-sm bg-white md:col-span-2"
                  />
                </div>
                <label className="inline-flex items-center gap-2 text-xs font-label cursor-pointer">
                  <input
                    type="checkbox"
                    checked={docPublished}
                    onChange={(e) => setDocPublished(e.target.checked)}
                  />
                  Published on Downloads page
                </label>
                <div className="flex gap-2">
                  <button
                    type="button"
                    disabled={busy}
                    onClick={() => void handleSaveDoc()}
                    className="px-5 py-2 bg-cta-crimson text-white text-xs font-label rounded-sm cursor-pointer disabled:opacity-50"
                  >
                    {docEditingId ? 'Update Document' : 'Save Document'}
                  </button>
                  {docEditingId && (
                    <button
                      type="button"
                      onClick={resetDocForm}
                      className="px-4 py-2 border border-slate-300 text-xs rounded-sm cursor-pointer"
                    >
                      Cancel
                    </button>
                  )}
                </div>
              </div>
            )}

            <div className="divide-y divide-slate-200 border border-slate-200 rounded-sm">
              {documents.length === 0 ? (
                <p className="p-4 text-sm text-slate-500">
                  No cloud documents yet. The public Downloads page displays verified default slots marked Awaiting Official PDF.
                </p>
              ) : (
                documents.map((d) => (
                  <div key={d.id} className="p-4 flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-label text-sm text-[#0B2D63] font-semibold">{d.title}</span>
                        <span className="font-mono text-[10px] px-1.5 py-0.5 bg-slate-100 rounded-sm">
                          {d.sectionId}
                        </span>
                        <span
                          className={`font-mono text-[10px] px-1.5 py-0.5 rounded-sm ${
                            d.published ? 'bg-emerald-100 text-emerald-900' : 'bg-amber-100 text-amber-900'
                          }`}
                        >
                          {d.published ? 'published' : 'draft'}
                        </span>
                      </div>
                      <p className="text-xs text-slate-600">{d.description}</p>
                    </div>
                    <div className="flex gap-3 text-xs font-label">
                      <button
                        type="button"
                        onClick={() => {
                          setDocEditingId(d.id);
                          setDocTitle(d.title);
                          setDocSectionId(d.sectionId);
                          setDocCategory(d.category);
                          setDocDesc(d.description);
                          setDocHref(d.href);
                          setDocStoragePath(d.storagePath ?? '');
                          setDocFileSize(d.fileSize ?? '');
                          setDocPublished(d.published);
                        }}
                        className="text-[#0B2D63] hover:underline cursor-pointer"
                      >
                        Edit
                      </button>
                      {isFullAdmin && (
                        <button
                          type="button"
                          onClick={async () => {
                            if (!window.confirm(`Delete document "${d.title}"?`)) return;
                            await deleteDocument(d.id, d.storagePath);
                            notify('success', `Deleted "${d.title}".`);
                          }}
                          className="text-rose-700 hover:underline cursor-pointer"
                        >
                          Delete
                        </button>
                      )}
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {/* 7. ENQUIRIES */}
        {tab === 'enquiries' && <EnquiriesAdminTab notify={notify} />}

        {/* 8. STAFF & ROLES */}
        {tab === 'staff' && <StaffRolesAdminTab notify={notify} />}

        {/* 9. AUDIT LOGS */}
        {tab === 'audit' && <AuditLogsAdminTab notify={notify} />}
      </section>
    </div>
  );
}
