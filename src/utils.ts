import { Rule, Group, ConditionNode } from './types';

export const generateId = (): string => {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
};

export const createRule = (): Rule => ({
  id: generateId(),
  type: 'rule',
  field: 'Price',
  operator: '>',
  value: '',
});

export const createGroup = (): Group => ({
  id: generateId(),
  type: 'group',
  operator: 'AND',
  children: [],
});

export const isRule = (node: ConditionNode): node is Rule => {
  return node.type === 'rule';
};

export const isGroup = (node: ConditionNode): node is Group => {
  return node.type === 'group';
};

export const validateRule = (rule: Rule): boolean => {
  return rule.value.trim() !== '';
};
