import { useState, useEffect } from 'react';
import { ProjectItem } from '../data/portfolioData';
import { ProjectVisual } from './ProjectVisual';

interface DashboardPreviewProps {
  project: ProjectItem;
  className?: string;
  objectFit?: 'cover' | 'contain';
}

export function DashboardPreview({
  project,
  className = '',
  objectFit = 'cover',
}: DashboardPreviewProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const src = `./projects/${project.slug}.png`;

  // Reset fallback state whenever the user opens a different project inside the lightbox
  useEffect(() => {
    setImgFailed(false);
  }, [project.slug]);

  if (!imgFailed) {
    return (
      <img
        src={src}
        alt={`${project.title} dashboard preview`}
        loading="lazy"
        onError={() => setImgFailed(true)}
        className={`w-full h-full ${
          objectFit === 'contain' ? 'object-contain bg-[#070B14]' : 'object-cover object-top'
        } transition-transform duration-300 ${className}`}
      />
    );
  }

  return (
    <ProjectVisual
      slug={project.slug}
      className={`transition-transform duration-300 ${className}`}
    />
  );
}
