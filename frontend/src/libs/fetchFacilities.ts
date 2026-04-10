import { API_BASE_URL } from '../config/api';

export async function fetchFacilities(category2?: string, bounds?: any) {
  if (!bounds) return [];

  const { minLat, maxLat, minLon, maxLon } = bounds;

  let url = `${API_BASE_URL}/facilities?minLat=${minLat}&maxLat=${maxLat}&minLon=${minLon}&maxLon=${maxLon}`;

  if (category2) {
    url += `&category2=${encodeURIComponent(category2)}`;
  }


  const res = await fetch(url);
  const json = await res.json();

  return json; // FastAPI returns array directly
}
