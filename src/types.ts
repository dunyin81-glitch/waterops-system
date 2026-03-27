export interface MaintenanceTask {
  id: string;
  title: string;
  code: string;
  location: string;
  time: string;
  status: 'pending' | 'in-progress' | 'completed' | 'escalated';
  type: 'pump' | 'pipe' | 'meter' | 'valve' | 'electrical';
}

export interface PaymentRecord {
  id: string;
  name: string;
  initials: string;
  region: string;
  date: string;
  amount: number;
  method: 'mobile' | 'cash' | 'card' | 'transfer';
}

export interface ActivityLog {
  id: string;
  title: string;
  subtitle: string;
  time: string;
  status: 'completed' | 'pending' | 'in-progress';
  type: 'payment' | 'maintenance' | 'alert';
}
