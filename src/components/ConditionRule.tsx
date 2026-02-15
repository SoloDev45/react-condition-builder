import React from 'react';
import { Rule, FIELDS, OPERATORS, FieldType, OperatorType } from '../types';
import { validateRule } from '../utils';

interface ConditionRuleProps {
  rule: Rule;
  onUpdate: (field: FieldType, operator: OperatorType, value: string) => void;
  onDelete: () => void;
}

export const ConditionRule: React.FC<ConditionRuleProps> = ({
  rule,
  onUpdate,
  onDelete,
}) => {
  const isValid = validateRule(rule);

  return (
    <div className={`flex gap-2 items-center p-3 rounded transition-all ${
      !isValid 
        ? 'bg-red-50 border border-red-400' 
        : 'bg-gray-50 border border-gray-300'
    }`}>
      <select
        value={rule.field}
        onChange={(e) => onUpdate(e.target.value as FieldType, rule.operator, rule.value)}
        className="px-2.5 py-1.5 border border-gray-300 rounded bg-white cursor-pointer text-sm focus:outline-none focus:border-blue-500"
      >
        {FIELDS.map((field) => (
          <option key={field} value={field}>
            {field}
          </option>
        ))}
      </select>

      <select
        value={rule.operator}
        onChange={(e) => onUpdate(rule.field, e.target.value as OperatorType, rule.value)}
        className="px-2.5 py-1.5 border border-gray-300 rounded bg-white cursor-pointer text-sm focus:outline-none focus:border-blue-500"
      >
        {OPERATORS.map((op) => (
          <option key={op} value={op}>
            {op}
          </option>
        ))}
      </select>

      <input
        type="text"
        value={rule.value}
        onChange={(e) => onUpdate(rule.field, rule.operator, e.target.value)}
        placeholder="Value"
        className="flex-1 px-2.5 py-1.5 border border-gray-300 rounded text-sm focus:outline-none focus:border-blue-500"
      />

      <button 
        onClick={onDelete} 
        className="min-w-[32px] h-8 bg-red-500 text-white rounded-full text-xl leading-none hover:bg-red-600 transition-colors"
        title="Delete rule"
      >
        ×
      </button>
    </div>
  );
};
