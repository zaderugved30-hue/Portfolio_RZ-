import { useState } from 'react';
import { Award, Clock, Download, ExternalLink, FileText, Plus, Trash2 } from 'lucide-react';
import { CertificateItem } from '../data/portfolioData';
import { handleGlassCardMouseMove } from '../utils/cardGlow';

interface CertificatesSectionProps {
  certificates: CertificateItem[];
  isEditMode: boolean;
  onOpenAddModal: () => void;
  onRemoveCertificate: (id: string) => void;
  onExportJson: () => void;
}

const FALLBACK_SLOTS = [
  {
    id: 'slot-1',
    title: 'Power BI & Data Visualization',
    issuer: 'Certification Track',
    date: '2026',
  },
  {
    id: 'slot-2',
    title: 'Advanced SQL & Data Modeling',
    issuer: 'Certification Track',
    date: '2026',
  },
  {
    id: 'slot-3',
    title: 'Big Data Analytics & PySpark',
    issuer: 'Certification Track',
    date: '2026',
  },
];

export function CertificatesSection({
  certificates,
  isEditMode,
  onOpenAddModal,
  onRemoveCertificate,
  onExportJson,
}: CertificatesSectionProps) {
  const [previewCert, setPreviewCert] = useState<CertificateItem | null>(null);

  return (
    <section
      id="certificates"
      className="relative max-w-[1200px] mx-auto px-gutter-md lg:px-gutter-lg py-16 md:py-20"
    >
      {/* Ambient diffused radial spotlight */}
      <div
        aria-hidden="true"
        className="ambient-spotlight-emerald absolute -top-6 inset-x-0 h-72 pointer-events-none"
      />

      <div className="relative flex flex-col sm:flex-row sm:items-end justify-between gap-gutter-md mb-gutter-xl">
        <div className="flex flex-col gap-gutter-sm">
          <span className="inline-flex items-center self-start px-3 py-1 rounded-full bg-secondary-container/50 border border-secondary/35 font-mono text-[11px] tracking-wider text-secondary">
            CREDENTIALS &amp; LEARNING
          </span>
          <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface">
            Certifications &amp; Credentials
          </h2>
          <p className="font-body text-body-md text-on-surface-variant max-w-xl">
            Verified technical coursework across Business Intelligence, SQL, and Excel analytics.
          </p>
        </div>

        {isEditMode && (
          <div className="flex flex-wrap items-center gap-gutter-sm self-start sm:self-auto">
            <button
              type="button"
              onClick={onExportJson}
              className="inline-flex items-center justify-center gap-gutter-xs px-3.5 py-2 rounded bg-surface-container-low border border-on-surface-variant/25 text-on-surface-variant hover:text-on-surface hover:border-on-surface-variant/50 font-label text-label-md transition-colors duration-state-change whitespace-nowrap cursor-pointer"
            >
              <Download className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Export JSON</span>
            </button>
            <button
              type="button"
              onClick={onOpenAddModal}
              className="inline-flex items-center justify-center gap-gutter-xs px-4 py-2 rounded bg-primary text-on-primary font-label text-label-md hover:bg-on-primary-container transition-colors duration-state-change whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <Plus className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Add Certificate</span>
            </button>
          </div>
        )}
      </div>

      <div className="relative grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
        {certificates.length > 0
          ? certificates.map((cert) => (
              <article
                key={cert.id}
                onMouseMove={handleGlassCardMouseMove}
                className="glass-card h-full rounded-lg overflow-hidden flex flex-col justify-between"
              >
                {/* Dark-glass gradient header strip */}
                <div className="px-gutter-lg pt-gutter-lg pb-4 bg-gradient-to-br from-primary-container/25 via-transparent to-secondary-container/20 border-b border-on-surface-variant/10 flex items-center justify-between gap-gutter-sm">
                  <div className="w-10 h-10 rounded-md bg-secondary-container/60 border border-secondary/35 flex items-center justify-center shrink-0">
                    <Award className="w-5 h-5 text-secondary" aria-hidden="true" />
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-mono-sm text-on-surface-variant tabular-nums">
                      {cert.date}
                    </span>
                    {isEditMode && (
                      <button
                        type="button"
                        onClick={() => onRemoveCertificate(cert.id)}
                        aria-label={`Remove ${cert.title}`}
                        className="text-on-surface-variant hover:text-error transition-colors duration-state-change cursor-pointer p-1 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-error"
                      >
                        <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    )}
                  </div>
                </div>

                {/* Body */}
                <div className="p-gutter-lg flex flex-col gap-gutter-md flex-1 justify-between">
                  <div className="flex flex-col gap-2">
                    {cert.attachmentUrl && cert.attachmentType === 'image' && (
                      <button
                        type="button"
                        onClick={() => setPreviewCert(cert)}
                        className="rounded overflow-hidden border border-on-surface-variant/15 bg-surface-container-low h-32 w-full cursor-pointer mb-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                      >
                        <img
                          src={cert.attachmentUrl}
                          alt={cert.title}
                          className="w-full h-full object-cover"
                        />
                      </button>
                    )}
                    <h3 className="font-headline text-title-lg text-on-surface text-pretty">
                      {cert.title}
                    </h3>
                    <p className="font-body text-body-sm text-on-surface-variant">
                      {cert.issuer}
                    </p>
                  </div>

                  <div className="pt-gutter-sm border-t border-on-surface-variant/15 flex flex-wrap items-center justify-between gap-2">
                    {cert.verifyUrl ? (
                      <a
                        href={cert.verifyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-secondary-container/50 border border-secondary/35 font-mono text-[11px] text-secondary hover:bg-secondary-container/80 transition-colors"
                      >
                        <span>Verify Credential</span>
                        <ExternalLink className="w-3 h-3" aria-hidden="true" />
                      </a>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-surface-container-high border border-on-surface-variant/20 font-mono text-[11px] text-on-surface-variant">
                        <Clock className="w-3 h-3 text-primary shrink-0" aria-hidden="true" />
                        <span>{cert.status || 'Credential Verification Uploading Soon'}</span>
                      </span>
                    )}

                    {cert.attachmentUrl && cert.attachmentType === 'pdf' && (
                      <a
                        href={cert.attachmentUrl}
                        download={cert.attachmentName || `${cert.title}.pdf`}
                        className="inline-flex items-center gap-1 font-mono text-mono-sm text-primary hover:underline"
                      >
                        <FileText className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>PDF</span>
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))
          : FALLBACK_SLOTS.map((slot) => (
              <article
                key={slot.id}
                onMouseMove={handleGlassCardMouseMove}
                className="glass-card h-full rounded-lg overflow-hidden flex flex-col justify-between"
              >
                <div className="px-gutter-lg pt-gutter-lg pb-4 bg-gradient-to-br from-primary-container/20 via-transparent to-secondary-container/15 border-b border-on-surface-variant/10 flex items-center justify-between gap-2">
                  <div className="w-10 h-10 rounded-md bg-primary-container/50 border border-primary/30 flex items-center justify-center shrink-0">
                    <Award className="w-5 h-5 text-primary" aria-hidden="true" />
                  </div>
                  <span className="font-mono text-mono-sm text-on-surface-variant tabular-nums">
                    {slot.date}
                  </span>
                </div>
                <div className="p-gutter-lg flex flex-col gap-3 flex-1 justify-between">
                  <div>
                    <h3 className="font-headline text-title-lg text-on-surface">
                      {slot.title}
                    </h3>
                    <p className="font-body text-body-sm text-on-surface-variant mt-1">
                      {slot.issuer}
                    </p>
                  </div>
                  <div className="pt-gutter-sm border-t border-on-surface-variant/15">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-surface-container-high border border-on-surface-variant/20 font-mono text-[11px] text-on-surface-variant">
                      <Clock className="w-3 h-3 text-primary shrink-0" aria-hidden="true" />
                      <span>Credential Verification Uploading Soon</span>
                    </span>
                  </div>
                </div>
              </article>
            ))}
      </div>

      {/* Lightbox Preview for uploaded image certificates */}
      {previewCert?.attachmentUrl && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setPreviewCert(null)}
          className="fixed inset-0 z-50 bg-background/85 backdrop-blur-sm flex items-center justify-center p-gutter-md"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-w-3xl w-full bg-surface-container border border-on-surface-variant/25 rounded-lg overflow-hidden shadow-2xl"
          >
            <div className="px-4 py-3 border-b border-on-surface-variant/15 flex items-center justify-between gap-2">
              <span className="font-headline text-title-md text-on-surface truncate">
                {previewCert.title}
              </span>
              <button
                type="button"
                onClick={() => setPreviewCert(null)}
                className="font-label text-label-md text-primary hover:underline cursor-pointer"
              >
                Close
              </button>
            </div>
            <img
              src={previewCert.attachmentUrl}
              alt={previewCert.title}
              className="w-full max-h-[75vh] object-contain bg-surface-container-lowest"
            />
          </div>
        </div>
      )}
    </section>
  );
}
