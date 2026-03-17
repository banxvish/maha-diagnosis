import api from './client';

// Interface definitions based on python schema definition
export interface Medicine {
  id?: number;
  name: string;
  dosage: string;
  time: string;
  frequency: string;
  stock: number;
  notes?: string;
  created_at?: string;
}

export interface History {
  id?: number;
  medicine_id: number;
  date: string;
  status: 'taken' | 'skipped' | 'missed';
}

export interface Caregiver {
  id?: number;
  name: string;
  phone: string;
}

export interface AdherenceReport {
  total: number;
  taken: number;
  missed: number;
  adherence: number;
}

// Medicines API
export const getMedicines = async () => {
    const response = await api.get('/medicines/');
    return response.data as Medicine[];
};

export const createMedicine = async (medicine: Medicine) => {
    const response = await api.post('/medicines/', medicine);
    return response.data as Medicine;
};

export const updateMedicine = async (id: number, medicine: Medicine) => {
    const response = await api.put(`/medicines/${id}`, medicine);
    return response.data as Medicine;
};

export const deleteMedicine = async (id: number) => {
    const response = await api.delete(`/medicines/${id}`);
    return response.data;
};

// History API
export const getHistory = async () => {
    const response = await api.get('/history/');
    return response.data as History[];
};

export const recordHistory = async (history: History) => {
    const response = await api.post('/history/', history);
    return response.data as History;
};

export const getHistoryByMedicine = async (medicineId: number) => {
    const response = await api.get(`/history/${medicineId}`);
    return response.data as History[];
};

// Caregiver API
export const getCaregivers = async () => {
    const response = await api.get('/caregiver/');
    return response.data as Caregiver[];
};

export const createCaregiver = async (caregiver: Caregiver) => {
    const response = await api.post('/caregiver/', caregiver);
    return response.data as Caregiver;
};

export const updateCaregiver = async (id: number, caregiver: Caregiver) => {
    const response = await api.put(`/caregiver/${id}`, caregiver);
    return response.data as Caregiver;
};

// Reports API
export const getAdherenceReport = async () => {
    const response = await api.get('/reports/adherence');
    return response.data as AdherenceReport;
};
