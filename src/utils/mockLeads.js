export const MOCK_LEADS = [
  { id: '1', name: 'Alice Thomas', location: 'Kollam', score: 85, lat: 8.8811, lon: 76.5846 },
  { id: '2', name: 'Ravi Menon', location: 'Trivandrum', score: 72, lat: 8.5241, lon: 76.9366 },
  { id: '3', name: 'Meera Nair', location: 'Kochi', score: 91, lat: 9.9312, lon: 76.2673 },
  { id: '4', name: 'John Mathew', location: 'Alappuzha', score: 68, lat: 9.4981, lon: 76.3388 },
  { id: '5', name: 'Sneha Pillai', location: 'Kollam', score: 95, lat: 8.8811, lon: 76.5846 },
];

export function findNearestLead(userLat, userLon) {
  if (!userLat || !userLon) return null;

  let best = null;

  for (const lead of MOCK_LEADS) {
    if (!lead.lat || !lead.lon) continue;
    const d = distanceInKm(userLat, userLon, lead.lat, lead.lon);
    if (!best || d < best.distance) {
      best = { lead, distance: d };
    }
  }

  return best;
}

export function distanceInKm(lat1, lon1, lat2, lon2) {
  const toRad = v => (v * Math.PI) / 180;
  const R = 6371;
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) ** 2;
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}
