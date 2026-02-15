export type FieldType = 'Price' | 'Category' | 'Rating';
export type OperatorType = '>' | '<' | '=' | '!=' | '>=' | '<=' | 'contains';
export type LogicalOperator = 'AND' | 'OR';

export interface Rule {
  id: string;
  type: 'rule';
  field: FieldType;
  operator: OperatorType;
  value: string;
}

export interface Group {
  id: string;
  type: 'group';
  operator: LogicalOperator;
  children: (Rule | Group)[];
}

export type ConditionNode = Rule | Group;

export const FIELDS: FieldType[] = ['Price', 'Category', 'Rating'];
export const OPERATORS: OperatorType[] = ['>', '<', '=', '!=', '>=', '<=', 'contains'];
