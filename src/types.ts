export type Page = 'landing' | 'vehicle-details' | 'driver-details' | 'compare-plans' | 'dashboard';

export interface AppState {
  currentPage: Page;
  user: {
    name: string;
    email: string;
    dob: string;
    phone: string;
  };
  vehicle: {
    brand: string;
    model: string;
    year: string;
    fuelType: string;
  };
  selectedPlan: string | null;
}

export const initialAppState: AppState = {
  currentPage: 'landing',
  user: {
    name: '',
    email: '',
    dob: '',
    phone: '',
  },
  vehicle: {
    brand: '',
    model: '',
    year: '',
    fuelType: '',
  },
  selectedPlan: null,
};
