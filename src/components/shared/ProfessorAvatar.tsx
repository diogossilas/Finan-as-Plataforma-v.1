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
  navy: 'from-[#0C1015] via-[#0E7490] to-[#050709] text-[#F1F6F9] ring-[#22D3EE]/75',
  burgundy: 'from-[#11171E] via-[#0891B2] to-[#083344] text-[#F1F6F9] ring-[#67E8F9]/75',
  gold: 'from-[#18202A] via-[#212B36] to-[#0C1015] text-[#F1F6F9] ring-[#22D3EE]/70',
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
