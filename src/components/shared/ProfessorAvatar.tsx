import React, { useState } from 'react';
import { Professor } from '../../types/academy';

interface ProfessorAvatarProps {
  professor: Professor;
  size?: 'sm' | 'md' | 'lg' | 'xl';
}

const SIZE_CLASSES: Record<NonNullable<ProfessorAvatarProps['size']>, string> = {
  sm: 'h-9 w-9 text-xs',
  md: 'h-12 w-12 text-sm',
  lg: 'h-20 w-20 text-xl',
  xl: 'h-24 w-24 text-2xl',
};

const TONE_CLASSES: Record<NonNullable<Professor['avatarTone']>, string> = {
  navy: 'from-[#1F3F2E] via-[#2E5A42] to-[#12241A] text-[#F7F5F4] ring-[#E3A0AF]/75',
  burgundy: 'from-[#8F3B52] via-[#A84A63] to-[#5E2334] text-[#F7F5F4] ring-[#F2CED6]/75',
  gold: 'from-[#2A332E] via-[#3D4C44] to-[#151A17] text-[#F7F5F4] ring-[#E3A0AF]/70',
};

export const ProfessorAvatar: React.FC<ProfessorAvatarProps> = ({
  professor,
  size = 'lg',
}) => {
  const [imgError, setImgError] = useState(false);
  const tone = professor.avatarTone || 'navy';
  const showPhoto = Boolean(professor.photoUrl && !imgError);

  return (
    <div
      className={`relative flex shrink-0 items-center justify-center overflow-hidden rounded-full ring-2 ring-offset-2 ring-offset-[var(--bg-surface)] ${
        SIZE_CLASSES[size]
      } ${!showPhoto ? `bg-gradient-to-br ${TONE_CLASSES[tone]}` : 'bg-[var(--bg-elevated)] ring-[var(--accent-gold)]/70'}`}
    >
      {showPhoto ? (
        <img
          src={professor.photoUrl}
          alt={`Foto de ${professor.name}`}
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className="h-full w-full rounded-full object-cover object-top"
        />
      ) : (
        <>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-1 rounded-full border border-[#F7F5F4]/30"
          />
          <span className="font-serif-display font-semibold tracking-wide select-none">
            {professor.initials}
          </span>
        </>
      )}
    </div>
  );
};
