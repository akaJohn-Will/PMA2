import { onAuthStateChanged, User } from 'firebase/auth';
import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
} from 'firebase/firestore';
import {
  createContext,
  ReactNode,
  useCallback,
  useContext,
  useEffect,
  useState,
} from 'react';
import {
  AdmissionCycleData,
  CADET_HOUSES,
  CadetHouse,
  DAILY_SCHEDULE_DEFAULT,
  DailyScheduleItem,
  DEFAULT_ADMISSION_CYCLE,
  DEFAULT_ALBUM_ITEMS,
  DEFAULT_MEDIA_ALBUMS,
  DEFAULT_SITE_CONFIG,
  MediaAlbum,
  MediaGalleryItem,
  SiteConfigData,
} from '../data/pmaData';
import {
  auth,
  BOOTSTRAPPED_ADMIN_EMAIL,
  db,
  deleteAssetFromStorage,
  handleFirestoreError,
  OperationType,
  testConnection,
} from '../lib/firebase';

export interface ContentSectionData {
  heading: string;
  subheading?: string;
  body?: string;
  items?: unknown[];
}

export interface RecognitionItem {
  id: string;
  category: 'leadership' | 'awards';
  kicker: string;
  title: string;
  desc: string;
}

export const DEFAULT_RECOGNITION_ITEMS: RecognitionItem[] = [
  {
    id: 'cadet-appointments',
    category: 'leadership',
    kicker: 'CADET APPOINTMENTS · EDITABLE',
    title: 'Cadet Leadership Appointments',
    desc: 'Editable slot for official cadet appointment roles and house leadership structure. Do not publish unverified titles prior to PMA confirmation.',
  },
  {
    id: 'awards-placeholder',
    category: 'awards',
    kicker: 'AWARDS & HONOURS · EDITABLE',
    title: 'Batch Awards & Distinctions',
    desc: '[PMA confirmation required: Add verified academic medals, best-cadet distinctions, and passing-out parade awards.]',
  },
  {
    id: 'achievements-placeholder',
    category: 'awards',
    kicker: 'ACHIEVEMENTS · EDITABLE',
    title: 'Cadet Achievements & Societies',
    desc: '[PMA confirmation required: Add verified cadet achievements, clubs, ceremonial units, and co-curricular societies.]',
  },
];

interface SiteDataContextValue {
  authReady: boolean;
  user: User | null;
  isAdmin: boolean;
  loadingData: boolean;
  siteConfig: SiteConfigData;
  admissionCycle: AdmissionCycleData;
  houses: CadetHouse[];
  dailySchedule: DailyScheduleItem[];
  recognitionItems: RecognitionItem[];
  heroCopy: { heading: string; subheading: string };
  aboutCopy: { heading: string; body: string };
  mediaAlbums: MediaAlbum[];
  isUsingCloudData: {
    siteConfig: boolean;
    admissionCycle: boolean;
    mediaAlbums: boolean;
  };
  refreshAll: () => Promise<void>;
  refreshAlbums: () => Promise<void>;
  loadAlbumItems: (albumId: string) => Promise<MediaGalleryItem[]>;
  saveSiteConfig: (data: SiteConfigData) => Promise<void>;
  saveAdmissionCycle: (data: AdmissionCycleData) => Promise<void>;
  saveContentSection: (
    sectionId: 'hero' | 'about' | 'cadetHouses' | 'dailySchedule' | 'leadershipAwards',
    data: ContentSectionData
  ) => Promise<void>;
  saveMediaAlbum: (album: Omit<MediaAlbum, 'photoCount' | 'videoCount'> & { photoCount?: number; videoCount?: number }, isNew?: boolean) => Promise<void>;
  deleteMediaAlbum: (albumId: string, coverStoragePath?: string) => Promise<void>;
  saveMediaItem: (albumId: string, item: MediaGalleryItem, isNew?: boolean) => Promise<void>;
  deleteMediaItem: (albumId: string, item: MediaGalleryItem) => Promise<void>;
  seedInitialAlbums: () => Promise<void>;
}

const SiteDataContext = createContext<SiteDataContextValue | null>(null);

export function SiteDataProvider({ children }: { children: ReactNode }) {
  const [authReady, setAuthReady] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [loadingData, setLoadingData] = useState(true);

  const [siteConfig, setSiteConfig] = useState<SiteConfigData>(DEFAULT_SITE_CONFIG);
  const [admissionCycle, setAdmissionCycle] = useState<AdmissionCycleData>(DEFAULT_ADMISSION_CYCLE);
  const [houses, setHouses] = useState<CadetHouse[]>(CADET_HOUSES);
  const [dailySchedule, setDailySchedule] = useState<DailyScheduleItem[]>(DAILY_SCHEDULE_DEFAULT);
  const [recognitionItems, setRecognitionItems] = useState<RecognitionItem[]>(DEFAULT_RECOGNITION_ITEMS);
  const [heroCopy, setHeroCopy] = useState({
    heading: 'Pakistan Marine Academy, Karachi',
    subheading:
      'Public-sector maritime training institution under the Ministry of Maritime Affairs, providing pre-sea and post-sea professional training for Merchant Navy cadets and seafarers in accordance with international STCW standards.',
  });
  const [aboutCopy, setAboutCopy] = useState({
    heading: 'About the Academy',
    body: 'Originally established in 1962 and permanently located on a 136-acre waterfront campus at Hawksbay Road, Mauripur, Karachi, Pakistan Marine Academy operates under the Federal Ministry of Maritime Affairs and is affiliated with NED University of Engineering & Technology for its two-year pre-sea Associate Degree programs.',
  });
  const [mediaAlbums, setMediaAlbums] = useState<MediaAlbum[]>(DEFAULT_MEDIA_ALBUMS);
  const [isUsingCloudData, setIsUsingCloudData] = useState({
    siteConfig: false,
    admissionCycle: false,
    mediaAlbums: false,
  });

  // 1. Test connection once & listen to Auth state
  useEffect(() => {
    void testConnection();
    const unsub = onAuthStateChanged(auth, async (nextUser) => {
      setUser(nextUser);
      if (!nextUser) {
        setIsAdmin(false);
        setAuthReady(true);
        return;
      }
      const verifiedSuperAdmin =
        nextUser.emailVerified && nextUser.email === BOOTSTRAPPED_ADMIN_EMAIL;
      if (verifiedSuperAdmin) {
        setIsAdmin(true);
        setAuthReady(true);
        return;
      }
      try {
        const adminDoc = await getDoc(doc(db, 'admins', nextUser.uid));
        setIsAdmin(adminDoc.exists() && nextUser.emailVerified);
      } catch {
        setIsAdmin(false);
      } finally {
        setAuthReady(true);
      }
    });
    return unsub;
  }, []);

  // 2. Load public CMS data from Firestore (with graceful defaults until admin saves)
  const loadPublicData = useCallback(async (adminMode: boolean) => {
    setLoadingData(true);
    try {
      // SiteConfig
      try {
        const snap = await getDoc(doc(db, 'siteConfig', 'main'));
        if (snap.exists()) {
          const d = snap.data() as Partial<SiteConfigData>;
          setSiteConfig({ ...DEFAULT_SITE_CONFIG, ...d });
          setIsUsingCloudData((prev) => ({ ...prev, siteConfig: true }));
        }
      } catch {
        // Use defaults if unreadable/missing
      }

      // AdmissionCycle
      try {
        const snap = await getDoc(doc(db, 'admissionCycles', 'current'));
        if (snap.exists()) {
          const d = snap.data() as Partial<AdmissionCycleData>;
          setAdmissionCycle({
            ...DEFAULT_ADMISSION_CYCLE,
            ...d,
            eligibilityRules: {
              ...DEFAULT_ADMISSION_CYCLE.eligibilityRules,
              ...(d.eligibilityRules ?? {}),
            },
            prospectus: {
              ...DEFAULT_ADMISSION_CYCLE.prospectus,
              ...(d.prospectus ?? {}),
            },
          });
          setIsUsingCloudData((prev) => ({ ...prev, admissionCycle: true }));
        }
      } catch {
        // Use defaults
      }

      // Content Sections
      try {
        const snap = await getDocs(query(collection(db, 'contentSections'), limit(20)));
        snap.forEach((docSnap) => {
          const d = docSnap.data() as ContentSectionData;
          if (docSnap.id === 'hero' && d.heading) {
            setHeroCopy({
              heading: d.heading,
              subheading: d.subheading ?? heroCopy.subheading,
            });
          } else if (docSnap.id === 'about' && d.heading) {
            setAboutCopy({
              heading: d.heading,
              body: d.body ?? aboutCopy.body,
            });
          } else if (docSnap.id === 'cadetHouses' && Array.isArray(d.items) && d.items.length > 0) {
            setHouses(d.items as CadetHouse[]);
          } else if (docSnap.id === 'dailySchedule' && Array.isArray(d.items) && d.items.length > 0) {
            setDailySchedule(d.items as DailyScheduleItem[]);
          } else if (docSnap.id === 'leadershipAwards' && Array.isArray(d.items) && d.items.length > 0) {
            setRecognitionItems(d.items as RecognitionItem[]);
          }
        });
      } catch {
        // Use defaults
      }

      // Media Albums
      try {
        const albumsQuery = adminMode
          ? query(collection(db, 'mediaAlbums'), orderBy('sortOrder', 'asc'), limit(50))
          : query(collection(db, 'mediaAlbums'), where('published', '==', true), limit(50));
        const snap = await getDocs(albumsQuery);
        if (!snap.empty) {
          const fetched: MediaAlbum[] = snap.docs.map((docSnap) => {
            const d = docSnap.data() as Omit<MediaAlbum, 'id'>;
            return { id: docSnap.id, ...d };
          });
          fetched.sort((a, b) => (a.sortOrder ?? 999) - (b.sortOrder ?? 999));
          setMediaAlbums(fetched);
          setIsUsingCloudData((prev) => ({ ...prev, mediaAlbums: true }));
        }
      } catch {
        // Keep default albums (empty batch albums) until admin seeds/creates albums
      }
    } finally {
      setLoadingData(false);
    }
  }, []);

  useEffect(() => {
    if (!authReady) return;
    void loadPublicData(isAdmin);
  }, [authReady, isAdmin, loadPublicData]);

  const refreshAlbums = useCallback(async () => {
    try {
      const snap = await getDocs(query(collection(db, 'mediaAlbums'), limit(50)));
      if (!snap.empty) {
        const fetched: MediaAlbum[] = snap.docs.map((docSnap) => ({
          id: docSnap.id,
          ...(docSnap.data() as Omit<MediaAlbum, 'id'>),
        }));
        fetched.sort((a, b) => (a.sortOrder ?? 999) - (b.sortOrder ?? 999));
        setMediaAlbums(fetched);
        setIsUsingCloudData((prev) => ({ ...prev, mediaAlbums: true }));
      }
    } catch (error) {
      handleFirestoreError(error, OperationType.LIST, 'mediaAlbums');
    }
  }, []);

  const loadAlbumItems = useCallback(
    async (albumId: string): Promise<MediaGalleryItem[]> => {
      if (isUsingCloudData.mediaAlbums) {
        try {
          const snap = await getDocs(
            query(collection(db, 'mediaAlbums', albumId, 'items'), limit(100))
          );
          const list: MediaGalleryItem[] = snap.docs.map((docSnap) => ({
            id: docSnap.id,
            ...(docSnap.data() as Omit<MediaGalleryItem, 'id'>),
          }));
          list.sort((a, b) => (a.sortOrder ?? 999) - (b.sortOrder ?? 999));
          return list;
        } catch (error) {
          handleFirestoreError(error, OperationType.LIST, `mediaAlbums/${albumId}/items`);
        }
      }
      return DEFAULT_ALBUM_ITEMS[albumId] ?? [];
    },
    [isUsingCloudData.mediaAlbums]
  );

  const requireAdminUid = () => {
    const uid = auth.currentUser?.uid;
    if (!uid || !isAdmin) {
      throw new Error('Administrator sign-in is required to save changes.');
    }
    return uid;
  };

  const saveSiteConfig = async (data: SiteConfigData) => {
    const uid = requireAdminUid();
    const path = 'siteConfig/main';
    try {
      await setDoc(doc(db, 'siteConfig', 'main'), {
        operationalStatusLabel: data.operationalStatusLabel.trim().slice(0, 120),
        operationalStatusState: data.operationalStatusState,
        addressLine1: data.addressLine1.trim().slice(0, 200),
        addressLine2: data.addressLine2.trim().slice(0, 200),
        phone: data.phone.trim().slice(0, 120),
        fax: (data.fax ?? '').trim().slice(0, 80),
        email: data.email.trim().slice(0, 160),
        hoursNote: (data.hoursNote ?? '').trim().slice(0, 240),
        officialWebsiteUrl: (data.officialWebsiteUrl ?? '').trim().slice(0, 300),
        ntsWebsiteUrl: (data.ntsWebsiteUrl ?? '').trim().slice(0, 300),
        youtubeUrl: (data.youtubeUrl ?? '').trim().slice(0, 300),
        facebookUrl: (data.facebookUrl ?? '').trim().slice(0, 300),
        instagramUrl: (data.instagramUrl ?? '').trim().slice(0, 300),
        xUrl: (data.xUrl ?? '').trim().slice(0, 300),
        tiktokUrl: (data.tiktokUrl ?? '').trim().slice(0, 300),
        mapUrl: (data.mapUrl ?? '').trim().slice(0, 500),
        mapEmbedUrl: (data.mapEmbedUrl ?? '').trim().slice(0, 500),
        updatedAt: serverTimestamp(),
        updatedBy: uid,
      });
      setSiteConfig(data);
      setIsUsingCloudData((prev) => ({ ...prev, siteConfig: true }));
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, path);
    }
  };

  const saveAdmissionCycle = async (data: AdmissionCycleData) => {
    const uid = requireAdminUid();
    const path = 'admissionCycles/current';
    try {
      await setDoc(doc(db, 'admissionCycles', 'current'), {
        cycleName: data.cycleName.trim().slice(0, 160),
        cadetBatchLabel: data.cadetBatchLabel.trim().slice(0, 120),
        gp3BatchLabel: data.gp3BatchLabel.trim().slice(0, 120),
        applicationStatus: data.applicationStatus,
        applicationUrl: data.applicationUrl.trim().slice(0, 400),
        ageCutoffDate: data.ageCutoffDate.trim().slice(0, 10),
        ntsCentres: data.ntsCentres.map((c) => c.trim()).filter(Boolean).slice(0, 30),
        petStandards: data.petStandards.slice(0, 20),
        eligibilityRules: data.eligibilityRules,
        prospectus: data.prospectus,
        updatedAt: serverTimestamp(),
        updatedBy: uid,
      });
      setAdmissionCycle(data);
      setIsUsingCloudData((prev) => ({ ...prev, admissionCycle: true }));
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, path);
    }
  };

  const saveContentSection = async (
    sectionId: 'hero' | 'about' | 'cadetHouses' | 'dailySchedule' | 'leadershipAwards',
    data: ContentSectionData
  ) => {
    const uid = requireAdminUid();
    const path = `contentSections/${sectionId}`;
    try {
      const payload: Record<string, unknown> = {
        heading: data.heading.trim().slice(0, 200),
        updatedAt: serverTimestamp(),
        updatedBy: uid,
      };
      if (data.subheading !== undefined) payload.subheading = data.subheading.trim().slice(0, 600);
      if (data.body !== undefined) payload.body = data.body.trim().slice(0, 4000);
      if (data.items !== undefined) payload.items = data.items.slice(0, 40);

      await setDoc(doc(db, 'contentSections', sectionId), payload);

      if (sectionId === 'hero') {
        setHeroCopy({
          heading: data.heading,
          subheading: data.subheading ?? heroCopy.subheading,
        });
      } else if (sectionId === 'about') {
        setAboutCopy({
          heading: data.heading,
          body: data.body ?? aboutCopy.body,
        });
      } else if (sectionId === 'cadetHouses' && Array.isArray(data.items)) {
        setHouses(data.items as CadetHouse[]);
      } else if (sectionId === 'dailySchedule' && Array.isArray(data.items)) {
        setDailySchedule(data.items as DailyScheduleItem[]);
      } else if (sectionId === 'leadershipAwards' && Array.isArray(data.items)) {
        setRecognitionItems(data.items as RecognitionItem[]);
      }
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, path);
    }
  };

  const saveMediaAlbum = async (
    album: Omit<MediaAlbum, 'photoCount' | 'videoCount'> & {
      photoCount?: number;
      videoCount?: number;
    },
    isNew = false
  ) => {
    const uid = requireAdminUid();
    const safeId = album.id.replace(/[^a-zA-Z0-9_-]/g, '-').slice(0, 80);
    const path = `mediaAlbums/${safeId}`;
    try {
      if (isNew) {
        await setDoc(doc(db, 'mediaAlbums', safeId), {
          title: album.title.trim().slice(0, 160),
          category: album.category,
          description: album.description.trim().slice(0, 600),
          batchId: (album.batchId ?? '').trim().slice(0, 80),
          eventDate: (album.eventDate ?? '').trim().slice(0, 80),
          coverUrl: (album.coverUrl ?? '').trim().slice(0, 600),
          coverStoragePath: (album.coverStoragePath ?? '').trim().slice(0, 300),
          isIllustrative: Boolean(album.isIllustrative),
          published: Boolean(album.published),
          photoCount: album.photoCount ?? 0,
          videoCount: album.videoCount ?? 0,
          sortOrder: album.sortOrder ?? mediaAlbums.length + 1,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
          updatedBy: uid,
        });
      } else {
        await updateDoc(doc(db, 'mediaAlbums', safeId), {
          title: album.title.trim().slice(0, 160),
          category: album.category,
          description: album.description.trim().slice(0, 600),
          batchId: (album.batchId ?? '').trim().slice(0, 80),
          eventDate: (album.eventDate ?? '').trim().slice(0, 80),
          coverUrl: (album.coverUrl ?? '').trim().slice(0, 600),
          coverStoragePath: (album.coverStoragePath ?? '').trim().slice(0, 300),
          isIllustrative: Boolean(album.isIllustrative),
          published: Boolean(album.published),
          photoCount: album.photoCount ?? 0,
          videoCount: album.videoCount ?? 0,
          sortOrder: album.sortOrder ?? 1,
          updatedAt: serverTimestamp(),
          updatedBy: uid,
        });
      }
      await refreshAlbums();
    } catch (error) {
      handleFirestoreError(error, isNew ? OperationType.CREATE : OperationType.UPDATE, path);
    }
  };

  const deleteMediaAlbum = async (albumId: string, coverStoragePath?: string) => {
    requireAdminUid();
    const path = `mediaAlbums/${albumId}`;
    try {
      const itemsSnap = await getDocs(query(collection(db, 'mediaAlbums', albumId, 'items'), limit(100)));
      for (const itemDoc of itemsSnap.docs) {
        const d = itemDoc.data() as MediaGalleryItem;
        if (d.storagePath) await deleteAssetFromStorage(d.storagePath);
        await deleteDoc(doc(db, 'mediaAlbums', albumId, 'items', itemDoc.id));
      }
      if (coverStoragePath) await deleteAssetFromStorage(coverStoragePath);
      await deleteDoc(doc(db, 'mediaAlbums', albumId));
      setMediaAlbums((prev) => prev.filter((a) => a.id !== albumId));
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, path);
    }
  };

  const recalculateAlbumCounts = async (albumId: string) => {
    const uid = requireAdminUid();
    const snap = await getDocs(query(collection(db, 'mediaAlbums', albumId, 'items'), limit(200)));
    let photoCount = 0;
    let videoCount = 0;
    snap.forEach((d) => {
      const item = d.data() as MediaGalleryItem;
      if (item.type === 'video') videoCount += 1;
      else photoCount += 1;
    });
    await updateDoc(doc(db, 'mediaAlbums', albumId), {
      photoCount,
      videoCount,
      updatedAt: serverTimestamp(),
      updatedBy: uid,
    });
  };

  const saveMediaItem = async (albumId: string, item: MediaGalleryItem, isNew = false) => {
    const uid = requireAdminUid();
    const safeItemId = item.id.replace(/[^a-zA-Z0-9_-]/g, '-').slice(0, 80);
    const path = `mediaAlbums/${albumId}/items/${safeItemId}`;
    try {
      if (isNew) {
        await setDoc(doc(db, 'mediaAlbums', albumId, 'items', safeItemId), {
          type: item.type,
          title: item.title.trim().slice(0, 160),
          caption: item.caption.trim().slice(0, 600),
          alt: item.alt.trim().slice(0, 300),
          url: item.url.trim().slice(0, 600),
          storagePath: (item.storagePath ?? '').trim().slice(0, 300),
          youtubeId: (item.youtubeId ?? '').trim().slice(0, 40),
          dateLabel: (item.dateLabel ?? '').trim().slice(0, 80),
          isIllustrative: Boolean(item.isIllustrative),
          sortOrder: item.sortOrder ?? 1,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
          updatedBy: uid,
        });
      } else {
        await updateDoc(doc(db, 'mediaAlbums', albumId, 'items', safeItemId), {
          type: item.type,
          title: item.title.trim().slice(0, 160),
          caption: item.caption.trim().slice(0, 600),
          alt: item.alt.trim().slice(0, 300),
          url: item.url.trim().slice(0, 600),
          storagePath: (item.storagePath ?? '').trim().slice(0, 300),
          youtubeId: (item.youtubeId ?? '').trim().slice(0, 40),
          dateLabel: (item.dateLabel ?? '').trim().slice(0, 80),
          isIllustrative: Boolean(item.isIllustrative),
          sortOrder: item.sortOrder ?? 1,
          updatedAt: serverTimestamp(),
          updatedBy: uid,
        });
      }
      await recalculateAlbumCounts(albumId);
      await refreshAlbums();
    } catch (error) {
      handleFirestoreError(error, isNew ? OperationType.CREATE : OperationType.UPDATE, path);
    }
  };

  const deleteMediaItem = async (albumId: string, item: MediaGalleryItem) => {
    requireAdminUid();
    const path = `mediaAlbums/${albumId}/items/${item.id}`;
    try {
      if (item.storagePath) await deleteAssetFromStorage(item.storagePath);
      await deleteDoc(doc(db, 'mediaAlbums', albumId, 'items', item.id));
      await recalculateAlbumCounts(albumId);
      await refreshAlbums();
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, path);
    }
  };

  const seedInitialAlbums = async () => {
    requireAdminUid();
    for (const album of DEFAULT_MEDIA_ALBUMS) {
      await saveMediaAlbum(album, true);
      const items = DEFAULT_ALBUM_ITEMS[album.id] ?? [];
      for (const item of items) {
        await saveMediaItem(album.id, item, true);
      }
    }
    await refreshAlbums();
  };

  return (
    <SiteDataContext.Provider
      value={{
        authReady,
        user,
        isAdmin,
        loadingData,
        siteConfig,
        admissionCycle,
        houses,
        dailySchedule,
        recognitionItems,
        heroCopy,
        aboutCopy,
        mediaAlbums,
        isUsingCloudData,
        refreshAll: () => loadPublicData(isAdmin),
        refreshAlbums,
        loadAlbumItems,
        saveSiteConfig,
        saveAdmissionCycle,
        saveContentSection,
        saveMediaAlbum,
        deleteMediaAlbum,
        saveMediaItem,
        deleteMediaItem,
        seedInitialAlbums,
      }}
    >
      {children}
    </SiteDataContext.Provider>
  );
}

export function useSiteData() {
  const ctx = useContext(SiteDataContext);
  if (!ctx) {
    throw new Error('useSiteData must be used inside SiteDataProvider');
  }
  return ctx;
}
