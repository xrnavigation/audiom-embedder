// Barrel exports for the expressions module

export type {
  Expression,
  ComparisonExpr,
  LogicalExpr,
  NotExpr,
  LikeExpr,
  InExpr,
  BetweenExpr,
  IsNullExpr,
  RawExpr,
  LiteralValue
} from './Expression.js';
export { ComparisonOp, LogicalOp, ExpressionType } from './Expression.js';

export { FieldRef, field, and, or, not, raw } from './AttributeFilter.js';

export {
  SpatialRelationship,
  GeometryType,
  DistanceUnit,
  SpatialFilter
} from './spatial/EsriSpatialFilter.js';
export type { ISpatialFilter, EsriEnvelope, EsriPoint, GeometryInput } from './spatial/EsriSpatialFilter.js';

export type { BoundingBox } from './spatial/index.js';
export { bbox, toOgcBboxParam, toOverpassBboxFilter, toEsriEnvelope } from './spatial/index.js';
export { OverpassAroundFilter } from './spatial/index.js';

export {
  TimeInstant,
  TimeExtent,
  IntervalUnit,
  CompoundIntervalUnit,
  interval,
  intervalToString
} from './temporal/EsriTemporalFilter.js';
export type { IntervalExpression } from './temporal/EsriTemporalFilter.js';

export { DateTimeInstant, DateTimeInterval, toRfc3339 } from './temporal/index.js';

export { parse } from './parsing/index.js';

export { toEsriSql, toCql2Text, toOverpassFilters, UnsupportedOverpassExpressionError } from './serializers/index.js';

export {
  SortOrder,
  orderBy,
  orderByFieldsToString
} from './QueryOptions.js';
export type { OrderByField, PaginationOptions } from './QueryOptions.js';

export {
  toEsriParams,
  toOgcParams,
  toOverpassQuery,
  OverpassElementType,
} from './SourceTypeSerializer.js';
export type {
  EsriParamOptions,
  OgcParamOptions,
  OverpassQueryOptions,
  OverpassOutputOptions,
} from './SourceTypeSerializer.js';
