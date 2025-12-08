'use client';
import { useState } from 'react';

interface ShowMoreTextProps {
  text: string;
  limit?: number;
}

export default function ShowMoreText({ text, limit = 100 }: ShowMoreTextProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  const toggleExpand = () => setIsExpanded(!isExpanded);

  const shouldTruncate = text.length > limit;
  const displayedText =
    isExpanded || !shouldTruncate ? text : text.slice(0, limit) + '...';

  return (
    <div>
      <p>{displayedText}</p>
      {shouldTruncate && (
        <span
          onClick={toggleExpand}
          className='text-md-bold text-primary-500 cursor-pointer'
        >
          {isExpanded ? 'Show Less' : 'Show More'}
        </span>
      )}
    </div>
  );
}
