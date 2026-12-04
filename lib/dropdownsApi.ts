import { api } from "./api";

export interface CustomCity {
  _id: string;
  countryCode: string;
  stateCode: string;
  name: string;
  isActive: boolean;
}

export interface LocationItem {
  _id: string;
  name: string;
  countryCode: string;
  stateCode?: string;
}

// api.get memoises GETs for a moment; the timestamp keeps locations fresh after a change.
const fresh = () => `_=${Date.now()}`;

export const locationsApi = {
  countries: () => api.get<LocationItem[]>("/crm-countries"),
  states: (countryCode: string) => api.get<LocationItem[]>(`/crm-states?countryCode=${encodeURIComponent(countryCode)}`),
  customCities: () => api.get<CustomCity[]>(`/locations/admin/cities?${fresh()}`),
  addCity: (stateCode: string, name: string) => api.post<CustomCity>("/locations/admin/cities", { stateCode, name }),
  updateCity: (id: string, data: Partial<Pick<CustomCity, "name" | "isActive">>) =>
    api.patch<CustomCity>(`/locations/admin/cities/${id}`, data),
  removeCity: (id: string) => api.delete<null>(`/locations/admin/cities/${id}`),
};
