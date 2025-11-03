import React from 'react';

interface InputGroupProps {
  label: string;
  id: string;
  unit?: string;
  children: React.ReactNode;
}

const InputGroup: React.FC<InputGroupProps> = ({ label, id, unit, children }) => {
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-medium text-gray-700 mb-1">
        {label} {unit && <span className="text-gray-500">({unit})</span>}
      </label>
      {children}
    </div>
  );
};

export default InputGroup;