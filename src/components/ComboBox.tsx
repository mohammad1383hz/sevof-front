// components/ComboBox.tsx
import { useState, useRef, useEffect } from 'react';

interface Option {
  id: number;
  name: string;
}

interface ComboBoxProps {
  options: Option[];
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  hasError?: boolean;
}

const ComboBox: React.FC<ComboBoxProps> = ({
  options,
  value,
  onChange,
  placeholder = '-- Select --',
  hasError = false,
}) => {
  const [query, setQuery] = useState(value);
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const filtered = options.filter(o =>
    o.name.includes(query) || query === value
  );

  useEffect(() => {
    setQuery(value);
  }, [value]);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
        setQuery(value);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, [value]);

  const handleSelect = (name: string) => {
    onChange(name);
    setQuery(name);
    setIsOpen(false);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setQuery(e.target.value);
    setIsOpen(true);
    if (e.target.value === '') onChange('');
  };

  return (
    <div ref={containerRef} className="relative">
      <div className="relative">
        <input
          type="text"
          value={query}
          onChange={handleInputChange}
          onFocus={() => setIsOpen(true)}
          placeholder={placeholder}
          className={`
            w-full px-4 py-3 rounded-xl border focus:ring-2 focus:ring-accent
            focus:border-transparent bg-surface text-start ps-10
            ${hasError ? 'border-brick-400' : 'border-line'}
          `}
        />
        <span className="absolute end-3 top-1/2 -translate-y-1/2 pointer-events-none text-muted">
          <svg
            className={`w-4 h-4 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
            fill="none" stroke="currentColor" viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </span>
      </div>
{isOpen && (
  <ul className="absolute z-50 w-full mt-1 bg-surface border border-line rounded-xl shadow-card max-h-52 overflow-y-auto">
    {filtered.length > 0 ? (
      <>
        {filtered.map(option => (
          <li
            key={option.id}
            onMouseDown={() => handleSelect(option.name)}
            className={`
              px-4 py-2.5 text-sm text-start cursor-pointer transition-colors
              hover:bg-accent-soft hover:text-accent-hover
              ${value === option.name ? 'bg-accent-soft text-accent-hover font-medium' : 'text-stone-700'}
            `}
          >
            {option.name}
          </li>
        ))}
        <li
          onMouseDown={() => handleSelect('Other')}
          className={`
            px-4 py-2.5 text-sm text-start cursor-pointer transition-colors border-t border-line
            hover:bg-accent-soft hover:text-accent-hover
            ${value === 'Other' ? 'bg-accent-soft text-accent-hover font-medium' : 'text-stone-500 italic'}
          `}
        >
          Other
        </li>
      </>
    ) : (
      <li className="px-4 py-3 text-sm text-muted text-center">No results found</li>
    )}
  </ul>
)}
    </div>
  );
};

export default ComboBox;
