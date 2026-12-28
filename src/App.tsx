import { useState, useEffect, useRef, useCallback } from 'react';
import { MotionConfig } from 'framer-motion';
import { DataNodeCanvas } from './components/DataNodeCanvas';
import { ScrollProgressBar } from './components/ScrollProgressBar';
import { ScrollRappellingSpider } from './components/ScrollRappellingSpider';
import { SectionWave3D } from './components/SectionWave3D';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { SummarySection } from './components/SummarySection';
import { SkillsSection } from './components/SkillsSection';
import { ProjectsSection } from './components/ProjectsSection';
import { EducationSection } from './components/EducationSection';
import { ResumeSection } from './components/ResumeSection';
import { CertificatesSection } from './components/CertificatesSection';
import { ContactSection } from './components/ContactSection';
import { ProjectModal } from './components/ProjectModal';
import { CertificateModal } from './components/CertificateModal';
import { Toast } from './components/Toast';
import {
  CertificateItem,
  GitHubRepoMeta,
  PROFILE,
  ProjectFilter,
  ProjectItem,
  SEED_CERTIFICATES,
} from './data/portfolioData';
import { fetchGitHubRepoMap } from './utils/githubSync';

const STORAGE_KEYS = {
  certificates: 'rz_portfolio_certificates_v3',
};

function loadInitialCertificates(): CertificateItem[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.certificates);
    if (!raw) return SEED_CERTIFICATES;
    const parsed: unknown = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      return parsed as CertificateItem[];
    }
    return SEED_CERTIFICATES;
  } catch {
    return SEED_CERTIFICATES;
  }
}

export default function App() {
  const [activeFilter, setActiveFilter] = useState<ProjectFilter>('analyst');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [isCertModalOpen, setIsCertModalOpen] = useState(false);
  const [isEditMode, setIsEditMode] = useState(false);
  const [githubMeta, setGithubMeta] = useState<Record<string, GitHubRepoMeta>>({});

  const [certificates, setCertificates] = useState<CertificateItem[]>(loadInitialCertificates);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const showToast = useCallback((message: string) => {
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    setToastMessage(message);
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
      toastTimerRef.current = null;
    }, 2800);
  }, []);

  // Optional live GitHub repo metadata sync (silent fallback on rate limit/offline)
  useEffect(() => {
    let active = true;
    fetchGitHubRepoMap().then((map) => {
      if (active && Object.keys(map).length > 0) {
        setGithubMeta(map);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const persistCertificates = useCallback((items: CertificateItem[]) => {
    try {
      localStorage.setItem(STORAGE_KEYS.certificates, JSON.stringify(items));
    } catch {
      // Ignore storage quota errors
    }
  }, []);

  const handleAddCertificate = useCallback(
    (cert: Omit<CertificateItem, 'id'>) => {
      const newCert: CertificateItem = {
        ...cert,
        id: `cert-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      };
      setCertificates((prev) => {
        const updated = [newCert, ...prev];
        persistCertificates(updated);
        return updated;
      });
      showToast('Certificate added.');
    },
    [persistCertificates, showToast]
  );

  const handleRemoveCertificate = useCallback(
    (id: string) => {
      setCertificates((prev) => {
        const updated = prev.filter((item) => item.id !== id);
        persistCertificates(updated);
        return updated;
      });
      showToast('Certificate removed.');
    },
    [persistCertificates, showToast]
  );

  const handleExportCertificatesJson = useCallback(() => {
    const json = JSON.stringify(certificates, null, 2);
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'certificates.json';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    showToast('Exported certificates.json');
  }, [certificates, showToast]);

  const copyText = useCallback(
    (value: string, successMessage: string) => {
      const fallbackCopy = () => {
        const textarea = document.createElement('textarea');
        textarea.value = value;
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        try {
          document.execCommand('copy');
        } catch {
          // Ignore copy errors
        }
        document.body.removeChild(textarea);
      };

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(value).catch(fallbackCopy);
      } else {
        fallbackCopy();
      }
      showToast(successMessage);
    },
    [showToast]
  );

  const handleCopyPhone = useCallback(() => {
    copyText(PROFILE.phone, 'Phone number copied!');
  }, [copyText]);

  const handleCopyEmail = useCallback(() => {
    copyText(PROFILE.email, 'Email copied!');
  }, [copyText]);

  const handleToggleEditMode = useCallback(() => {
    setIsEditMode((prev) => {
      const next = !prev;
      showToast(
        next ? 'Certificate management enabled.' : 'Certificate management disabled.'
      );
      return next;
    });
  }, [showToast]);

  const selectedGithubMeta = selectedProject?.repoSlug
    ? githubMeta[selectedProject.repoSlug.toLowerCase()]
    : undefined;

  return (
    <MotionConfig reducedMotion="user">
      <div className="blueprint-bg relative min-h-screen flex flex-col text-on-surface overflow-x-clip">
        <DataNodeCanvas />
        <ScrollProgressBar />
        <ScrollRappellingSpider />

        <div className="relative z-10 flex flex-col flex-1">
          <Navbar />

          <main id="top" className="flex-1">
            <Hero portraitUrl={PROFILE.defaultPortraitUrl} />
            <SectionWave3D variant={0} />

            <SummarySection />
            <SectionWave3D variant={1} />

            <SkillsSection />
            <SectionWave3D variant={2} />

            <ProjectsSection
              activeFilter={activeFilter}
              onFilterChange={setActiveFilter}
              onSelectProject={setSelectedProject}
              githubMeta={githubMeta}
            />
            <SectionWave3D variant={3} />

            <EducationSection />
            <SectionWave3D variant={4} />

            <ResumeSection />
            <SectionWave3D variant={5} />

            <CertificatesSection
              certificates={certificates}
              isEditMode={isEditMode}
              onOpenAddModal={() => setIsCertModalOpen(true)}
              onRemoveCertificate={handleRemoveCertificate}
              onExportJson={handleExportCertificatesJson}
            />
            <SectionWave3D variant={6} />

            <ContactSection
              onCopyPhone={handleCopyPhone}
              onCopyEmail={handleCopyEmail}
              isEditMode={isEditMode}
              onToggleEditMode={handleToggleEditMode}
            />
          </main>
        </div>

        <ProjectModal
          project={selectedProject}
          githubMeta={selectedGithubMeta}
          onClose={() => setSelectedProject(null)}
        />

        <CertificateModal
          isOpen={isCertModalOpen}
          onClose={() => setIsCertModalOpen(false)}
          onSave={handleAddCertificate}
        />

        <Toast message={toastMessage} />
      </div>
    </MotionConfig>
  );
}
