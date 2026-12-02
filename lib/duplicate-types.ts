export type DuplicateServiceKey =
  | 'gm'
  | 'medopd'
  | 'surgopd'
  | 'anc'
  | 'pnc'
  | 'delivery'
  | 'fp'
  | 'rh'
  | 'ipd';

export type DuplicateRow = {
  key: DuplicateServiceKey;
  label: string;
  groups: number;
  extraRows: number;
  orphanLabs: number;
};

export type DuplicateRange = {
  from?: string | null;
  to?: string | null;
  projectId?: string | null;
};

export type DuplicateDetail = {
  id: number;
  regId: string;
  providedDate: string;
  insertedDate: string;
  treatment: string;
  remove: boolean;
};
