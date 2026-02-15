import type { AlertColor } from '@mui/material';

export type Toast = {
  open: boolean;
  severity: AlertColor;
  message: string;
};

export const closedToast: Toast = { open: false, severity: 'info', message: '' };
