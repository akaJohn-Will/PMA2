import { onAuthStateChanged, User } from 'firebase/auth';
import {
  addDoc,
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
  useMemo,
  useState,
} from 'react';
import {
  AdmissionCycleData,
  AuditLogRecord,
  CADET_HOUSES,
  CadetHouse,
  DAILY_SCHEDULE_DEFAULT,
  DailyScheduleItem,
  DEFAULT_ADMISSION_CYCLE,
  DEFAULT_ALBUM_ITEMS,
  DEFAULT_MEDIA_ALBUMS,
  DEFAULT_SITE_CONFIG,
  DocumentAssetItem,
  InquiryCategory,
  InquiryRecord,
  InquiryResponseRecord,
  InquiryStatus,
  MediaAlbum,
  MediaGalleryItem,
  SiteConfigData,
} from '../data/pmaData';
import {
  AdminRole,
  auth,
  BOOTSTRAPPED_ADMIN_EMAIL,
  db,
  deleteAssetFromStorage,
  handleFirestoreError,
  OperationType,
  testConnection,
} from '../lib/firebase';

export type ContentStatus = 'draft' | 'published' | 'archived';

export interface ContentSectionData {
  heading: string;
  subheading?: string;
  body?: string;
  status?: ContentStatus;
  items?: unknown[];
}

export interface RecognitionItem {
  id: string;
  category: 'leadership' | 'awards';
  kicker: string;
  title: string;
  desc: string;
}

export interface StaffUserRecord {
  uid: string;
  email: string;
  role: AdminRole;
  createdAt?: unknown;
  createdBy?: string;
}

export interface SubmitInquiryPayload {
  name: string;
  email: string;
  phone?: string;
  category: InquiryCategory;
  subject: string;
  message: string;
}

export const DEFAULT_RECOGNITION_ITEMS: RecognitionItem[] = [
  {
    id: 'inter-divisional-drill-trophy',
    category: 'awards',
    kicker: 'DRILL & DISCIPLINE · CONFIRMED PHOTO',
    title: 'Inter Divisional Drill Competition Trophy',
    desc: 'Awarded during inter-divisional drill competition at Pakistan Marine Academy, Karachi, reflecting squad precision, turnout, and collective leadership.',
  },
  {
    id: 'cadet-appointments',
    category: 'leadership',
    kicker: 'CADET APPOINTMENTS · EDITABLE',
    title: 'Cadet Leadership Appointments',
    desc: 'Editable slot for official cadet appointment roles and house leadership structure. Add verified official titles once confirmed by PMA.',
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
  userRole: AdminRole | null;
  isAdmin: boolean;
  isSuperAdmin: boolean;
  isFullAdmin: boolean;
  canEditContent: boolean;
  canEditAdmissions: boolean;
  loadingData: boolean;
  siteConfig: SiteConfigData;
  admissionCycle: AdmissionCycleData;
  admissionCyclesList: AdmissionCycleData[];
  houses: CadetHouse[];
  dailySchedule: DailyScheduleItem[];
  recognitionItems: RecognitionItem[];
  heroCopy: { heading: string; subheading: string; status?: ContentStatus };
  aboutCopy: { heading: string; body: string; status?: ContentStatus };
  mediaAlbums: MediaAlbum[];
  documents: DocumentAssetItem[];
  isUsingCloudData: {
    siteConfig: boolean;
    admissionCycle: boolean;
    mediaAlbums: boolean;
    documents: boolean;
  };
  refreshAll: () => Promise<void>;
  refreshAlbums: () => Promise<void>;
  refreshDocuments: () => Promise<void>;
  loadAlbumItems: (albumId: string) => Promise<MediaGalleryItem[]>;
  saveSiteConfig: (data: SiteConfigData) => Promise<void>;
  saveAdmissionCycle: (data: AdmissionCycleData, cycleId?: string) => Promise<string>;
  setActiveCycle: (cycle: AdmissionCycleData) => Promise<void>;
  saveContentSection: (
    sectionId: 'hero' | 'about' | 'cadetHouses' | 'dailySchedule' | 'leadershipAwards',
    data: ContentSectionData
  ) => Promise<void>;
  saveMediaAlbum: (
    album: Omit<MediaAlbum, 'photoCount' | 'videoCount'> & {
      photoCount?: number;
      videoCount?: number;
    },
    isNew?: boolean
  ) => Promise<void>;
  deleteMediaAlbum: (albumId: string, coverStoragePath?: string) => Promise<void>;
  saveMediaItem: (albumId: string, item: MediaGalleryItem, isNew?: boolean) => Promise<void>;
  deleteMediaItem: (albumId: string, item: MediaGalleryItem) => Promise<void>;
  seedInitialAlbums: () => Promise<void>;
  saveDocument: (docItem: DocumentAssetItem, isNew?: boolean) => Promise<void>;
  deleteDocument: (docId: string, storagePath?: string) => Promise<void>;
  submitInquiry: (payload: SubmitInquiryPayload) => Promise<string>;
  loadInquiries: () => Promise<InquiryRecord[]>;
  updateInquiryStatus: (
    inquiryId: string,
    status: InquiryStatus,
    assignedTo?: string
  ) => Promise<void>;
  loadInquiryResponses: (inquiryId: string) => Promise<InquiryResponseRecord[]>;
  addInquiryResponse: (
    inquiryId: string,
    note: string,
    deliveryMode: 'internal_note' | 'manual_email_logged'
  ) => Promise<void>;
  loadAuditLogs: () => Promise<AuditLogRecord[]>;
  loadStaffUsers: () => Promise<StaffUserRecord[]>;
  saveStaffUser: (uid: string, email: string, role: AdminRole, isNew?: boolean) => Promise<void>;
  deleteStaffUser: (uid: string) => Promise<void>;
}

const SiteDataContext = createContext<SiteDataContextValue | null>(null);

export function SiteDataProvider({ children }: { children: ReactNode }) {
  const [authReady, setAuthReady] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [userRole, setUserRole] = useState<AdminRole | null>(null);
  const [loadingData, setLoadingData] = useState(true);

  const [siteConfig, setSiteConfig] = useState<SiteConfigData>(DEFAULT_SITE_CONFIG);
  const [admissionCycle, setAdmissionCycle] = useState<AdmissionCycleData>(DEFAULT_ADMISSION_CYCLE);
  const [admissionCyclesList, setAdmissionCyclesList] = useState<AdmissionCycleData[]>([
    DEFAULT_ADMISSION_CYCLE,
  ]);
  const [houses, setHouses] = useState<CadetHouse[]>(CADET_HOUSES);
  const [dailySchedule, setDailySchedule] = useState<DailyScheduleItem[]>(DAILY_SCHEDULE_DEFAULT);
  const [recognitionItems, setRecognitionItems] = useState<RecognitionItem[]>(
    DEFAULT_RECOGNITION_ITEMS
  );
  const [heroCopy, setHeroCopy] = useState<{
    heading: string;
    subheading: string;
    status?: ContentStatus;
  }>({
    heading: 'Pakistan Marine Academy, Karachi',
    subheading:
      'Public-sector maritime training institution under the Ministry of Maritime Affairs, providing pre-sea and post-sea professional training for Merchant Navy cadets and seafarers in accordance with international STCW standards.',
    status: 'published',
  });
  const [aboutCopy, setAboutCopy] = useState<{
    heading: string;
    body: string;
    status?: ContentStatus;
  }>({
    heading: 'About the Academy',
    body: 'Originally established in 1962 and permanently located on a 136-acre waterfront campus at Hawksbay Road, Mauripur, Karachi, Pakistan Marine Academy operates under the Federal Ministry of Maritime Affairs and is affiliated with NED University of Engineering & Technology for its two-year pre-sea Associate Degree programs.',
    status: 'published',
  });
  const [mediaAlbums, setMediaAlbums] = useState<MediaAlbum[]>(DEFAULT_MEDIA_ALBUMS);
  const [documents, setDocuments] = useState<DocumentAssetItem[]>([]);
  const [isUsingCloudData, setIsUsingCloudData] = useState({
    siteConfig: false,
    admissionCycle: false,
    mediaAlbums: false,
    documents: false,
  });

  const isSuperAdmin = userRole === 'super_admin';
  const isFullAdmin = userRole === 'super_admin' || userRole === 'admin';
  const canEditContent =
    userRole === 'super_admin' || userRole === 'admin' || userRole === 'content_editor';
  const canEditAdmissions =
    userRole === 'super_admin' || userRole === 'admin' || userRole === 'admissions_editor';
  const isAdmin = userRole !== null;

  const roleFlags = useMemo(
    () => ({ isAdmin, isSuperAdmin, isFullAdmin, canEditContent, canEditAdmissions }),
    [isAdmin, isSuperAdmin, isFullAdmin, canEditContent, canEditAdmissions]
  );

  // 1. Test connection once & resolve Auth + RBAC role
  useEffect(() => {
    void testConnection();
    const unsub = onAuthStateChanged(auth, async (nextUser) => {
      setUser(nextUser);
      if (!nextUser) {
        setUserRole(null);
        setAuthReady(true);
        return;
      }
      if (nextUser.emailVerified && nextUser.email === BOOTSTRAPPED_ADMIN_EMAIL) {
        setUserRole('super_admin');
        setAuthReady(true);
        return;
      }
      if (!nextUser.emailVerified) {
        setUserRole(null);
        setAuthReady(true);
        return;
      }
      try {
        const adminDoc = await getDoc(doc(db, 'admins', nextUser.uid));
        if (adminDoc.exists()) {
          const data = adminDoc.data() as { role?: AdminRole };
          const validRoles: AdminRole[] = [
            'super_admin',
            'admin',
            'content_editor',
            'admissions_editor',
          ];
          setUserRole(data.role && validRoles.includes(data.role) ? data.role : null);
        } else {
          setUserRole(null);
        }
      } catch {
        setUserRole(null);
      } finally {
        setAuthReady(true);
      }
    });
    return unsub;
  }, []);

  const mergeAdmissionCycle = (id: string, d: Partial<AdmissionCycleData>): AdmissionCycleData => ({
    ...DEFAULT_ADMISSION_CYCLE,
    ...d,
    id,
    eligibilityRules: {
      ...DEFAULT_ADMISSION_CYCLE.eligibilityRules,
      ...(d.eligibilityRules ?? {}),
    },
    prospectus: {
      ...DEFAULT_ADMISSION_CYCLE.prospectus,
      ...(d.prospectus ?? {}),
    },
  });

  // 2. Load public CMS data from Firestore
  const loadPublicData = useCallback(async (role: AdminRole | null) => {
    const canSeeAllContent = role === 'super_admin' || role === 'admin' || role === 'content_editor';
    const hasAdmin = role !== null;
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
        // Use defaults
      }

      // AdmissionCycles (load current + list for admin cycle switcher)
      try {
        const cyclesSnap = await getDocs(query(collection(db, 'admissionCycles'), limit(20)));
        if (!cyclesSnap.empty) {
          const list: AdmissionCycleData[] = cyclesSnap.docs.map((docSnap) =>
            mergeAdmissionCycle(docSnap.id, docSnap.data() as Partial<AdmissionCycleData>)
          );
          setAdmissionCyclesList(list);
          const currentDoc =
            list.find((c) => c.id === 'current') ?? list.find((c) => c.isActive) ?? list[0];
          if (currentDoc) {
            setAdmissionCycle(currentDoc);
            setIsUsingCloudData((prev) => ({ ...prev, admissionCycle: true }));
          }
        }
      } catch {
        // Fallback single-doc fetch
        try {
          const snap = await getDoc(doc(db, 'admissionCycles', 'current'));
          if (snap.exists()) {
            const merged = mergeAdmissionCycle(
              snap.id,
              snap.data() as Partial<AdmissionCycleData>
            );
            setAdmissionCycle(merged);
            setAdmissionCyclesList([merged]);
            setIsUsingCloudData((prev) => ({ ...prev, admissionCycle: true }));
          }
        } catch {
          // Use defaults
        }
      }

      // Content Sections
      try {
        const snap = await getDocs(query(collection(db, 'contentSections'), limit(20)));
        snap.forEach((docSnap) => {
          const d = docSnap.data() as ContentSectionData;
          if (!canSeeAllContent && d.status && d.status !== 'published') return;
          if (docSnap.id === 'hero' && d.heading) {
            setHeroCopy((prev) => ({
              heading: d.heading,
              subheading: d.subheading ?? prev.subheading,
              status: d.status ?? 'published',
            }));
          } else if (docSnap.id === 'about' && d.heading) {
            setAboutCopy((prev) => ({
              heading: d.heading,
              body: d.body ?? prev.body,
              status: d.status ?? 'published',
            }));
          } else if (docSnap.id === 'cadetHouses' && Array.isArray(d.items) && d.items.length > 0) {
            setHouses(d.items as CadetHouse[]);
          } else if (
            docSnap.id === 'dailySchedule' &&
            Array.isArray(d.items) &&
            d.items.length > 0
          ) {
            setDailySchedule(d.items as DailyScheduleItem[]);
          } else if (
            docSnap.id === 'leadershipAwards' &&
            Array.isArray(d.items) &&
            d.items.length > 0
          ) {
            setRecognitionItems(d.items as RecognitionItem[]);
          }
        });
      } catch {
        // Use defaults
      }

      // Media Albums
      try {
        const albumsQuery = canSeeAllContent
          ? query(collection(db, 'mediaAlbums'), orderBy('sortOrder', 'asc'), limit(50))
          : query(collection(db, 'mediaAlbums'), where('published', '==', true), limit(50));
        const snap = await getDocs(albumsQuery);
        if (!snap.empty) {
          const fetched: MediaAlbum[] = snap.docs.map((docSnap) => ({
            id: docSnap.id,
            ...(docSnap.data() as Omit<MediaAlbum, 'id'>),
          }));
          fetched.sort((a, b) => (a.sortOrder ?? 999) - (b.sortOrder ?? 999));
          setMediaAlbums(fetched);
          setIsUsingCloudData((prev) => ({ ...prev, mediaAlbums: true }));
        }
      } catch {
        // Keep verified default albums
      }

      // Documents
      try {
        const docsQuery = hasAdmin
          ? query(collection(db, 'documents'), limit(100))
          : query(collection(db, 'documents'), where('published', '==', true), limit(100));
        const snap = await getDocs(docsQuery);
        const fetchedDocs: DocumentAssetItem[] = snap.docs.map((docSnap) => ({
          id: docSnap.id,
          ...(docSnap.data() as Omit<DocumentAssetItem, 'id'>),
        }));
        setDocuments(fetchedDocs);
        if (!snap.empty) {
          setIsUsingCloudData((prev) => ({ ...prev, documents: true }));
        }
      } catch {
        // Keep empty list; DownloadsPage falls back to DOWNLOAD_ITEMS
      }
    } finally {
      setLoadingData(false);
    }
  }, []);

  useEffect(() => {
    if (!authReady) return;
    void loadPublicData(userRole);
  }, [authReady, userRole, loadPublicData]);

  const recordAuditLog = useCallback(
    async (action: string, targetType: string, targetId: string, summary: string) => {
      const currentUser = auth.currentUser;
      if (!currentUser || !isAdmin) return;
      try {
        await addDoc(collection(db, 'auditLogs'), {
          action: action.slice(0, 120),
          targetType: targetType.slice(0, 80),
          targetId: targetId.replace(/[^a-zA-Z0-9_-]/g, '-').slice(0, 128) || 'unknown',
          summary: summary.slice(0, 500),
          actorUid: currentUser.uid,
          actorEmail: (currentUser.email ?? 'unknown').slice(0, 160),
          createdAt: serverTimestamp(),
        });
      } catch {
        // Never block primary admin action if audit write fails
      }
    },
    [isAdmin]
  );

  const requireRoleUid = (allowed: boolean, roleDesc: string) => {
    const uid = auth.currentUser?.uid;
    if (!uid || !allowed) {
      throw new Error(`Permission denied: ${roleDesc} role required.`);
    }
    return uid;
  };

  const refreshAlbums = useCallback(async () => {
    try {
      const albumsQuery = canEditContent
        ? query(collection(db, 'mediaAlbums'), limit(50))
        : query(collection(db, 'mediaAlbums'), where('published', '==', true), limit(50));
      const snap = await getDocs(albumsQuery);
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
  }, [canEditContent]);

  const refreshDocuments = useCallback(async () => {
    try {
      const docsQuery = isAdmin
        ? query(collection(db, 'documents'), limit(100))
        : query(collection(db, 'documents'), where('published', '==', true), limit(100));
      const snap = await getDocs(docsQuery);
      const fetched: DocumentAssetItem[] = snap.docs.map((docSnap) => ({
        id: docSnap.id,
        ...(docSnap.data() as Omit<DocumentAssetItem, 'id'>),
      }));
      setDocuments(fetched);
      setIsUsingCloudData((prev) => ({ ...prev, documents: !snap.empty }));
    } catch (error) {
      handleFirestoreError(error, OperationType.LIST, 'documents');
    }
  }, [isAdmin]);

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

  const saveSiteConfig = async (data: SiteConfigData) => {
    const uid = requireRoleUid(isFullAdmin, 'Administrator');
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
      await recordAuditLog('update_site_config', 'siteConfig', 'main', 'Updated site configuration, status, and links.');
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, path);
    }
  };

  const buildCyclePayload = (data: AdmissionCycleData, uid: string) => ({
    cycleName: data.cycleName.trim().slice(0, 160),
    cadetBatchLabel: (data.cadetBatchLabel ?? '').trim().slice(0, 120),
    gp3BatchLabel: (data.gp3BatchLabel ?? '').trim().slice(0, 120),
    applicationStatus: data.applicationStatus,
    applicationUrl: (data.applicationUrl ?? '').trim().slice(0, 400),
    openDate: (data.openDate ?? '').trim().slice(0, 20),
    closeDate: (data.closeDate ?? '').trim().slice(0, 20),
    testDate: (data.testDate ?? '').trim().slice(0, 20),
    ageCutoffDate: data.ageCutoffDate.trim().slice(0, 10),
    slipTimingNote: (data.slipTimingNote ?? '').trim().slice(0, 400),
    petInterviewNote: (data.petInterviewNote ?? '').trim().slice(0, 600),
    admissionAdUrl: (data.admissionAdUrl ?? '').trim().slice(0, 600),
    isActive: Boolean(data.isActive ?? true),
    ntsCentres: data.ntsCentres.map((c) => c.trim()).filter(Boolean).slice(0, 30),
    petStandards: data.petStandards.slice(0, 20),
    eligibilityRules: data.eligibilityRules,
    prospectus: data.prospectus,
    updatedAt: serverTimestamp(),
    updatedBy: uid,
  });

  const saveAdmissionCycle = async (data: AdmissionCycleData, cycleId?: string): Promise<string> => {
    const uid = requireRoleUid(canEditAdmissions, 'Admissions Editor or Admin');
    const safeId = (cycleId || data.id || 'current').replace(/[^a-zA-Z0-9_-]/g, '-').slice(0, 80);
    const path = `admissionCycles/${safeId}`;
    try {
      const payload = buildCyclePayload(data, uid);
      await setDoc(doc(db, 'admissionCycles', safeId), payload);

      const savedRecord: AdmissionCycleData = { ...data, id: safeId };
      if (safeId === 'current') {
        setAdmissionCycle(savedRecord);
      }
      setAdmissionCyclesList((prev) => {
        const exists = prev.some((c) => c.id === safeId);
        return exists ? prev.map((c) => (c.id === safeId ? savedRecord : c)) : [...prev, savedRecord];
      });
      setIsUsingCloudData((prev) => ({ ...prev, admissionCycle: true }));
      await recordAuditLog(
        'save_admission_cycle',
        'admissionCycles',
        safeId,
        `Saved cycle "${data.cycleName}" (${data.applicationStatus}).`
      );
      return safeId;
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, path);
      return safeId;
    }
  };

  const setActiveCycle = async (cycle: AdmissionCycleData) => {
    const uid = requireRoleUid(canEditAdmissions, 'Admissions Editor or Admin');
    try {
      const payload = buildCyclePayload({ ...cycle, isActive: true }, uid);
      await setDoc(doc(db, 'admissionCycles', 'current'), payload);
      const activeRecord: AdmissionCycleData = { ...cycle, id: 'current', isActive: true };
      setAdmissionCycle(activeRecord);
      setAdmissionCyclesList((prev) => {
        const hasCurrent = prev.some((c) => c.id === 'current');
        return hasCurrent
          ? prev.map((c) => (c.id === 'current' ? activeRecord : c))
          : [activeRecord, ...prev];
      });
      setIsUsingCloudData((prev) => ({ ...prev, admissionCycle: true }));
      await recordAuditLog(
        'activate_admission_cycle',
        'admissionCycles',
        'current',
        `Activated cycle "${cycle.cycleName}" as live site reference.`
      );
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, 'admissionCycles/current');
    }
  };

  const saveContentSection = async (
    sectionId: 'hero' | 'about' | 'cadetHouses' | 'dailySchedule' | 'leadershipAwards',
    data: ContentSectionData
  ) => {
    const uid = requireRoleUid(canEditContent, 'Content Editor or Admin');
    const path = `contentSections/${sectionId}`;
    try {
      const payload: Record<string, unknown> = {
        heading: data.heading.trim().slice(0, 200),
        status: data.status ?? 'published',
        updatedAt: serverTimestamp(),
        updatedBy: uid,
      };
      if (data.subheading !== undefined) payload.subheading = data.subheading.trim().slice(0, 600);
      if (data.body !== undefined) payload.body = data.body.trim().slice(0, 4000);
      if (data.items !== undefined) payload.items = data.items.slice(0, 40);

      await setDoc(doc(db, 'contentSections', sectionId), payload);

      if (sectionId === 'hero') {
        setHeroCopy((prev) => ({
          heading: data.heading,
          subheading: data.subheading ?? prev.subheading,
          status: data.status ?? 'published',
        }));
      } else if (sectionId === 'about') {
        setAboutCopy((prev) => ({
          heading: data.heading,
          body: data.body ?? prev.body,
          status: data.status ?? 'published',
        }));
      } else if (sectionId === 'cadetHouses' && Array.isArray(data.items)) {
        setHouses(data.items as CadetHouse[]);
      } else if (sectionId === 'dailySchedule' && Array.isArray(data.items)) {
        setDailySchedule(data.items as DailyScheduleItem[]);
      } else if (sectionId === 'leadershipAwards' && Array.isArray(data.items)) {
        setRecognitionItems(data.items as RecognitionItem[]);
      }
      await recordAuditLog(
        'update_content_section',
        'contentSections',
        sectionId,
        `Updated "${sectionId}" (${data.status ?? 'published'}).`
      );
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
    const uid = requireRoleUid(canEditContent, 'Content Editor or Admin');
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
      await recordAuditLog(
        isNew ? 'create_album' : 'update_album',
        'mediaAlbums',
        safeId,
        `${isNew ? 'Created' : 'Updated'} album "${album.title}" (${album.published ? 'published' : 'draft'}).`
      );
    } catch (error) {
      handleFirestoreError(error, isNew ? OperationType.CREATE : OperationType.UPDATE, path);
    }
  };

  const deleteMediaAlbum = async (albumId: string, coverStoragePath?: string) => {
    requireRoleUid(isFullAdmin, 'Administrator');
    const path = `mediaAlbums/${albumId}`;
    try {
      const itemsSnap = await getDocs(
        query(collection(db, 'mediaAlbums', albumId, 'items'), limit(100))
      );
      for (const itemDoc of itemsSnap.docs) {
        const d = itemDoc.data() as MediaGalleryItem;
        if (d.storagePath) await deleteAssetFromStorage(d.storagePath);
        await deleteDoc(doc(db, 'mediaAlbums', albumId, 'items', itemDoc.id));
      }
      if (coverStoragePath) await deleteAssetFromStorage(coverStoragePath);
      await deleteDoc(doc(db, 'mediaAlbums', albumId));
      setMediaAlbums((prev) => prev.filter((a) => a.id !== albumId));
      await recordAuditLog('delete_album', 'mediaAlbums', albumId, `Deleted album "${albumId}" and its items.`);
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, path);
    }
  };

  const recalculateAlbumCounts = async (albumId: string) => {
    const uid = requireRoleUid(canEditContent, 'Content Editor or Admin');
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
    const uid = requireRoleUid(canEditContent, 'Content Editor or Admin');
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
          posterUrl: (item.posterUrl ?? '').trim().slice(0, 600),
          storagePath: (item.storagePath ?? '').trim().slice(0, 300),
          youtubeId: (item.youtubeId ?? '').trim().slice(0, 40),
          dateLabel: (item.dateLabel ?? '').trim().slice(0, 80),
          featured: Boolean(item.featured),
          published: item.published ?? true,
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
          posterUrl: (item.posterUrl ?? '').trim().slice(0, 600),
          storagePath: (item.storagePath ?? '').trim().slice(0, 300),
          youtubeId: (item.youtubeId ?? '').trim().slice(0, 40),
          dateLabel: (item.dateLabel ?? '').trim().slice(0, 80),
          featured: Boolean(item.featured),
          published: item.published ?? true,
          isIllustrative: Boolean(item.isIllustrative),
          sortOrder: item.sortOrder ?? 1,
          updatedAt: serverTimestamp(),
          updatedBy: uid,
        });
      }
      await recalculateAlbumCounts(albumId);
      await refreshAlbums();
      await recordAuditLog(
        isNew ? 'create_media_item' : 'update_media_item',
        'mediaItem',
        safeItemId,
        `${isNew ? 'Added' : 'Updated'} ${item.type} "${item.title}" in album "${albumId}".`
      );
    } catch (error) {
      handleFirestoreError(error, isNew ? OperationType.CREATE : OperationType.UPDATE, path);
    }
  };

  const deleteMediaItem = async (albumId: string, item: MediaGalleryItem) => {
    requireRoleUid(canEditContent, 'Content Editor or Admin');
    const path = `mediaAlbums/${albumId}/items/${item.id}`;
    try {
      if (item.storagePath) await deleteAssetFromStorage(item.storagePath);
      await deleteDoc(doc(db, 'mediaAlbums', albumId, 'items', item.id));
      await recalculateAlbumCounts(albumId);
      await refreshAlbums();
      await recordAuditLog('delete_media_item', 'mediaItem', item.id, `Removed "${item.title}" from "${albumId}".`);
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, path);
    }
  };

  const seedInitialAlbums = async () => {
    requireRoleUid(canEditContent, 'Content Editor or Admin');
    for (const album of DEFAULT_MEDIA_ALBUMS) {
      await saveMediaAlbum(album, true);
      const items = DEFAULT_ALBUM_ITEMS[album.id] ?? [];
      for (const item of items) {
        await saveMediaItem(album.id, item, true);
      }
    }
    await refreshAlbums();
    await recordAuditLog('seed_albums', 'mediaAlbums', 'all', 'Seeded verified default PMA media albums.');
  };

  const saveDocument = async (docItem: DocumentAssetItem, isNew = false) => {
    const uid = requireRoleUid(canEditContent || canEditAdmissions, 'Editor or Admin');
    const safeId = docItem.id.replace(/[^a-zA-Z0-9_-]/g, '-').slice(0, 80);
    const path = `documents/${safeId}`;
    try {
      if (isNew) {
        await setDoc(doc(db, 'documents', safeId), {
          title: docItem.title.trim().slice(0, 200),
          sectionId: docItem.sectionId,
          category: docItem.category.trim().slice(0, 100),
          description: docItem.description.trim().slice(0, 800),
          href: docItem.href.trim().slice(0, 600),
          storagePath: (docItem.storagePath ?? '').trim().slice(0, 300),
          fileSize: (docItem.fileSize ?? '').trim().slice(0, 40),
          published: Boolean(docItem.published),
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
          updatedBy: uid,
        });
      } else {
        await updateDoc(doc(db, 'documents', safeId), {
          title: docItem.title.trim().slice(0, 200),
          sectionId: docItem.sectionId,
          category: docItem.category.trim().slice(0, 100),
          description: docItem.description.trim().slice(0, 800),
          href: docItem.href.trim().slice(0, 600),
          storagePath: (docItem.storagePath ?? '').trim().slice(0, 300),
          fileSize: (docItem.fileSize ?? '').trim().slice(0, 40),
          published: Boolean(docItem.published),
          updatedAt: serverTimestamp(),
          updatedBy: uid,
        });
      }
      await refreshDocuments();
      await recordAuditLog(
        isNew ? 'create_document' : 'update_document',
        'documents',
        safeId,
        `${isNew ? 'Created' : 'Updated'} document "${docItem.title}".`
      );
    } catch (error) {
      handleFirestoreError(error, isNew ? OperationType.CREATE : OperationType.UPDATE, path);
    }
  };

  const deleteDocument = async (docId: string, storagePath?: string) => {
    requireRoleUid(isFullAdmin, 'Administrator');
    const path = `documents/${docId}`;
    try {
      if (storagePath) await deleteAssetFromStorage(storagePath);
      await deleteDoc(doc(db, 'documents', docId));
      setDocuments((prev) => prev.filter((d) => d.id !== docId));
      await recordAuditLog('delete_document', 'documents', docId, `Deleted document "${docId}".`);
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, path);
    }
  };

  // Public inquiry submission (strictly matches Firestore rules)
  const submitInquiry = async (payload: SubmitInquiryPayload): Promise<string> => {
    const cleanPayload: Record<string, unknown> = {
      name: payload.name.trim().slice(0, 120),
      email: payload.email.trim().toLowerCase().slice(0, 160),
      category: payload.category,
      subject: payload.subject.trim().slice(0, 180),
      message: payload.message.trim().slice(0, 2500),
      status: 'new',
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    };
    if (payload.phone && payload.phone.trim()) {
      cleanPayload.phone = payload.phone.trim().slice(0, 40);
    }
    const ref = await addDoc(collection(db, 'inquiries'), cleanPayload);
    return ref.id;
  };

  const loadInquiries = useCallback(async (): Promise<InquiryRecord[]> => {
    requireRoleUid(canEditAdmissions, 'Admissions Editor or Admin');
    try {
      const snap = await getDocs(
        query(collection(db, 'inquiries'), orderBy('createdAt', 'desc'), limit(100))
      );
      return snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<InquiryRecord, 'id'>) }));
    } catch (error) {
      handleFirestoreError(error, OperationType.LIST, 'inquiries');
      return [];
    }
  }, [canEditAdmissions]);

  const updateInquiryStatus = async (
    inquiryId: string,
    status: InquiryStatus,
    assignedTo?: string
  ) => {
    requireRoleUid(canEditAdmissions, 'Admissions Editor or Admin');
    const path = `inquiries/${inquiryId}`;
    try {
      const patch: Record<string, unknown> = { status, updatedAt: serverTimestamp() };
      if (assignedTo !== undefined) patch.assignedTo = assignedTo.slice(0, 128);
      await updateDoc(doc(db, 'inquiries', inquiryId), patch);
      await recordAuditLog('update_inquiry_status', 'inquiries', inquiryId, `Marked inquiry ${inquiryId} as "${status}".`);
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, path);
    }
  };

  const loadInquiryResponses = useCallback(
    async (inquiryId: string): Promise<InquiryResponseRecord[]> => {
      requireRoleUid(canEditAdmissions, 'Admissions Editor or Admin');
      try {
        const snap = await getDocs(
          query(
            collection(db, 'inquiryResponses'),
            where('inquiryId', '==', inquiryId),
            limit(50)
          )
        );
        return snap.docs.map((d) => ({
          id: d.id,
          ...(d.data() as Omit<InquiryResponseRecord, 'id'>),
        }));
      } catch (error) {
        handleFirestoreError(error, OperationType.LIST, 'inquiryResponses');
        return [];
      }
    },
    [canEditAdmissions]
  );

  const addInquiryResponse = async (
    inquiryId: string,
    note: string,
    deliveryMode: 'internal_note' | 'manual_email_logged'
  ) => {
    const uid = requireRoleUid(canEditAdmissions, 'Admissions Editor or Admin');
    const email = (auth.currentUser?.email ?? 'unknown').slice(0, 160);
    try {
      await addDoc(collection(db, 'inquiryResponses'), {
        inquiryId,
        note: note.trim().slice(0, 2500),
        deliveryMode,
        respondedBy: uid,
        respondedByEmail: email,
        createdAt: serverTimestamp(),
      });
      await recordAuditLog(
        'add_inquiry_response',
        'inquiryResponses',
        inquiryId,
        `Logged ${deliveryMode} on inquiry ${inquiryId}.`
      );
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, 'inquiryResponses');
    }
  };

  const loadAuditLogs = useCallback(async (): Promise<AuditLogRecord[]> => {
    if (!isFullAdmin) return [];
    try {
      const snap = await getDocs(
        query(collection(db, 'auditLogs'), orderBy('createdAt', 'desc'), limit(100))
      );
      return snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<AuditLogRecord, 'id'>) }));
    } catch (error) {
      handleFirestoreError(error, OperationType.LIST, 'auditLogs');
      return [];
    }
  }, [isFullAdmin]);

  const loadStaffUsers = useCallback(async (): Promise<StaffUserRecord[]> => {
    if (!isFullAdmin) return [];
    try {
      const snap = await getDocs(query(collection(db, 'admins'), limit(50)));
      return snap.docs.map((d) => ({
        uid: d.id,
        ...(d.data() as Omit<StaffUserRecord, 'uid'>),
      }));
    } catch (error) {
      handleFirestoreError(error, OperationType.LIST, 'admins');
      return [];
    }
  }, [isFullAdmin]);

  const saveStaffUser = async (uid: string, email: string, role: AdminRole, isNew = false) => {
    const actorUid = requireRoleUid(isSuperAdmin, 'Super Admin');
    const safeUid = uid.trim();
    if (!/^[a-zA-Z0-9_-]{1,128}$/.test(safeUid)) {
      throw new Error('Firebase Auth UID must contain only letters, numbers, hyphens, or underscores.');
    }
    const cleanEmail = email.trim().toLowerCase().slice(0, 160);
    if (!cleanEmail.includes('@')) {
      throw new Error('Please enter a valid staff email address.');
    }
    try {
      if (isNew) {
        await setDoc(doc(db, 'admins', safeUid), {
          email: cleanEmail,
          role,
          createdAt: serverTimestamp(),
          createdBy: actorUid,
        });
      } else {
        await updateDoc(doc(db, 'admins', safeUid), {
          email: cleanEmail,
          role,
        });
      }
      await recordAuditLog(
        isNew ? 'add_staff_role' : 'update_staff_role',
        'admins',
        safeUid,
        `Set ${cleanEmail} role to "${role}".`
      );
    } catch (error) {
      handleFirestoreError(error, isNew ? OperationType.CREATE : OperationType.UPDATE, `admins/${safeUid}`);
    }
  };

  const deleteStaffUser = async (uid: string) => {
    requireRoleUid(isSuperAdmin, 'Super Admin');
    try {
      await deleteDoc(doc(db, 'admins', uid));
      await recordAuditLog('remove_staff_role', 'admins', uid, `Removed staff access for UID ${uid}.`);
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, `admins/${uid}`);
    }
  };

  return (
    <SiteDataContext.Provider
      value={{
        authReady,
        user,
        userRole,
        ...roleFlags,
        loadingData,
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
        refreshAll: () => loadPublicData(userRole),
        refreshAlbums,
        refreshDocuments,
        loadAlbumItems,
        saveSiteConfig,
        saveAdmissionCycle,
        setActiveCycle,
        saveContentSection,
        saveMediaAlbum,
        deleteMediaAlbum,
        saveMediaItem,
        deleteMediaItem,
        seedInitialAlbums,
        saveDocument,
        deleteDocument,
        submitInquiry,
        loadInquiries,
        updateInquiryStatus,
        loadInquiryResponses,
        addInquiryResponse,
        loadAuditLogs,
        loadStaffUsers,
        saveStaffUser,
        deleteStaffUser,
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
