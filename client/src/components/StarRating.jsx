import { useState } from 'react';

export default function StarRating({ value = 0, onChange }) {
  const [hovered, setHovered] = useState(0);
  const interactive = !!onChange;

  return (
    <div className={`star-rating${interactive ? ' interactive' : ''}`}>
      {[1, 2, 3, 4, 5].map(i => (
        <button
          key={i}
          type="button"
          className={`star${i <= (hovered || value) ? ' filled' : ''}${hovered && i <= hovered ? ' hovered' : ''}`}
          onClick={interactive ? () => onChange(i === value ? null : i) : undefined}
          onMouseEnter={interactive ? () => setHovered(i) : undefined}
          onMouseLeave={interactive ? () => setHovered(0) : undefined}
          tabIndex={interactive ? 0 : -1}
          aria-label={`${i}星`}
        >
          {i <= (hovered || value) ? '\u2605' : '\u2606'}
        </button>
      ))}
    </div>
  );
}
