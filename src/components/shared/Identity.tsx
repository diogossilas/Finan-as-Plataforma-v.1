import React, { useState } from 'react';
import { getInitials } from '../../utils/academy';

export const BRAND_LOGO_SRC =
  '/assets/aistudio/Monograma_DS_com__rbita_celestial_reluzente_10d10f35.png';
export const USER_PROFILE_PHOTO = '/assets/aistudio/perfil-foto_9be22559.png';

export const BrandLogo: React.FC<{ className?: string }> = ({ className = 'h-10 w-10' }) => {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <svg
        viewBox="0 0 64 64"
        aria-hidden="true"
        className={className}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <ellipse
          cx="32"
          cy="32"
          rx="27"
          ry="13"
          transform="rotate(-24 32 32)"
          stroke="#22D3EE"
          strokeWidth="2.2"
        />
        <circle cx="51" cy="21" r="2.2" fill="#22D3EE" />
        <circle cx="13" cy="43" r="1.8" fill="#38BDF8" />
        <text
          x="14"
          y="42"
          fill="#67E8F9"
          fontFamily="Georgia, serif"
          fontWeight="700"
          fontSize="28"
        >
          D
        </text>
        <text
          x="31"
          y="43"
          fill="#0891B2"
          fontFamily="Georgia, serif"
          fontWeight="700"
          fontSize="28"
        >
          S
        </text>
      </svg>
    );
  }

  return (
    <img
      src={BRAND_LOGO_SRC}
      alt="Logo Diogo Silas"
      onError={() => setFailed(true)}
      className={`${className} rounded-[5px] object-contain dark:mix-blend-screen`}
    />
  );
};

export const UserAvatarImage: React.FC<{ name: string; className?: string }> = ({
  name,
  className = 'h-full w-full',
}) => {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <span className="flex h-full w-full items-center justify-center rounded-full bg-gradient-to-br from-[#050709] via-[#11171E] to-[#0E7490] font-serif-display font-bold text-[#F1F6F9] select-none">
        {getInitials(name)}
      </span>
    );
  }

  return (
    <img
      src={USER_PROFILE_PHOTO}
      alt={name}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={`${className} rounded-full object-cover object-top`}
    />
  );
};
