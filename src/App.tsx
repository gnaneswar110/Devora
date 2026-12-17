import { useCallback, useEffect, useState } from 'react';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { ProjectModal } from './components/ProjectModal';
import { CaseStudySlug, ProjectItem, RoutePath } from './data/studioData';
import { CaseStudyPage } from './pages/CaseStudyPage';
import { ConsultationPage } from './pages/ConsultationPage';
import { PortfolioHomePage } from './pages/PortfolioHomePage';
import { ServicesPackagesPage } from './pages/ServicesPackagesPage';

function resolveRouteFromPath(pathname: string): RoutePath {
  if (pathname === '/services') return '/services';
  if (pathname === '/case-study/aurelia-estate')
    return '/case-study/aurelia-estate';
  if (pathname === '/case-study/shopeasy') return '/case-study/shopeasy';
  if (pathname === '/case-study/the-urban-plate')
    return '/case-study/the-urban-plate';
  if (pathname === '/consultation') return '/consultation';
  return '/';
}

function getCaseStudySlug(route: RoutePath): CaseStudySlug | null {
  if (route === '/case-study/aurelia-estate') return 'aurelia-estate';
  if (route === '/case-study/shopeasy') return 'shopeasy';
  if (route === '/case-study/the-urban-plate') return 'the-urban-plate';
  return null;
}

export default function App() {
  const [currentRoute, setCurrentRoute] = useState<RoutePath>(() =>
    resolveRouteFromPath(window.location.pathname)
  );
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );
  const [preselectedService, setPreselectedService] = useState('');
  const [preselectedBudget, setPreselectedBudget] = useState('');

  useEffect(() => {
    const handlePopState = () => {
      setCurrentRoute(resolveRouteFromPath(window.location.pathname));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = useCallback(
    (route: RoutePath, hash?: string, service?: string) => {
      if (service) {
        setPreselectedService(service);
      }

      const targetUrl = hash ? `${route}#${hash}` : route;
      if (window.location.pathname + window.location.hash !== targetUrl) {
        window.history.pushState({}, '', targetUrl);
      }

      setCurrentRoute(route);

      if (hash) {
        requestAnimationFrame(() => {
          setTimeout(() => {
            const el = document.getElementById(hash);
            if (el) {
              el.scrollIntoView({ behavior: 'smooth' });
            }
          }, 40);
        });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    },
    []
  );

  const handleSelectPackage = (serviceValue: string, budgetValue: string) => {
    setPreselectedService(serviceValue);
    setPreselectedBudget(budgetValue);
    navigate('/consultation', undefined, serviceValue);
  };

  const caseStudySlug = getCaseStudySlug(currentRoute);

  return (
    <div className="min-h-screen flex flex-col bg-dark-surface text-dark-on-surface">
      {!caseStudySlug && (
        <Header currentRoute={currentRoute} onNavigate={navigate} />
      )}

      {currentRoute === '/' && (
        <PortfolioHomePage
          preselectedService={preselectedService}
          onSelectProject={setSelectedProject}
          onNavigate={navigate}
        />
      )}

      {currentRoute === '/services' && (
        <ServicesPackagesPage
          onSelectPackage={handleSelectPackage}
          onNavigate={navigate}
        />
      )}

      {caseStudySlug && (
        <CaseStudyPage caseStudyId={caseStudySlug} onNavigate={navigate} />
      )}

      {currentRoute === '/consultation' && (
        <ConsultationPage
          preselectedService={preselectedService}
          preselectedBudget={preselectedBudget}
        />
      )}

      <Footer
        variant={currentRoute === '/' ? 'full' : 'compact'}
        onNavigate={navigate}
      />

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onNavigate={navigate}
      />
    </div>
  );
}
