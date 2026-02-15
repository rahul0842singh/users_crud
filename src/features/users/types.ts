export type FieldType = 'text' | 'email' | 'tel' | 'date';

export type UserField = {
  name: string;
  label: string;
  type: FieldType;
  required?: boolean;
  minLength?: number;
  maxLength?: number;
  pattern?: RegExp;
  helperText?: string;
};

export type User = {
  id: number;
  [key: string]: unknown;
};

export type UserCreateInput = Omit<User, 'id'>;
