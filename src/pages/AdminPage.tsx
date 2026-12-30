import { ChangeEvent, useEffect, useState } from 'react';
import { Breadcrumb } from '../components/Breadcrumb';
import { RecognitionItem, useSiteData } from '../context/SiteDataContext';
import {
  AdmissionCycleData,
  ApplicationStatus,
  CadetHouse,
  DailyScheduleItem,
  MEDIA_CATEGORIES,
  MediaAlbum,
  MediaCategory,
  MediaGalleryItem,
  OperationalState,
  PetStandardItem,
  RoutePath,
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
  formatStorageError,
  sanitizeUrl,
  signInWithGoogle,
  signOutAdmin,
  uploadAssetToStorage,
} from '../lib/firebase';

interface AdminPageProps {
  onNavigate: (to: RoutePath) => void;
}

type AdminTab = 'general' | 'admissions' | 'cadet-life' | 'media' | 'prospectus';

interface StatusBanner {
  kind: 'success' | 'error';
  message: string;
}

export function AdminPage({ onNavigate }: AdminPageProps) {
  const {
    authReady,
    user,
    isAdmin,
    siteConfig,
    admissionCycle,
    houses,
    dailySchedule,
    recognitionItems,
    heroCopy,
    aboutCopy,
    mediaAlbums,
    isUsingCloudData,
    saveSiteConfig,
    saveAdmissionCycle,
    saveContentSection,
    saveMediaAlbum,
    deleteMediaAlbum,
    loadAlbumItems,
    saveMediaItem,
    deleteMediaItem,
    seedInitialAlbums,
  } = useSiteData();

  const [tab, setTab] = useState<AdminTab>('general');
  const [busy, setBusy] = useState(false);
  const [banner, setBanner] = useState<StatusBanner | null>(null);

  // Local editable drafts synced with cloud data
  const [configDraft, setConfigDraft] = useState<SiteConfigData>(siteConfig);
  const [heroDraft, setHeroDraft] = useState(heroCopy);
  const [aboutDraft, setAboutDraft] = useState(aboutCopy);
  const [cycleDraft, setCycleDraft] = useState<AdmissionCycleData>(admissionCycle);
  const [newCity, setNewCity] = useState('');
  const [housesDraft, setHousesDraft] = useState<CadetHouse[]>(houses);
  const [scheduleDraft, setScheduleDraft] = useState<DailyScheduleItem[]>(dailySchedule);
  const [recognitionDraft, setRecognitionDraft] = useState<RecognitionItem[]>(recognitionItems);

  // Media CMS state
  const [selectedAlbumId, setSelectedAlbumId] = useState<string>('');
  const [albumItems, setAlbumItems] = useState<MediaGalleryItem[]>([]);
  const [newAlbumTitle, setNewAlbumTitle] = useState('');
  const [newAlbumCategory, setNewAlbumCategory] = useState<MediaCategory>('Cadet Batches');
  const [newAlbumBatchId, setNewAlbumBatchId] = useState('');
  const [newAlbumDesc, setNewAlbumDesc] = useState('');
  const [newAlbumDate, setNewAlbumDate] = useState('');
  const [newAlbumCoverUrl, setNewAlbumCoverUrl] = useState('');

  // New Media Item draft
  const [itemType, setItemType] = useState<'photo' | 'video'>('photo');
  const [itemTitle, setItemTitle] = useState('');
  const [itemCaption, setItemCaption] = useState('');
  const [itemAlt, setItemAlt] = useState('');
  const [itemDateLabel, setItemDateLabel] = useState('');
  const [itemUrl, setItemUrl] = useState('');
  const [itemYouTubeInput, setItemYouTubeInput] = useState('');
  const [itemStoragePath, setItemStoragePath] = useState('');

  useEffect(() => {
    setConfigDraft(siteConfig);
  }, [siteConfig]);

  useEffect(() => {
    setHeroDraft(heroCopy);
  }, [heroCopy]);

  useEffect(() => {
    setAboutDraft(aboutCopy);
  }, [aboutCopy]);

  useEffect(() => {
    setCycleDraft(admissionCycle);
  }, [admissionCycle]);

  useEffect(() => {
    setHousesDraft(houses);
  }, [houses]);

  useEffect(() => {
    setScheduleDraft(dailySchedule);
  }, [dailySchedule]);

  useEffect(() => {
    setRecognitionDraft(recognitionItems);
  }, [recognitionItems]);

  const selectedAlbum: MediaAlbum | undefined = mediaAlbums.find((a) => a.id === selectedAlbumId);

  useEffect(() => {
    if (!selectedAlbumId && mediaAlbums.length > 0) {
      setSelectedAlbumId(mediaAlbums[0].id);
    }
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

  const notify = (kind: StatusBanner['kind'], message: string) => {
    setBanner({ kind, message });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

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

  const handleSaveGeneral = async () => {
    setBusy(true);
    setBanner(null);
    try {
      await saveSiteConfig(configDraft);
      await saveContentSection('hero', {
        heading: heroDraft.heading,
        subheading: heroDraft.subheading,
      });
      await saveContentSection('about', {
        heading: aboutDraft.heading,
        body: aboutDraft.body,
      });
      notify('success', 'General settings, operational status, social links, and hero/about copy saved to Firestore.');
    } catch (err) {
      notify('error', err instanceof Error ? err.message : 'Failed to save general settings.');
    } finally {
      setBusy(false);
    }
  };

  const handleSaveCycle = async () => {
    setBusy(true);
    setBanner(null);
    try {
      await saveAdmissionCycle(cycleDraft);
      notify('success', 'Admission cycle, NTS centres, PET standards, and eligibility rules saved to Firestore.');
    } catch (err) {
      notify('error', err instanceof Error ? err.message : 'Failed to save admission cycle.');
    } finally {
      setBusy(false);
    }
  };

  const handleSaveCadetLife = async () => {
    setBusy(true);
    setBanner(null);
    try {
      await saveContentSection('cadetHouses', { heading: 'Cadet Houses', items: housesDraft });
      await saveContentSection('dailySchedule', {
        heading: 'Typical Daily Schedule (Illustrative)',
        items: scheduleDraft,
      });
      await saveContentSection('leadershipAwards', {
        heading: 'Cadet Leadership & Recognition',
        items: recognitionDraft,
      });
      notify('success', 'Cadet Houses, Daily Schedule, and Leadership & Recognition saved to Firestore.');
    } catch (err) {
      notify('error', err instanceof Error ? err.message : 'Failed to save Cadet Life sections.');
    } finally {
      setBusy(false);
    }
  };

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
    setBanner(null);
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
          coverStoragePath: '',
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
      setSelectedAlbumId(slug);
      notify('success', 'Album created and saved to Firestore.');
    } catch (err) {
      notify('error', err instanceof Error ? err.message : 'Failed to create album.');
    } finally {
      setBusy(false);
    }
  };

  const handleToggleAlbumPublish = async (album: MediaAlbum) => {
    setBusy(true);
    setBanner(null);
    try {
      await saveMediaAlbum({ ...album, published: !album.published }, false);
      notify('success', `Album "${album.title}" is now ${!album.published ? 'published' : 'hidden'}.`);
    } catch (err) {
      notify('error', err instanceof Error ? err.message : 'Failed to update album visibility.');
    } finally {
      setBusy(false);
    }
  };

  const handleUpdateAlbumCover = async (album: MediaAlbum, file: File) => {
    setBusy(true);
    setBanner(null);
    try {
      const uploaded = await uploadAssetToStorage(file, `media/${album.id}/cover`);
      await saveMediaAlbum(
        {
          ...album,
          coverUrl: uploaded.downloadUrl,
          coverStoragePath: uploaded.storagePath,
          isIllustrative: false,
        },
        false
      );
      notify('success', 'Album cover uploaded and saved.');
    } catch (err) {
      notify('error', formatStorageError(err));
    } finally {
      setBusy(false);
    }
  };

  const handleUploadMediaItemFile = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !selectedAlbum) return;
    setBusy(true);
    setBanner(null);
    try {
      const uploaded = await uploadAssetToStorage(file, `media/${selectedAlbum.id}`);
      setItemUrl(uploaded.downloadUrl);
      setItemStoragePath(uploaded.storagePath);
      notify('success', `Uploaded "${file.name}" (${uploaded.fileSizeLabel}). Click "Add Item to Album" to save it.`);
    } catch (err) {
      notify('error', formatStorageError(err));
    } finally {
      setBusy(false);
      e.target.value = '';
    }
  };

  const handleAddMediaItem = async () => {
    if (!selectedAlbum) return;
    if (!itemTitle.trim()) {
      notify('error', 'Please enter a title for the media item.');
      return;
    }
    const ytId = itemType === 'video' ? extractYouTubeId(itemYouTubeInput) : '';
    const safeItemUrl = sanitizeUrl(itemUrl);
    if (itemType === 'photo' && !safeItemUrl) {
      notify('error', 'Please upload a photo or provide a valid HTTPS image URL.');
      return;
    }
    if (itemType === 'video' && !ytId && !safeItemUrl) {
      notify('error', 'Please enter a valid YouTube URL/ID or upload/link a video URL.');
      return;
    }
    setBusy(true);
    setBanner(null);
    try {
      const newItem: MediaGalleryItem = {
        id: `item-${Date.now().toString(36)}`,
        type: itemType,
        title: itemTitle.trim(),
        caption: itemCaption.trim(),
        alt: itemAlt.trim() || itemTitle.trim(),
        url: safeItemUrl,
        storagePath: itemStoragePath,
        youtubeId: ytId,
        dateLabel: itemDateLabel.trim(),
        isIllustrative: false,
        sortOrder: albumItems.length + 1,
      };
      await saveMediaItem(selectedAlbum.id, newItem, true);
      const updated = await loadAlbumItems(selectedAlbum.id);
      setAlbumItems(updated);
      setItemTitle('');
      setItemCaption('');
      setItemAlt('');
      setItemDateLabel('');
      setItemUrl('');
      setItemYouTubeInput('');
      setItemStoragePath('');
      notify('success', 'Media item added to album in Firestore.');
    } catch (err) {
      notify('error', err instanceof Error ? err.message : 'Failed to save media item.');
    } finally {
      setBusy(false);
    }
  };

  const handleProspectusUpload = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setBusy(true);
    setBanner(null);
    try {
      const uploaded = await uploadAssetToStorage(file, 'prospectus');
      const nextCycle: AdmissionCycleData = {
        ...cycleDraft,
        prospectus: {
          ...cycleDraft.prospectus,
          pdfUrl: uploaded.downloadUrl,
          storagePath: uploaded.storagePath,
          fileSize: uploaded.fileSizeLabel,
          available: true,
        },
      };
      setCycleDraft(nextCycle);
      await saveAdmissionCycle(nextCycle);
      notify('success', `Prospectus PDF uploaded (${uploaded.fileSizeLabel}) and published.`);
    } catch (err) {
      notify('error', formatStorageError(err));
    } finally {
      setBusy(false);
      e.target.value = '';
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
              Sign in with an authorized Google administrator account to manage site copy,
              admission cycles, NTS centres, PET standards, eligibility rules, Cadet Life content,
              Media Centre albums, and the official prospectus PDF.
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
              Signed in as <strong>{user.email}</strong>. This account does not have administrator
              permissions. Authorized access is restricted to verified administrators (primary:{' '}
              <span className="font-mono">{BOOTSTRAPPED_ADMIN_EMAIL}</span>).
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
            <h1 className="font-headline text-headline-md text-white">PMA Admin Dashboard</h1>
            <p className="font-body text-xs text-white/80">
              Signed in as <span className="font-mono">{user.email}</span> · Changes save directly
              to Cloud Firestore.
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

        {/* Tab Bar */}
        <div className="flex flex-wrap gap-2 border-b border-light-outline-variant pb-3">
          {[
            { id: 'general' as const, label: 'General & Status' },
            { id: 'admissions' as const, label: 'Admissions & Rules' },
            { id: 'cadet-life' as const, label: 'Cadet Life' },
            { id: 'media' as const, label: 'Media Centre' },
            { id: 'prospectus' as const, label: 'Prospectus PDF' },
          ].map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              className={`px-4 py-2 rounded-sm font-label text-label-md border cursor-pointer transition-colors ${
                tab === t.id
                  ? 'bg-[#0B2D63] text-white border-[#0B2D63]'
                  : 'bg-white text-[#0B2D63] border-light-outline-variant hover:border-[#0B2D63]'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* TAB 1: General, Operational Status, Contact, Social, Map, Hero/About */}
        {tab === 'general' && (
          <div className="bg-white border border-light-outline-variant rounded-md p-gutter-xl flex flex-col gap-gutter-lg">
            <h2 className="font-headline text-title-lg text-[#0B2D63] border-b border-slate-200 pb-2">
              Operational Status, Contact, Social Links &amp; Homepage Copy
            </h2>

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
                  <option value="open">Open (green)</option>
                  <option value="limited">Limited (amber)</option>
                  <option value="closed">Closed (red)</option>
                  <option value="maintenance">Maintenance (blue)</option>
                </select>
              </div>

              <div className="flex flex-col gap-1">
                <label className="font-label text-xs text-slate-700">Address Line 1</label>
                <input
                  type="text"
                  value={configDraft.addressLine1}
                  onChange={(e) => setConfigDraft({ ...configDraft, addressLine1: e.target.value })}
                  className="border border-slate-300 rounded-sm px-3 py-2 text-sm"
                />
              </div>
              <div className="flex flex-col gap-1">
                <label className="font-label text-xs text-slate-700">Address Line 2</label>
                <input
                  type="text"
                  value={configDraft.addressLine2}
                  onChange={(e) => setConfigDraft({ ...configDraft, addressLine2: e.target.value })}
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
                Verified Social Links (blank platforms remain hidden in footer)
              </h3>
              {[
                { key: 'youtubeUrl' as const, label: 'YouTube URL' },
                { key: 'facebookUrl' as const, label: 'Facebook URL' },
                { key: 'instagramUrl' as const, label: 'Instagram URL (optional)' },
                { key: 'xUrl' as const, label: 'X / Twitter URL (optional)' },
                { key: 'tiktokUrl' as const, label: 'TikTok URL (optional)' },
                { key: 'mapUrl' as const, label: 'Google Maps Place URL' },
                { key: 'mapEmbedUrl' as const, label: 'Google Maps Embed Iframe URL' },
              ].map((field) => (
                <div key={field.key} className="flex flex-col gap-1">
                  <label className="font-label text-xs text-slate-700">{field.label}</label>
                  <input
                    type="url"
                    value={configDraft[field.key]}
                    onChange={(e) =>
                      setConfigDraft({ ...configDraft, [field.key]: e.target.value })
                    }
                    className="border border-slate-300 rounded-sm px-3 py-2 text-sm"
                  />
                </div>
              ))}
            </div>

            <div className="border-t border-slate-200 pt-4 grid grid-cols-1 gap-gutter-md">
              <h3 className="font-headline text-title-md text-[#0B2D63]">Homepage Hero &amp; About Copy</h3>
              <div className="flex flex-col gap-1">
                <label className="font-label text-xs text-slate-700">Hero Heading</label>
                <input
                  type="text"
                  value={heroDraft.heading}
                  onChange={(e) => setHeroDraft({ ...heroDraft, heading: e.target.value })}
                  className="border border-slate-300 rounded-sm px-3 py-2 text-sm"
                />
              </div>
              <div className="flex flex-col gap-1">
                <label className="font-label text-xs text-slate-700">Hero Subheading</label>
                <textarea
                  rows={2}
                  value={heroDraft.subheading}
                  onChange={(e) => setHeroDraft({ ...heroDraft, subheading: e.target.value })}
                  className="border border-slate-300 rounded-sm px-3 py-2 text-sm"
                />
              </div>
              <div className="flex flex-col gap-1">
                <label className="font-label text-xs text-slate-700">About Heading</label>
                <input
                  type="text"
                  value={aboutDraft.heading}
                  onChange={(e) => setAboutDraft({ ...aboutDraft, heading: e.target.value })}
                  className="border border-slate-300 rounded-sm px-3 py-2 text-sm"
                />
              </div>
              <div className="flex flex-col gap-1">
                <label className="font-label text-xs text-slate-700">About Summary Paragraph</label>
                <textarea
                  rows={3}
                  value={aboutDraft.body}
                  onChange={(e) => setAboutDraft({ ...aboutDraft, body: e.target.value })}
                  className="border border-slate-300 rounded-sm px-3 py-2 text-sm"
                />
              </div>
            </div>

            <div>
              <button
                type="button"
                disabled={busy}
                onClick={handleSaveGeneral}
                className="px-6 py-2.5 bg-cta-crimson hover:bg-cta-crimson-hover text-white font-label text-label-md rounded-sm cursor-pointer disabled:opacity-60"
              >
                {busy ? 'Saving…' : 'Save General Settings'}
              </button>
            </div>
          </div>
        )}

        {/* TAB 2: Admissions Cycle, NTS Centres, PET Standards, Eligibility Rules */}
        {tab === 'admissions' && (
          <div className="bg-white border border-light-outline-variant rounded-md p-gutter-xl flex flex-col gap-gutter-lg">
            <h2 className="font-headline text-title-lg text-[#0B2D63] border-b border-slate-200 pb-2">
              Central Admission Cycle Configuration
            </h2>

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
                  <option value="OPEN">OPEN (Show Apply Now in header)</option>
                  <option value="UPCOMING">UPCOMING (Show Admission Opening Soon)</option>
                  <option value="CLOSED">CLOSED (Hide Apply Now)</option>
                </select>
              </div>
              <div className="flex flex-col gap-1">
                <label className="font-label text-xs text-slate-700">Cadet Batch Label</label>
                <input
                  type="text"
                  value={cycleDraft.cadetBatchLabel}
                  onChange={(e) =>
                    setCycleDraft({ ...cycleDraft, cadetBatchLabel: e.target.value })
                  }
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
                <label className="font-label text-xs text-slate-700">
                  Official Application Portal URL (leave blank if unconfigured)
                </label>
                <input
                  type="url"
                  placeholder="https://..."
                  value={cycleDraft.applicationUrl}
                  onChange={(e) =>
                    setCycleDraft({ ...cycleDraft, applicationUrl: e.target.value })
                  }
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
            </div>

            {/* NTS Centres */}
            <div className="border-t border-slate-200 pt-4 flex flex-col gap-3">
              <h3 className="font-headline text-title-md text-[#0B2D63]">
                NTS Entrance Test Centres ({cycleDraft.ntsCentres.length} Cities — Auto-Counted)
              </h3>
              <div className="flex flex-wrap gap-2">
                {cycleDraft.ntsCentres.map((city) => (
                  <span
                    key={city}
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-sm bg-light-surface-container border border-light-outline-variant text-sm"
                  >
                    <span>{city}</span>
                    <button
                      type="button"
                      aria-label={`Remove ${city}`}
                      onClick={() =>
                        setCycleDraft({
                          ...cycleDraft,
                          ntsCentres: cycleDraft.ntsCentres.filter((c) => c !== city),
                        })
                      }
                      className="text-rose-700 hover:text-rose-900 font-bold cursor-pointer"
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
                    const trimmed = newCity.trim();
                    if (trimmed && !cycleDraft.ntsCentres.includes(trimmed)) {
                      setCycleDraft({
                        ...cycleDraft,
                        ntsCentres: [...cycleDraft.ntsCentres, trimmed],
                      });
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
            <div className="border-t border-slate-200 pt-4 flex flex-col gap-3">
              <h3 className="font-headline text-title-md text-[#0B2D63]">
                Physical Efficiency Test (PET) Standards
              </h3>
              <div className="grid grid-cols-1 gap-2">
                {cycleDraft.petStandards.map((item, idx) => (
                  <div
                    key={item.id}
                    className="grid grid-cols-1 sm:grid-cols-3 gap-2 p-2.5 bg-light-surface-container-low rounded-sm border border-slate-200"
                  >
                    <input
                      type="text"
                      value={item.exercise}
                      onChange={(e) => updatePetItem(idx, { exercise: e.target.value })}
                      className="border border-slate-300 rounded-sm px-2.5 py-1.5 text-sm bg-white"
                      placeholder="Exercise"
                    />
                    <input
                      type="text"
                      value={item.requirement}
                      onChange={(e) => updatePetItem(idx, { requirement: e.target.value })}
                      className="border border-slate-300 rounded-sm px-2.5 py-1.5 text-sm bg-white"
                      placeholder="Requirement"
                    />
                    <input
                      type="text"
                      value={item.timeLimit}
                      onChange={(e) => updatePetItem(idx, { timeLimit: e.target.value })}
                      className="border border-slate-300 rounded-sm px-2.5 py-1.5 text-sm bg-white"
                      placeholder="Time Limit"
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Eligibility Rules */}
            <div className="border-t border-slate-200 pt-4 flex flex-col gap-4">
              <h3 className="font-headline text-title-md text-[#0B2D63]">
                Eligibility Checker Rules
              </h3>
              <label className="inline-flex items-center gap-2 text-sm font-label text-slate-800 cursor-pointer">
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
                <span>Official Cadet age limit &amp; domicile mapping confirmed with PMA</span>
              </label>

              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
                <div className="flex flex-col gap-1">
                  <label className="font-label text-xs text-slate-700">Standard Max Age</label>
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
                    className="border border-slate-300 rounded-sm px-3 py-1.5 text-sm"
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <label className="font-label text-xs text-slate-700">Designated-Area Max Age</label>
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
                    className="border border-slate-300 rounded-sm px-3 py-1.5 text-sm"
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <label className="font-label text-xs text-slate-700">
                    Min Percentage (blank = manual review)
                  </label>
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
                    className="border border-slate-300 rounded-sm px-3 py-1.5 text-sm"
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <label className="font-label text-xs text-slate-700">Min A-Level Grade</label>
                  <select
                    value={cycleDraft.eligibilityRules.cadetMinALevelGrade ?? ''}
                    onChange={(e) =>
                      setCycleDraft({
                        ...cycleDraft,
                        eligibilityRules: {
                          ...cycleDraft.eligibilityRules,
                          cadetMinALevelGrade:
                            e.target.value === '' ? null : (e.target.value as ALevelGrade),
                        },
                      })
                    }
                    className="border border-slate-300 rounded-sm px-3 py-1.5 text-sm bg-white"
                  >
                    <option value="">Unconfirmed (manual review)</option>
                    {ALEVEL_GRADES.map((g) => (
                      <option key={g} value={g}>
                        {g}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <span className="font-label text-xs text-slate-700">
                  Domiciles Mapped to Designated-Area Age Limit:
                </span>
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
            </div>

            <div>
              <button
                type="button"
                disabled={busy}
                onClick={handleSaveCycle}
                className="px-6 py-2.5 bg-cta-crimson hover:bg-cta-crimson-hover text-white font-label text-label-md rounded-sm cursor-pointer disabled:opacity-60"
              >
                {busy ? 'Saving…' : 'Save Admission Cycle & Rules'}
              </button>
            </div>
          </div>
        )}

        {/* TAB 3: Cadet Life (Houses, Illustrative Schedule, Leadership & Recognition) */}
        {tab === 'cadet-life' && (
          <div className="bg-white border border-light-outline-variant rounded-md p-gutter-xl flex flex-col gap-gutter-lg">
            <h2 className="font-headline text-title-lg text-[#0B2D63] border-b border-slate-200 pb-2">
              Cadet Life Content Management
            </h2>

            {/* Houses */}
            <div className="flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <h3 className="font-headline text-title-md text-[#0B2D63]">Cadet Houses</h3>
                <button
                  type="button"
                  onClick={() =>
                    setHousesDraft([
                      ...housesDraft,
                      { name: 'New House', status: 'Editable House Entry', note: '' },
                    ])
                  }
                  className="px-3 py-1 bg-[#0B2D63] text-white text-xs rounded-sm cursor-pointer"
                >
                  + Add House
                </button>
              </div>
              {housesDraft.map((h, i) => (
                <div
                  key={`${i}-${h.name}`}
                  className="grid grid-cols-1 sm:grid-cols-12 gap-2 p-2.5 bg-light-surface-container-low rounded-sm border border-slate-200"
                >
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
                  Daily Schedule (Illustrative Timetable)
                </h3>
                <button
                  type="button"
                  onClick={() =>
                    setScheduleDraft([
                      ...scheduleDraft,
                      {
                        id: `slot-${Date.now().toString(36)}`,
                        time: 'Time (Illustrative)',
                        title: 'New Period',
                        description: '',
                      },
                    ])
                  }
                  className="px-3 py-1 bg-[#0B2D63] text-white text-xs rounded-sm cursor-pointer"
                >
                  + Add Period
                </button>
              </div>
              {scheduleDraft.map((s, i) => (
                <div
                  key={s.id}
                  className="grid grid-cols-1 sm:grid-cols-12 gap-2 p-2.5 bg-light-surface-container-low rounded-sm border border-slate-200"
                >
                  <input
                    className="sm:col-span-3 border border-slate-300 rounded-sm px-2.5 py-1.5 text-sm bg-white"
                    value={s.time}
                    onChange={(e) => {
                      const next = [...scheduleDraft];
                      next[i] = { ...next[i], time: e.target.value };
                      setScheduleDraft(next);
                    }}
                  />
                  <input
                    className="sm:col-span-3 border border-slate-300 rounded-sm px-2.5 py-1.5 text-sm bg-white"
                    value={s.title}
                    onChange={(e) => {
                      const next = [...scheduleDraft];
                      next[i] = { ...next[i], title: e.target.value };
                      setScheduleDraft(next);
                    }}
                  />
                  <input
                    className="sm:col-span-5 border border-slate-300 rounded-sm px-2.5 py-1.5 text-sm bg-white"
                    value={s.description}
                    onChange={(e) => {
                      const next = [...scheduleDraft];
                      next[i] = { ...next[i], description: e.target.value };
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
                </div>
              ))}
            </div>

            {/* Leadership & Recognition */}
            <div className="border-t border-slate-200 pt-4 flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <h3 className="font-headline text-title-md text-[#0B2D63]">
                  Cadet Leadership &amp; Recognition Items
                </h3>
                <button
                  type="button"
                  onClick={() =>
                    setRecognitionDraft([
                      ...recognitionDraft,
                      {
                        id: `rec-${Date.now().toString(36)}`,
                        category: 'leadership',
                        kicker: 'EDITABLE',
                        title: 'New Appointment / Award',
                        desc: '',
                      },
                    ])
                  }
                  className="px-3 py-1 bg-[#0B2D63] text-white text-xs rounded-sm cursor-pointer"
                >
                  + Add Item
                </button>
              </div>
              {recognitionDraft.map((r, i) => (
                <div
                  key={r.id}
                  className="grid grid-cols-1 sm:grid-cols-12 gap-2 p-2.5 bg-light-surface-container-low rounded-sm border border-slate-200"
                >
                  <select
                    className="sm:col-span-2 border border-slate-300 rounded-sm px-2 py-1.5 text-xs bg-white"
                    value={r.category}
                    onChange={(e) => {
                      const next = [...recognitionDraft];
                      next[i] = {
                        ...next[i],
                        category: e.target.value as 'leadership' | 'awards',
                      };
                      setRecognitionDraft(next);
                    }}
                  >
                    <option value="leadership">Leadership</option>
                    <option value="awards">Awards</option>
                  </select>
                  <input
                    className="sm:col-span-3 border border-slate-300 rounded-sm px-2.5 py-1.5 text-sm bg-white"
                    value={r.title}
                    onChange={(e) => {
                      const next = [...recognitionDraft];
                      next[i] = { ...next[i], title: e.target.value };
                      setRecognitionDraft(next);
                    }}
                  />
                  <input
                    className="sm:col-span-6 border border-slate-300 rounded-sm px-2.5 py-1.5 text-sm bg-white"
                    value={r.desc}
                    onChange={(e) => {
                      const next = [...recognitionDraft];
                      next[i] = { ...next[i], desc: e.target.value };
                      setRecognitionDraft(next);
                    }}
                  />
                  <button
                    type="button"
                    onClick={() =>
                      setRecognitionDraft(recognitionDraft.filter((_, idx) => idx !== i))
                    }
                    className="sm:col-span-1 text-rose-700 text-xs font-bold cursor-pointer"
                  >
                    Del
                  </button>
                </div>
              ))}
            </div>

            <div>
              <button
                type="button"
                disabled={busy}
                onClick={handleSaveCadetLife}
                className="px-6 py-2.5 bg-cta-crimson hover:bg-cta-crimson-hover text-white font-label text-label-md rounded-sm cursor-pointer disabled:opacity-60"
              >
                {busy ? 'Saving…' : 'Save Cadet Life Sections'}
              </button>
            </div>
          </div>
        )}

        {/* TAB 4: Media Centre Album & Item CMS */}
        {tab === 'media' && (
          <div className="flex flex-col gap-gutter-lg">
            {!isUsingCloudData.mediaAlbums && (
              <div className="bg-amber-50 border border-amber-300 rounded-md p-gutter-md flex flex-wrap items-center justify-between gap-3">
                <p className="font-body text-sm text-amber-950">
                  Cloud media collection is currently empty. Initialize the default albums (65th,
                  64th, 63rd Cadet Batches + categories) in Firestore to begin editing and uploading.
                </p>
                <button
                  type="button"
                  disabled={busy}
                  onClick={async () => {
                    setBusy(true);
                    try {
                      await seedInitialAlbums();
                      notify('success', 'Default media albums initialized in Firestore.');
                    } catch (err) {
                      notify('error', err instanceof Error ? err.message : 'Seed failed.');
                    } finally {
                      setBusy(false);
                    }
                  }}
                  className="px-4 py-2 bg-[#0B2D63] text-white text-xs font-label rounded-sm cursor-pointer disabled:opacity-60"
                >
                  Initialize Default Albums in Cloud
                </button>
              </div>
            )}

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg">
              {/* Create Album & List */}
              <div className="lg:col-span-5 flex flex-col gap-gutter-md">
                <div className="bg-white border border-light-outline-variant rounded-md p-gutter-lg flex flex-col gap-3">
                  <h2 className="font-headline text-title-md text-[#0B2D63]">Create New Album</h2>
                  <input
                    type="text"
                    placeholder="Album Title"
                    value={newAlbumTitle}
                    onChange={(e) => setNewAlbumTitle(e.target.value)}
                    className="border border-slate-300 rounded-sm px-3 py-2 text-sm"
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
                    placeholder="Batch ID (optional, e.g. 65th Cadet Batch)"
                    value={newAlbumBatchId}
                    onChange={(e) => setNewAlbumBatchId(e.target.value)}
                    className="border border-slate-300 rounded-sm px-3 py-2 text-sm"
                  />
                  <input
                    type="text"
                    placeholder="Event Date Label (optional)"
                    value={newAlbumDate}
                    onChange={(e) => setNewAlbumDate(e.target.value)}
                    className="border border-slate-300 rounded-sm px-3 py-2 text-sm"
                  />
                  <input
                    type="url"
                    placeholder="Cover Image URL (optional HTTPS URL)"
                    value={newAlbumCoverUrl}
                    onChange={(e) => setNewAlbumCoverUrl(e.target.value)}
                    className="border border-slate-300 rounded-sm px-3 py-2 text-sm"
                  />
                  <textarea
                    rows={2}
                    placeholder="Short Description"
                    value={newAlbumDesc}
                    onChange={(e) => setNewAlbumDesc(e.target.value)}
                    className="border border-slate-300 rounded-sm px-3 py-2 text-sm"
                  />
                  <button
                    type="button"
                    disabled={busy}
                    onClick={handleCreateAlbum}
                    className="px-4 py-2 bg-cta-crimson hover:bg-cta-crimson-hover text-white font-label text-xs rounded-sm cursor-pointer disabled:opacity-60"
                  >
                    Create Album
                  </button>
                </div>

                <div className="bg-white border border-light-outline-variant rounded-md p-gutter-md flex flex-col gap-2">
                  <h3 className="font-headline text-title-md text-[#0B2D63] px-1">
                    Albums ({mediaAlbums.length})
                  </h3>
                  <div className="flex flex-col gap-1.5 max-h-[420px] overflow-y-auto">
                    {mediaAlbums.map((a) => (
                      <button
                        key={a.id}
                        type="button"
                        onClick={() => setSelectedAlbumId(a.id)}
                        className={`text-left p-2.5 rounded-sm border cursor-pointer flex items-center justify-between gap-2 ${
                          a.id === selectedAlbumId
                            ? 'bg-[#F0F3FF] border-[#0B2D63]'
                            : 'bg-white border-slate-200 hover:border-slate-400'
                        }`}
                      >
                        <div className="min-w-0">
                          <div className="font-label text-sm text-[#0B2D63] truncate">{a.title}</div>
                          <div className="font-mono text-[11px] text-slate-500">
                            {a.category} · {a.photoCount}P / {a.videoCount}V ·{' '}
                            {a.published ? 'Published' : 'Hidden'}
                          </div>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Selected Album Editor & Items */}
              <div className="lg:col-span-7 bg-white border border-light-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-md">
                {selectedAlbum ? (
                  <>
                    <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-200 pb-3">
                      <div>
                        <h2 className="font-headline text-title-lg text-[#0B2D63]">
                          {selectedAlbum.title}
                        </h2>
                        <p className="font-mono text-xs text-slate-500">
                          {selectedAlbum.category} · {albumItems.length} item(s)
                        </p>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        <button
                          type="button"
                          disabled={busy}
                          onClick={() => handleToggleAlbumPublish(selectedAlbum)}
                          className="px-3 py-1.5 border border-[#0B2D63] text-[#0B2D63] text-xs font-label rounded-sm cursor-pointer"
                        >
                          {selectedAlbum.published ? 'Hide Album' : 'Publish Album'}
                        </button>
                        <label className="px-3 py-1.5 bg-[#0B2D63] text-white text-xs font-label rounded-sm cursor-pointer">
                          Upload Cover
                          <input
                            type="file"
                            accept="image/*"
                            className="hidden"
                            onChange={(e) => {
                              const file = e.target.files?.[0];
                              if (file) void handleUpdateAlbumCover(selectedAlbum, file);
                              e.target.value = '';
                            }}
                          />
                        </label>
                        <button
                          type="button"
                          disabled={busy}
                          onClick={async () => {
                            setBusy(true);
                            try {
                              await deleteMediaAlbum(
                                selectedAlbum.id,
                                selectedAlbum.coverStoragePath
                              );
                              setSelectedAlbumId('');
                              notify('success', `Deleted album "${selectedAlbum.title}".`);
                            } catch (err) {
                              notify('error', err instanceof Error ? err.message : 'Delete failed.');
                            } finally {
                              setBusy(false);
                            }
                          }}
                          className="px-3 py-1.5 bg-rose-700 text-white text-xs font-label rounded-sm cursor-pointer"
                        >
                          Delete Album
                        </button>
                      </div>
                    </div>

                    {/* Add Photo or Video Item */}
                    <div className="bg-light-surface-container-low border border-slate-200 rounded-sm p-gutter-md flex flex-col gap-2.5">
                      <h3 className="font-label text-sm text-[#0B2D63]">Add Photo or Video Item</h3>
                      <div className="flex gap-2">
                        <select
                          value={itemType}
                          onChange={(e) => setItemType(e.target.value as 'photo' | 'video')}
                          className="border border-slate-300 rounded-sm px-2.5 py-1.5 text-sm bg-white"
                        >
                          <option value="photo">Photo</option>
                          <option value="video">Video</option>
                        </select>
                        <input
                          type="text"
                          placeholder="Item Title"
                          value={itemTitle}
                          onChange={(e) => setItemTitle(e.target.value)}
                          className="flex-1 border border-slate-300 rounded-sm px-2.5 py-1.5 text-sm bg-white"
                        />
                      </div>
                      <input
                        type="text"
                        placeholder="Caption (optional)"
                        value={itemCaption}
                        onChange={(e) => setItemCaption(e.target.value)}
                        className="border border-slate-300 rounded-sm px-2.5 py-1.5 text-sm bg-white"
                      />
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        <input
                          type="text"
                          placeholder="Alt text (accessibility)"
                          value={itemAlt}
                          onChange={(e) => setItemAlt(e.target.value)}
                          className="border border-slate-300 rounded-sm px-2.5 py-1.5 text-sm bg-white"
                        />
                        <input
                          type="text"
                          placeholder="Date label (optional)"
                          value={itemDateLabel}
                          onChange={(e) => setItemDateLabel(e.target.value)}
                          className="border border-slate-300 rounded-sm px-2.5 py-1.5 text-sm bg-white"
                        />
                      </div>
                      {itemType === 'video' && (
                        <input
                          type="text"
                          placeholder="YouTube URL or 11-char Video ID"
                          value={itemYouTubeInput}
                          onChange={(e) => setItemYouTubeInput(e.target.value)}
                          className="border border-slate-300 rounded-sm px-2.5 py-1.5 text-sm bg-white"
                        />
                      )}
                      <div className="flex flex-wrap gap-2 items-center">
                        <input
                          type="url"
                          placeholder={
                            itemType === 'photo'
                              ? 'Image HTTPS URL (or upload file)'
                              : 'Thumbnail / Direct Video HTTPS URL'
                          }
                          value={itemUrl}
                          onChange={(e) => setItemUrl(e.target.value)}
                          className="flex-1 min-w-[200px] border border-slate-300 rounded-sm px-2.5 py-1.5 text-sm bg-white"
                        />
                        <label className="px-3 py-1.5 bg-[#0B2D63] text-white text-xs font-label rounded-sm cursor-pointer">
                          Upload File
                          <input
                            type="file"
                            accept={itemType === 'photo' ? 'image/*' : 'video/*,image/*'}
                            className="hidden"
                            onChange={handleUploadMediaItemFile}
                          />
                        </label>
                      </div>
                      <button
                        type="button"
                        disabled={busy}
                        onClick={handleAddMediaItem}
                        className="self-start px-4 py-2 bg-cta-crimson hover:bg-cta-crimson-hover text-white text-xs font-label rounded-sm cursor-pointer disabled:opacity-60"
                      >
                        Add Item to Album
                      </button>
                    </div>

                    {/* Existing Items */}
                    <div className="flex flex-col gap-2">
                      {albumItems.length === 0 ? (
                        <p className="text-sm text-slate-500 py-4 text-center">
                          This album has no media items yet.
                        </p>
                      ) : (
                        albumItems.map((it) => (
                          <div
                            key={it.id}
                            className="p-2.5 border border-slate-200 rounded-sm flex items-center justify-between gap-3"
                          >
                            <div className="min-w-0">
                              <span className="font-mono text-[10px] uppercase text-maritime-accent mr-2">
                                {it.type}
                              </span>
                              <span className="font-label text-sm text-[#0B2D63]">{it.title}</span>
                              {it.caption && (
                                <p className="font-body text-xs text-slate-600 truncate">
                                  {it.caption}
                                </p>
                              )}
                            </div>
                            <button
                              type="button"
                              disabled={busy}
                              onClick={async () => {
                                setBusy(true);
                                try {
                                  await deleteMediaItem(selectedAlbum.id, it);
                                  const next = await loadAlbumItems(selectedAlbum.id);
                                  setAlbumItems(next);
                                  notify('success', `Removed "${it.title}".`);
                                } catch (err) {
                                  notify(
                                    'error',
                                    err instanceof Error ? err.message : 'Failed to remove item.'
                                  );
                                } finally {
                                  setBusy(false);
                                }
                              }}
                              className="text-rose-700 hover:underline text-xs font-label cursor-pointer shrink-0"
                            >
                              Delete
                            </button>
                          </div>
                        ))
                      )}
                    </div>
                  </>
                ) : (
                  <p className="text-sm text-slate-500">Select an album on the left to manage it.</p>
                )}
              </div>
            </div>
          </div>
        )}

        {/* TAB 5: Prospectus PDF Management */}
        {tab === 'prospectus' && (
          <div className="bg-white border border-light-outline-variant rounded-md p-gutter-xl flex flex-col gap-gutter-md">
            <h2 className="font-headline text-title-lg text-[#0B2D63] border-b border-slate-200 pb-2">
              Official Admission Prospectus PDF
            </h2>
            <p className="font-body text-sm text-slate-600">
              Upload the official prospectus PDF to Firebase Cloud Storage or provide a verified
              HTTPS PDF URL. When unavailable, the Admissions and Downloads pages honestly display
              &ldquo;Awaiting Official PDF&rdquo;.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
              <div className="flex flex-col gap-1">
                <label className="font-label text-xs text-slate-700">Title</label>
                <input
                  type="text"
                  value={cycleDraft.prospectus.title}
                  onChange={(e) =>
                    setCycleDraft({
                      ...cycleDraft,
                      prospectus: { ...cycleDraft.prospectus, title: e.target.value },
                    })
                  }
                  className="border border-slate-300 rounded-sm px-3 py-2 text-sm"
                />
              </div>
              <div className="flex flex-col gap-1">
                <label className="font-label text-xs text-slate-700">Year</label>
                <input
                  type="text"
                  value={cycleDraft.prospectus.year}
                  onChange={(e) =>
                    setCycleDraft({
                      ...cycleDraft,
                      prospectus: { ...cycleDraft.prospectus, year: e.target.value },
                    })
                  }
                  className="border border-slate-300 rounded-sm px-3 py-2 text-sm"
                />
              </div>
              <div className="flex flex-col gap-1 md:col-span-2">
                <label className="font-label text-xs text-slate-700">Description</label>
                <textarea
                  rows={2}
                  value={cycleDraft.prospectus.description}
                  onChange={(e) =>
                    setCycleDraft({
                      ...cycleDraft,
                      prospectus: { ...cycleDraft.prospectus, description: e.target.value },
                    })
                  }
                  className="border border-slate-300 rounded-sm px-3 py-2 text-sm"
                />
              </div>
              <div className="flex flex-col gap-1">
                <label className="font-label text-xs text-slate-700">File Size Label</label>
                <input
                  type="text"
                  placeholder="e.g. 4.2 MB"
                  value={cycleDraft.prospectus.fileSize}
                  onChange={(e) =>
                    setCycleDraft({
                      ...cycleDraft,
                      prospectus: { ...cycleDraft.prospectus, fileSize: e.target.value },
                    })
                  }
                  className="border border-slate-300 rounded-sm px-3 py-2 text-sm"
                />
              </div>
              <div className="flex flex-col gap-1">
                <label className="font-label text-xs text-slate-700">Direct HTTPS PDF URL</label>
                <input
                  type="url"
                  placeholder="https://..."
                  value={cycleDraft.prospectus.pdfUrl}
                  onChange={(e) =>
                    setCycleDraft({
                      ...cycleDraft,
                      prospectus: { ...cycleDraft.prospectus, pdfUrl: e.target.value },
                    })
                  }
                  className="border border-slate-300 rounded-sm px-3 py-2 text-sm"
                />
              </div>
            </div>
            <label className="inline-flex items-center gap-2 text-sm font-label text-slate-800 cursor-pointer">
              <input
                type="checkbox"
                checked={cycleDraft.prospectus.available}
                onChange={(e) =>
                  setCycleDraft({
                    ...cycleDraft,
                    prospectus: { ...cycleDraft.prospectus, available: e.target.checked },
                  })
                }
              />
              <span>Mark Prospectus Available for Download</span>
            </label>
            <div className="flex flex-wrap items-center gap-3">
              <label className="px-4 py-2.5 bg-[#0B2D63] text-white font-label text-label-md rounded-sm cursor-pointer">
                Upload PDF to Storage
                <input
                  type="file"
                  accept="application/pdf"
                  className="hidden"
                  onChange={handleProspectusUpload}
                />
              </label>
              <button
                type="button"
                disabled={busy}
                onClick={handleSaveCycle}
                className="px-6 py-2.5 bg-cta-crimson hover:bg-cta-crimson-hover text-white font-label text-label-md rounded-sm cursor-pointer disabled:opacity-60"
              >
                {busy ? 'Saving…' : 'Save Prospectus Metadata'}
              </button>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
