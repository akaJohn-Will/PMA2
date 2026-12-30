import { AnimatePresence, MotionConfig } from 'framer-motion';
import { Component, ErrorInfo, ReactNode, useCallback, useEffect, useRef } from 'react';
import { HashRouter, Navigate, Route, Routes, useLocation, useNavigate } from 'react-router-dom';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { PageTransition } from './components/PageTransition';
import { SiteDataProvider, useSiteData } from './context/SiteDataContext';
import { AppDestination, MediaAlbum, ROUTE_TITLES, RoutePath } from './data/pmaData';
import { AboutPage } from './pages/AboutPage';
import { AcademicsPage } from './pages/AcademicsPage';
import { AdminPage } from './pages/AdminPage';
import { AdmissionsPage } from './pages/AdmissionsPage';
import { AdmissionsStepsPage } from './pages/AdmissionsStepsPage';
import { AlumniVisitorsPage } from './pages/AlumniVisitorsPage';
import { AthleticsPage } from './pages/AthleticsPage';
import { DownloadsPage } from './pages/DownloadsPage';
import { FacilitiesPage } from './pages/FacilitiesPage';
import { FleetPage } from './pages/FleetPage';
import { HomePage } from './pages/HomePage';
import { HonorBoardPage } from './pages/HonorBoardPage';
import { LeadershipPage } from './pages/LeadershipPage';
import { MarinersSportsPage } from './pages/MarinersSportsPage';
import { MediaAlbumPage } from './pages/MediaAlbumPage';
import { MediaPage } from './pages/MediaPage';
import { NewsroomPage } from './pages/NewsroomPage';
import { ProgramsPage } from './pages/ProgramsPage';
import { RegimentalLifePage } from './pages/RegimentalLifePage';
import { RequestInfoPage } from './pages/RequestInfoPage';
import { SeaYearPage } from './pages/SeaYearPage';
import { VesselsPage } from './pages/VesselsPage';
import { WaterfrontPage } from './pages/WaterfrontPage';

const VALID_ROUTES = new Set<RoutePath>(Object.keys(ROUTE_TITLES) as RoutePath[]);

class AppErrorBoundary extends Component<
  { children: ReactNode },
  { hasError: boolean; message: string }
> {
  constructor(props: { children: ReactNode }) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error: Error) {
    return { hasError: true, message: error.message || 'An unexpected error occurred.' };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Application error:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center p-6 bg-light-surface text-slate-800">
          <div className="max-w-md bg-white border border-slate-300 rounded-md p-6 flex flex-col gap-3">
            <h1 className="font-headline text-headline-md text-[#0B2D63]">Something went wrong</h1>
            <p className="font-body text-sm text-slate-600">{this.state.message}</p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="self-start px-4 py-2 bg-[#0B2D63] text-white text-xs font-label rounded-sm cursor-pointer"
            >
              Reload Page
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

function resolvePageTitle(pathname: string, albums: MediaAlbum[]): string {
  if (VALID_ROUTES.has(pathname as RoutePath)) {
    return ROUTE_TITLES[pathname as RoutePath];
  }
  if (pathname.startsWith('/media/')) {
    const albumId = pathname.replace('/media/', '');
    const album = albums.find((a) => a.id === albumId);
    if (album) return `${album.title} | Media Centre | Pakistan Marine Academy, Karachi`;
    return 'Media Album | Pakistan Marine Academy, Karachi';
  }
  return ROUTE_TITLES['/'];
}

function AppShell() {
  const { mediaAlbums } = useSiteData();
  const location = useLocation();
  const routerNavigate = useNavigate();
  const pendingSectionRef = useRef<string | null>(null);

  useEffect(() => {
    document.title = resolvePageTitle(location.pathname, mediaAlbums);

    const targetId = pendingSectionRef.current;
    pendingSectionRef.current = null;

    if (targetId) {
      // Allow AnimatePresence / PageTransition to mount the target route DOM first
      const timer = window.setTimeout(() => {
        const el = document.getElementById(targetId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        } else {
          window.scrollTo(0, 0);
        }
      }, 320);
      return () => window.clearTimeout(timer);
    }

    window.scrollTo(0, 0);
  }, [location.pathname, mediaAlbums]);

  const handleNavigate = useCallback(
    (to: AppDestination, sectionId?: string) => {
      if (location.pathname === to) {
        if (sectionId) {
          const el = document.getElementById(sectionId);
          if (el) {
            el.scrollIntoView({ behavior: 'smooth', block: 'start' });
            return;
          }
        }
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }

      pendingSectionRef.current = sectionId ?? null;
      routerNavigate(to);
    },
    [location.pathname, routerNavigate]
  );

  return (
    <div className="min-h-screen flex flex-col bg-light-surface text-light-on-surface">
      <Header currentPath={location.pathname} onNavigate={handleNavigate} />
      <main className="flex-1 overflow-x-clip">
        <AnimatePresence mode="wait" initial={false}>
          <Routes location={location} key={location.pathname}>
            <Route
              path="/"
              element={
                <PageTransition>
                  <HomePage onNavigate={handleNavigate} />
                </PageTransition>
              }
            />
            <Route
              path="/about"
              element={
                <PageTransition>
                  <AboutPage onNavigate={handleNavigate} />
                </PageTransition>
              }
            />
            <Route
              path="/about/leadership"
              element={
                <PageTransition>
                  <LeadershipPage onNavigate={handleNavigate} />
                </PageTransition>
              }
            />
            <Route
              path="/about/newsroom"
              element={
                <PageTransition>
                  <NewsroomPage onNavigate={handleNavigate} />
                </PageTransition>
              }
            />
            <Route
              path="/about/alumni-visitors"
              element={
                <PageTransition>
                  <AlumniVisitorsPage onNavigate={handleNavigate} />
                </PageTransition>
              }
            />
            <Route
              path="/admissions"
              element={
                <PageTransition>
                  <AdmissionsPage onNavigate={handleNavigate} />
                </PageTransition>
              }
            />
            <Route
              path="/admissions/steps"
              element={
                <PageTransition>
                  <AdmissionsStepsPage onNavigate={handleNavigate} />
                </PageTransition>
              }
            />
            <Route
              path="/admissions/apply"
              element={
                <PageTransition>
                  <RequestInfoPage onNavigate={handleNavigate} />
                </PageTransition>
              }
            />
            <Route
              path="/academics"
              element={
                <PageTransition>
                  <AcademicsPage onNavigate={handleNavigate} />
                </PageTransition>
              }
            />
            <Route
              path="/academics/programs"
              element={
                <PageTransition>
                  <ProgramsPage onNavigate={handleNavigate} />
                </PageTransition>
              }
            />
            <Route
              path="/regimental-life"
              element={
                <PageTransition>
                  <RegimentalLifePage onNavigate={handleNavigate} />
                </PageTransition>
              }
            />
            <Route
              path="/regimental-life/honor-board"
              element={
                <PageTransition>
                  <HonorBoardPage onNavigate={handleNavigate} />
                </PageTransition>
              }
            />
            <Route
              path="/athletics"
              element={
                <PageTransition>
                  <AthleticsPage onNavigate={handleNavigate} />
                </PageTransition>
              }
            />
            <Route
              path="/athletics/mariners-sports"
              element={
                <PageTransition>
                  <MarinersSportsPage onNavigate={handleNavigate} />
                </PageTransition>
              }
            />
            <Route
              path="/sea-year"
              element={
                <PageTransition>
                  <SeaYearPage onNavigate={handleNavigate} />
                </PageTransition>
              }
            />
            <Route
              path="/sea-year/vessels"
              element={
                <PageTransition>
                  <VesselsPage onNavigate={handleNavigate} />
                </PageTransition>
              }
            />
            <Route
              path="/waterfront"
              element={
                <PageTransition>
                  <WaterfrontPage onNavigate={handleNavigate} />
                </PageTransition>
              }
            />
            <Route
              path="/waterfront/fleet"
              element={
                <PageTransition>
                  <FleetPage onNavigate={handleNavigate} />
                </PageTransition>
              }
            />
            <Route
              path="/facilities"
              element={
                <PageTransition>
                  <FacilitiesPage onNavigate={handleNavigate} />
                </PageTransition>
              }
            />
            <Route
              path="/media"
              element={
                <PageTransition>
                  <MediaPage onNavigate={handleNavigate} />
                </PageTransition>
              }
            />
            <Route
              path="/media/:albumId"
              element={
                <PageTransition>
                  <MediaAlbumPage onNavigate={handleNavigate} />
                </PageTransition>
              }
            />
            <Route
              path="/downloads"
              element={
                <PageTransition>
                  <DownloadsPage onNavigate={handleNavigate} />
                </PageTransition>
              }
            />
            <Route
              path="/admin"
              element={
                <PageTransition>
                  <AdminPage onNavigate={handleNavigate} />
                </PageTransition>
              }
            />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </AnimatePresence>
      </main>
      <Footer onNavigate={handleNavigate} />
    </div>
  );
}

export default function App() {
  return (
    <AppErrorBoundary>
      <MotionConfig reducedMotion="user">
        <SiteDataProvider>
          <HashRouter>
            <AppShell />
          </HashRouter>
        </SiteDataProvider>
      </MotionConfig>
    </AppErrorBoundary>
  );
}
