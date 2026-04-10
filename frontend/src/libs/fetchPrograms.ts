// libs/fetchPrograms.ts
import { API_BASE_URL } from '../config/api';

export async function fetchPrograms(facilityId: number) {
  const res = await fetch(`${API_BASE_URL}/programs?facility_id=${facilityId}`);
  const data = await res.json();

  console.log("Fetched programs:", data);
  return data; // 배열 형태
}
