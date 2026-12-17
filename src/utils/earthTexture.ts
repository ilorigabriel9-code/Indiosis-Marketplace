import * as THREE from 'three';
import { CONTINENT_POLYGONS, MARITIME_TRADE_LANES } from './earthData';

/**
 * Converts Latitude & Longitude in degrees to 3D Cartesian coordinates.
 * lat: -90 to +90
 * lon: -180 to +180
 */
export function latLonToVector3(lat: number, lon: number, radius: number): THREE.Vector3 {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lon + 180) * (Math.PI / 180);

  const x = -(radius * Math.sin(phi) * Math.cos(theta));
  const z = radius * Math.sin(phi) * Math.sin(theta);
  const y = radius * Math.cos(phi);

  return new THREE.Vector3(x, y, z);
}

/**
 * Creates intermediate 3D points along a great-circle arc between two coordinates,
 * elevated outward to form a graceful 3D parabolic trajectory above the globe surface.
 */
export function createCurvedArcPoints(
  lat1: number,
  lon1: number,
  lat2: number,
  lon2: number,
  globeRadius: number,
  maxElevation = 0.38,
  pointCount = 64
): THREE.Vector3[] {
  const start = latLonToVector3(lat1, lon1, globeRadius);
  const end = latLonToVector3(lat2, lon2, globeRadius);

  const points: THREE.Vector3[] = [];
  const mid = new THREE.Vector3().addVectors(start, end).multiplyScalar(0.5);
  const distance = start.distanceTo(end);

  // Elevation proportional to distance, capped to avoid excessive heights
  const elevation = globeRadius + Math.min(distance * 0.36, maxElevation * globeRadius);
  const normal = mid.clone().normalize();
  const controlPoint = normal.multiplyScalar(elevation);

  // Sample quadratic bezier curve
  for (let i = 0; i <= pointCount; i++) {
    const t = i / pointCount;
    // B(t) = (1-t)^2 * start + 2*(1-t)*t * control + t^2 * end
    const p = new THREE.Vector3();
    const oneMinusT = 1 - t;
    p.addScaledVector(start, oneMinusT * oneMinusT);
    p.addScaledVector(controlPoint, 2 * oneMinusT * t);
    p.addScaledVector(end, t * t);
    points.push(p);
  }

  return points;
}

/**
 * Generates a high-definition editorial procedural Earth texture on an offscreen HTML5 canvas (4096x2048).
 * Renders continent silhouettes, topographic contour hatching, graticule coordinate lines,
 * maritime trade conduits, and delicate industrial cartographic markings.
 */
export function createProceduralEarthTexture(isDark: boolean): THREE.CanvasTexture {
  const width = 4096;
  const height = 2048;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');

  if (!ctx) {
    const fallback = new THREE.CanvasTexture(canvas);
    return fallback;
  }

  // 1. Ocean base gradient
  if (isDark) {
    // Deep dark-earth charcoal with atmospheric marine gradient
    const oceanGrad = ctx.createLinearGradient(0, 0, 0, height);
    oceanGrad.addColorStop(0, '#0F1813');
    oceanGrad.addColorStop(0.3, '#142019');
    oceanGrad.addColorStop(0.5, '#192820');
    oceanGrad.addColorStop(0.7, '#142019');
    oceanGrad.addColorStop(1, '#0F1813');
    ctx.fillStyle = oceanGrad;
  } else {
    // Warm natural paper with subtle sage tint
    const oceanGrad = ctx.createLinearGradient(0, 0, 0, height);
    oceanGrad.addColorStop(0, '#EAE5D8');
    oceanGrad.addColorStop(0.5, '#F4F1E6');
    oceanGrad.addColorStop(1, '#EAE5D8');
    ctx.fillStyle = oceanGrad;
  }
  ctx.fillRect(0, 0, width, height);

  // Coordinate mapper: [lat, lon] -> [canvasX, canvasY]
  const project = (lat: number, lon: number): [number, number] => {
    const x = ((lon + 180) / 360) * width;
    const y = ((90 - lat) / 180) * height;
    return [x, y];
  };

  // 2. Graticule lines (Latitude & Longitude grid)
  ctx.strokeStyle = isDark ? 'rgba(194, 215, 122, 0.07)' : 'rgba(38, 59, 48, 0.06)';
  ctx.lineWidth = 1.0;

  // Latitude parallels every 15°
  for (let lat = -75; lat <= 75; lat += 15) {
    const y = ((90 - lat) / 180) * height;
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(width, y);
    ctx.stroke();
  }

  // Longitude meridians every 15°
  for (let lon = -180; lon <= 180; lon += 15) {
    const x = ((lon + 180) / 360) * width;
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, height);
    ctx.stroke();
  }

  // Tropics: Cancer (23.5° N) & Capricorn (23.5° S)
  const tropicColor = isDark ? 'rgba(199, 123, 91, 0.22)' : 'rgba(199, 123, 91, 0.2)';
  ctx.strokeStyle = tropicColor;
  ctx.lineWidth = 1.2;
  ctx.setLineDash([6, 10]);
  [23.5, -23.5].forEach((lat) => {
    const y = ((90 - lat) / 180) * height;
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(width, y);
    ctx.stroke();
  });
  ctx.setLineDash([]);

  // Equator highlight (Latitude 0) in Terracotta/Lime
  const eqY = height / 2;
  ctx.strokeStyle = isDark ? 'rgba(199, 123, 91, 0.45)' : 'rgba(199, 123, 91, 0.35)';
  ctx.lineWidth = 2.4;
  ctx.setLineDash([12, 8]);
  ctx.beginPath();
  ctx.moveTo(0, eqY);
  ctx.lineTo(width, eqY);
  ctx.stroke();
  ctx.setLineDash([]);

  // Prime Meridian highlight (Longitude 0)
  const pmX = width / 2;
  ctx.strokeStyle = isDark ? 'rgba(194, 215, 122, 0.35)' : 'rgba(38, 59, 48, 0.25)';
  ctx.lineWidth = 2.0;
  ctx.beginPath();
  ctx.moveTo(pmX, 0);
  ctx.lineTo(pmX, height);
  ctx.stroke();

  // 3. Maritime Trade Conduits (Faint oceanic industrial corridors)
  ctx.strokeStyle = isDark ? 'rgba(126, 176, 213, 0.25)' : 'rgba(70, 110, 140, 0.22)';
  ctx.lineWidth = 1.6;
  ctx.setLineDash([4, 8]);
  MARITIME_TRADE_LANES.forEach((lane) => {
    if (lane.length < 2) return;
    ctx.beginPath();
    const [startLat, startLon] = lane[0];
    const [startX, startY] = project(startLat, startLon);
    ctx.moveTo(startX, startY);
    for (let i = 1; i < lane.length; i++) {
      const [pLat, pLon] = lane[i];
      const [px, py] = project(pLat, pLon);
      ctx.lineTo(px, py);
    }
    ctx.stroke();
  });
  ctx.setLineDash([]);

  // 4. Continent landmasses
  ctx.fillStyle = isDark ? '#22352B' : '#E2DDCF';
  ctx.strokeStyle = isDark ? '#C2D77A' : '#708260';
  ctx.lineWidth = 2.0;

  CONTINENT_POLYGONS.forEach((polygon) => {
    if (polygon.length < 3) return;
    ctx.beginPath();
    const [startLat, startLon] = polygon[0];
    const [startX, startY] = project(startLat, startLon);
    ctx.moveTo(startX, startY);

    for (let i = 1; i < polygon.length; i++) {
      const [pLat, pLon] = polygon[i];
      const [px, py] = project(pLat, pLon);
      ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  });

  // 5. Topographic & Industrial Contour Isolines on Continents
  ctx.strokeStyle = isDark ? 'rgba(194, 215, 122, 0.12)' : 'rgba(38, 59, 48, 0.09)';
  ctx.lineWidth = 1.0;
  CONTINENT_POLYGONS.forEach((polygon) => {
    if (polygon.length < 3) return;
    // Calculate simple geometric center
    let sumLat = 0;
    let sumLon = 0;
    polygon.forEach(([lat, lon]) => {
      sumLat += lat;
      sumLon += lon;
    });
    const cLat = sumLat / polygon.length;
    const cLon = sumLon / polygon.length;

    // Draw 2 concentric scaled inner contour loops
    [0.72, 0.45].forEach((scale) => {
      ctx.beginPath();
      const [firstLat, firstLon] = polygon[0];
      const sLat0 = cLat + (firstLat - cLat) * scale;
      const sLon0 = cLon + (firstLon - cLon) * scale;
      const [sx0, sy0] = project(sLat0, sLon0);
      ctx.moveTo(sx0, sy0);

      for (let i = 1; i < polygon.length; i++) {
        const [pLat, pLon] = polygon[i];
        const sLat = cLat + (pLat - cLat) * scale;
        const sLon = cLon + (pLon - cLon) * scale;
        const [px, py] = project(sLat, sLon);
        ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.stroke();
    });
  });

  // 6. Stippled Industrial Survey Matrix on Landmasses
  ctx.fillStyle = isDark ? 'rgba(194, 215, 122, 0.22)' : 'rgba(38, 59, 48, 0.16)';
  for (let lat = -60; lat <= 70; lat += 2.5) {
    for (let lon = -180; lon < 180; lon += 2.5) {
      if (checkIsLandAccurate(lat, lon)) {
        const [px, py] = project(lat, lon);
        ctx.beginPath();
        ctx.arc(px, py, 1.3, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }

  // 7. Degree notations along Equator and Prime Meridian
  ctx.font = '16px monospace';
  ctx.fillStyle = isDark ? 'rgba(194, 215, 122, 0.45)' : 'rgba(38, 59, 48, 0.4)';
  for (let lon = -150; lon <= 150; lon += 30) {
    if (lon === 0) continue;
    const [px, py] = project(1.2, lon);
    const label = `${Math.abs(lon)}°${lon > 0 ? 'E' : 'W'}`;
    ctx.fillText(label, px - 18, py - 6);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.ClampToEdgeWrapping;
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

/**
 * Checks whether coordinates fall on continental landmasses.
 */
function checkIsLandAccurate(lat: number, lon: number): boolean {
  // Africa
  if (lat >= -35 && lat <= 37 && lon >= -18 && lon <= 52) {
    if (lat < 5 && lon < 8 && lon < -12) return false;
    return true;
  }
  // Europe & Scandinavia
  if (lat >= 36 && lat <= 72 && lon >= -10 && lon <= 45) return true;
  // Eurasia / Siberia / Central Asia
  if (lat >= 8 && lat <= 76 && lon >= 45 && lon <= 170) return true;
  // Indian Subcontinent
  if (lat >= 7 && lat <= 35 && lon >= 68 && lon <= 92) return true;
  // East Asia (China, Korea, Japan)
  if (lat >= 18 && lat <= 52 && lon >= 100 && lon <= 145) return true;
  // North America
  if (lat >= 12 && lat <= 72 && lon >= -168 && lon <= -52) return true;
  // Central America
  if (lat >= 7 && lat <= 18 && lon >= -100 && lon <= -75) return true;
  // South America
  if (lat >= -56 && lat <= 12 && lon >= -82 && lon <= -34) return true;
  // Australia
  if (lat >= -40 && lat <= -10 && lon >= 113 && lon <= 154) return true;
  return false;
}

/**
 * Generates an array of 3D point positions clustered on Earth's landmasses.
 * Used for the scientific point-cloud sphere.
 */
export function generateLandPoints(globeRadius: number, density = 4800): Float32Array {
  const positions = new Float32Array(density * 3);
  let index = 0;
  const phiWeight = (1 + Math.sqrt(5)) / 2; // Golden ratio

  for (let i = 0; i < density * 3 && index < density; i++) {
    const theta = (2 * Math.PI * i) / phiWeight;
    const phi = Math.acos(1 - (2 * (i + 0.5)) / (density * 2.8));

    const lat = 90 - (phi * 180) / Math.PI;
    const lon = (((theta * 180) / Math.PI) % 360) - 180;

    const isLand = checkIsLandAccurate(lat, lon);
    if (isLand || i % 6 === 0) {
      const p = latLonToVector3(lat, lon, globeRadius * 1.008);
      positions[index * 3] = p.x;
      positions[index * 3 + 1] = p.y;
      positions[index * 3 + 2] = p.z;
      index++;
    }
  }

  return positions.subarray(0, index * 3);
}
