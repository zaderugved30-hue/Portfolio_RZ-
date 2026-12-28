import { ChangeEvent, FormEvent, useEffect, useState } from 'react';
import { Upload, X } from 'lucide-react';
import { CertificateItem } from '../data/portfolioData';

interface CertificateModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (cert: Omit<CertificateItem, 'id'>) => void;
}

function normalizeUrl(raw: string): string | undefined {
  const trimmed = raw.trim();
  if (!trimmed) return undefined;
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      return parsed.toString();
    }
    return undefined;
  } catch {
    return undefined;
  }
}

export function CertificateModal({
  isOpen,
  onClose,
  onSave,
}: CertificateModalProps) {
  const [title, setTitle] = useState('');
  const [issuer, setIssuer] = useState('');
  const [date, setDate] = useState('');
  const [verifyUrl, setVerifyUrl] = useState('');
  const [attachmentUrl, setAttachmentUrl] = useState<string | undefined>();
  const [attachmentType, setAttachmentType] = useState<'image' | 'pdf' | undefined>();
  const [attachmentName, setAttachmentName] = useState<string | undefined>();

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const isPdf = file.type === 'application/pdf';
    const isImg = file.type.startsWith('image/');
    if (!isPdf && !isImg) return;

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setAttachmentUrl(reader.result);
        setAttachmentType(isPdf ? 'pdf' : 'image');
        setAttachmentName(file.name);
      }
    };
    reader.readAsDataURL(file);
  };

  const resetForm = () => {
    setTitle('');
    setIssuer('');
    setDate('');
    setVerifyUrl('');
    setAttachmentUrl(undefined);
    setAttachmentType(undefined);
    setAttachmentName(undefined);
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const cleanTitle = title.trim();
    const cleanIssuer = issuer.trim();
    const cleanDate = date.trim();
    if (!cleanTitle || !cleanIssuer || !cleanDate) return;

    onSave({
      title: cleanTitle,
      issuer: cleanIssuer,
      date: cleanDate,
      verifyUrl: normalizeUrl(verifyUrl),
      attachmentUrl,
      attachmentType,
      attachmentName,
      source: 'user',
    });

    resetForm();
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="cert-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 bg-background/80 backdrop-blur-sm flex items-center justify-center p-gutter-md"
    >
      <form
        onSubmit={handleSubmit}
        className="bg-surface-container border border-on-surface-variant/25 rounded-lg max-w-md w-full p-gutter-lg flex flex-col gap-gutter-md shadow-2xl"
      >
        <div className="flex items-center justify-between gap-gutter-sm">
          <h3
            id="cert-modal-title"
            className="font-headline text-headline-sm text-on-surface"
          >
            Add Certificate
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close certificate form"
            className="w-8 h-8 rounded bg-surface-container-high text-on-surface-variant hover:text-on-surface flex items-center justify-center cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="flex flex-col gap-1">
          <label
            htmlFor="cert-name"
            className="font-label text-label-md text-on-surface"
          >
            Credential Title
          </label>
          <input
            id="cert-name"
            required
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g. Microsoft Power BI Data Analyst"
            className="rounded bg-surface-container-low border border-on-surface-variant/25 text-on-surface placeholder:text-on-surface-variant/60 text-body-sm px-3 py-2 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
          />
        </div>

        <div className="flex flex-col gap-1">
          <label
            htmlFor="cert-org"
            className="font-label text-label-md text-on-surface"
          >
            Issuing Organization
          </label>
          <input
            id="cert-org"
            required
            type="text"
            value={issuer}
            onChange={(e) => setIssuer(e.target.value)}
            placeholder="e.g. Microsoft / Coursera / Udemy"
            className="rounded bg-surface-container-low border border-on-surface-variant/25 text-on-surface placeholder:text-on-surface-variant/60 text-body-sm px-3 py-2 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
          />
        </div>

        <div className="flex flex-col gap-1">
          <label
            htmlFor="cert-date"
            className="font-label text-label-md text-on-surface"
          >
            Completion Date
          </label>
          <input
            id="cert-date"
            required
            type="text"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            placeholder="e.g. Dec 2026"
            className="rounded bg-surface-container-low border border-on-surface-variant/25 text-on-surface placeholder:text-on-surface-variant/60 text-body-sm px-3 py-2 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
          />
        </div>

        <div className="flex flex-col gap-1">
          <label
            htmlFor="cert-url"
            className="font-label text-label-md text-on-surface"
          >
            Verification URL (Optional)
          </label>
          <input
            id="cert-url"
            type="url"
            value={verifyUrl}
            onChange={(e) => setVerifyUrl(e.target.value)}
            placeholder="https://..."
            className="rounded bg-surface-container-low border border-on-surface-variant/25 text-on-surface placeholder:text-on-surface-variant/60 text-body-sm px-3 py-2 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
          />
        </div>

        <div className="flex flex-col gap-1">
          <span className="font-label text-label-md text-on-surface">
            Certificate Image / PDF (Optional)
          </span>
          <label
            htmlFor="cert-file"
            className="inline-flex items-center justify-center gap-2 px-3 py-2.5 rounded bg-surface-container-low border border-dashed border-on-surface-variant/30 text-on-surface-variant hover:text-primary hover:border-primary font-label text-label-md cursor-pointer transition-colors duration-state-change"
          >
            <Upload className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span className="truncate">
              {attachmentName || 'Upload image or PDF'}
            </span>
            <input
              id="cert-file"
              type="file"
              accept="image/*,application/pdf"
              className="hidden"
              onChange={handleFileChange}
            />
          </label>
        </div>

        <div className="flex justify-end gap-gutter-sm pt-gutter-xs">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded bg-surface-container-low border border-on-surface-variant/25 text-on-surface font-label text-label-md hover:border-on-surface-variant/50 transition-colors duration-state-change cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="px-4 py-2 rounded bg-primary text-on-primary font-label text-label-md hover:bg-on-primary-container transition-colors duration-state-change cursor-pointer"
          >
            Save Credential
          </button>
        </div>
      </form>
    </div>
  );
}
