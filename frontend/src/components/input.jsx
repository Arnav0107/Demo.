import { ReactNode } from 'react';

interface InputProps {
  label: string;
  type?: string;
  placeholder?: string;
  value: string | number;
  onChange: (value: string) => void;
  icon?: ReactNode;
  className?: string;
}

export function Input({ 
  label, 
  type = 'text', 
  placeholder, 
  value, 
  onChange, 
  icon,
  className = '' 
}: InputProps) {
  return (
    <div className={`relative ${className}`}>
      <div className="relative">
        {icon && (
          <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
            {icon}
          </div>
        )}
        <input
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder=" "
          className={`
            w-full px-4 py-3 bg-white border-2 border-gray-200 rounded-xl 
            outline-none transition-all duration-300
            focus:border-[#22c55e] focus:shadow-lg focus:shadow-green-500/10
            peer
            ${icon ? 'pl-12' : ''}
          `}
        />
        <label className="
          absolute left-4 top-1/2 -translate-y-1/2 
          text-gray-500 transition-all duration-300 pointer-events-none
          peer-focus:top-0 peer-focus:text-xs peer-focus:text-[#22c55e] 
          peer-focus:bg-white peer-focus:px-2
          peer-[:not(:placeholder-shown)]:top-0 
          peer-[:not(:placeholder-shown)]:text-xs 
          peer-[:not(:placeholder-shown)]:bg-white 
          peer-[:not(:placeholder-shown)]:px-2
        ">
          {label}
        </label>
      </div>
    </div>
  );
}
