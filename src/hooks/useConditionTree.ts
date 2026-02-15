import { useState, useCallback } from 'react';
import { Group, FieldType, OperatorType } from '../types';
import { createRule, createGroup, generateId } from '../utils';

export const useConditionTree = () => {
  const [root, setRoot] = useState<Group>({
    id: generateId(),
    type: 'group',
    operator: 'AND',
    children: [],
  });

  const updateNode = useCallback((
    node: Group,
    targetId: string,
    updater: (node: Group) => Group
  ): Group => {
    if (node.id === targetId) {
      return updater(node);
    }

    return {
      ...node,
      children: node.children.map((child) =>
        child.type === 'group'
          ? updateNode(child, targetId, updater)
          : child
      ),
    };
  }, []);

  const deleteFromNode = useCallback((
    node: Group,
    targetId: string
  ): Group => {
    return {
      ...node,
      children: node.children
        .filter((child) => child.id !== targetId)
        .map((child) =>
          child.type === 'group' ? deleteFromNode(child, targetId) : child
        ),
    };
  }, []);

  const addRule = useCallback((groupId: string) => {
    setRoot((prevRoot) =>
      updateNode(prevRoot, groupId, (group) => ({
        ...group,
        children: [...group.children, createRule()],
      }))
    );
  }, [updateNode]);

  const addGroup = useCallback((parentGroupId: string) => {
    setRoot((prevRoot) =>
      updateNode(prevRoot, parentGroupId, (group) => ({
        ...group,
        children: [...group.children, createGroup()],
      }))
    );
  }, [updateNode]);

  const deleteNode = useCallback((nodeId: string) => {
    setRoot((prevRoot) => deleteFromNode(prevRoot, nodeId));
  }, [deleteFromNode]);

  const toggleGroupOperator = useCallback((groupId: string) => {
    setRoot((prevRoot) =>
      updateNode(prevRoot, groupId, (group) => ({
        ...group,
        operator: group.operator === 'AND' ? 'OR' : 'AND',
      }))
    );
  }, [updateNode]);

  const updateRule = useCallback((
    ruleId: string,
    field: FieldType,
    operator: OperatorType,
    value: string
  ) => {
    const updateRuleInNode = (node: Group): Group => ({
      ...node,
      children: node.children.map((child) => {
        if (child.type === 'rule' && child.id === ruleId) {
          return { ...child, field, operator, value };
        }
        if (child.type === 'group') {
          return updateRuleInNode(child);
        }
        return child;
      }),
    });

    setRoot((prevRoot) => updateRuleInNode(prevRoot));
  }, []);

  return {
    root,
    addRule,
    addGroup,
    deleteNode,
    toggleGroupOperator,
    updateRule,
  };
};
