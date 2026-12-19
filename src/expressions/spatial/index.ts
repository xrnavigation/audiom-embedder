// Barrel exports for spatial abstractions

export type { BoundingBox } from './BoundingBox.js';
export { bbox, toOgcBboxParam, toOverpassBboxFilter, toEsriEnvelope } from './BoundingBox.js';

export {
  SpatialRelationship,
  GeometryType,
  DistanceUnit,
  SpatialFilter,
} from './EsriSpatialFilter.js';
export type { ISpatialFilter, EsriEnvelope, EsriPoint, GeometryInput } from './EsriSpatialFilter.js';

export { OverpassAroundFilter } from './OverpassSpatialFilter.js';
