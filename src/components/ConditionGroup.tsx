import React from 'react';
import { Group, FieldType, OperatorType } from '../types';
import { ConditionRule } from './ConditionRule';

interface ConditionGroupProps {
  group: Group;
  onAddRule: (groupId: string) => void;
  onAddGroup: (groupId: string) => void;
  onDelete: (nodeId: string) => void;
  onToggleOperator: (groupId: string) => void;
  onUpdateRule: (ruleId: string, field: FieldType, operator: OperatorType, value: string) => void;
  isRoot?: boolean;
}

export const ConditionGroup: React.FC<ConditionGroupProps> = ({
  group,
  onAddRule,
  onAddGroup,
  onDelete,
  onToggleOperator,
  onUpdateRule,
  isRoot = false,
}) => {
  return (
    <div className={`bg-white rounded-lg p-4 mb-3 ${
      isRoot ? 'border-2 border-blue-500' : 'border-2 border-gray-300'
    }`}>
      <div className="flex justify-between items-center mb-4 pb-3 border-b border-gray-200">
        <button
          onClick={() => onToggleOperator(group.id)}
          className="bg-blue-500 text-white px-4 py-1.5 rounded font-semibold text-sm hover:bg-blue-600 transition-colors"
        >
          {group.operator}
        </button>

        <div className="flex gap-2">
          <button 
            onClick={() => onAddRule(group.id)} 
            className="bg-green-500 text-white px-3 py-1.5 rounded text-xs hover:bg-green-600 transition-colors"
          >
            + Rule
          </button>
          <button 
            onClick={() => onAddGroup(group.id)} 
            className="bg-green-500 text-white px-3 py-1.5 rounded text-xs hover:bg-green-600 transition-colors"
          >
            + Group
          </button>
          {!isRoot && (
            <button 
              onClick={() => onDelete(group.id)} 
              className="bg-red-500 text-white px-3 py-1.5 rounded text-xs hover:bg-red-600 transition-colors"
            >
              Delete Group
            </button>
          )}
        </div>
      </div>

      <div className="flex flex-col gap-3">
        {group.children.map((child) =>
          child.type === 'rule' ? (
            <ConditionRule
              key={child.id}
              rule={child}
              onUpdate={(field, operator, value) =>
                onUpdateRule(child.id, field, operator, value)
              }
              onDelete={() => onDelete(child.id)}
            />
          ) : (
            <ConditionGroup
              key={child.id}
              group={child}
              onAddRule={onAddRule}
              onAddGroup={onAddGroup}
              onDelete={onDelete}
              onToggleOperator={onToggleOperator}
              onUpdateRule={onUpdateRule}
            />
          )
        )}
      </div>
    </div>
  );
};
