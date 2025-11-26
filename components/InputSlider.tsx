import React from 'react';

interface InputSliderProps {
  label: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  unit?: string;
  onChange: (val: number) => void;
  description?: string;
}

export const InputSlider: React.FC<InputSliderProps> = ({
  label,
  value,
  min,
  max,
  step = 1,
  unit,
  onChange,
  description,
}) => {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseFloat(e.target.value);
    if (!isNaN(val)) {
      onChange(val);
    }
  };

  return (
    <div className="mb-6">
      <div className="flex justify-between items-end mb-2">
        <div>
            <label className="block text-sm font-medium text-sage-800">{label}</label>
            {description && <p className="text-xs text-sage-500 mt-0.5">{description}</p>}
        </div>
        <div className="flex items-center bg-white border border-sage-200 rounded-lg px-2 py-1 shadow-sm">
          <input
            type="number"
            value={value}
            onChange={handleChange}
            className="w-20 text-right text-sm font-semibold text-sage-900 focus:outline-none"
          />
          {unit && <span className="ml-1 text-xs text-sage-400 font-medium">{unit}</span>}
        </div>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={handleChange}
        className="w-full h-2 bg-sage-200 rounded-lg appearance-none cursor-pointer accent-sage-600 focus:outline-none focus:ring-2 focus:ring-sage-400 focus:ring-offset-2"
      />
    </div>
  );
};