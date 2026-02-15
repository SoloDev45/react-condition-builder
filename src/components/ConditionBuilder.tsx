import React from 'react';
import { ConditionGroup } from './ConditionGroup';
import { useConditionTree } from '../hooks/useConditionTree';

export const ConditionBuilder: React.FC = () => {
  const { root, addRule, addGroup, deleteNode, toggleGroupOperator, updateRule } =
    useConditionTree();

  return (
    <div className="max-w-7xl mx-auto">
      <h1 className="text-3xl font-bold mb-6 text-gray-900">React Condition Builder</h1>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-gray-100 p-5 rounded-lg border border-gray-200">
          <ConditionGroup
            group={root}
            onAddRule={addRule}
            onAddGroup={addGroup}
            onDelete={deleteNode}
            onToggleOperator={toggleGroupOperator}
            onUpdateRule={updateRule}
            isRoot
          />
        </div>

        <div className="bg-gray-900 text-gray-200 p-5 rounded-lg overflow-auto max-h-[600px]">
          <h3 className="text-lg font-semibold mb-4">Current Configuration:</h3>
          <pre className="font-mono text-xs leading-relaxed">
            {JSON.stringify(root, null, 2)}
          </pre>
        </div>
      </div>
    </div>
  );
};
