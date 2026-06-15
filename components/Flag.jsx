import React from 'react';

const specialFlags = {
  '🏴󠁧󠁢󠁥󠁮󠁧󠁿': 'gb-eng',
  '🏴': 'gb-eng', // England emoji fallback in some systems
  'england': 'gb-eng',
  'eng': 'gb-eng',
  'uk': 'gb',
  'usa': 'us',
};

export const getFlagUrl = (flagOrCode) => {
  if (!flagOrCode) return '';
  
  const clean = flagOrCode.trim();
  if (specialFlags[clean.toLowerCase()]) {
    return `https://flagcdn.com/w80/${specialFlags[clean.toLowerCase()]}.png`;
  }
  
  // Try to decode emoji (combining regional indicators)
  const codePoints = Array.from(clean).map(c => c.codePointAt(0));
  const chars = codePoints
    .filter(cp => cp >= 0x1F1E6 && cp <= 0x1F1FF)
    .map(cp => String.fromCharCode(cp - 0x1F1E6 + 97));
  
  if (chars.length === 2) {
    const code = chars.join('');
    return `https://flagcdn.com/w80/${code}.png`;
  }
  
  // If it's already a 2-letter code
  const lower = clean.toLowerCase();
  if (lower.length === 2) {
    return `https://flagcdn.com/w80/${lower}.png`;
  }
  
  return '';
};

export default function Flag({ flag, countryCode, className = '', alt = '' }) {
  const url = getFlagUrl(flag || countryCode);
  
  if (!url) {
    // Return original emoji/text fallback if no image url could be generated
    return <span className={`select-none ${className}`}>{flag}</span>;
  }
  
  return (
    <img
      src={url}
      alt={alt || flag || 'Flag'}
      className={`inline-block object-contain align-middle ${className}`}
      style={{ verticalAlign: 'middle' }}
      loading="lazy"
    />
  );
}
