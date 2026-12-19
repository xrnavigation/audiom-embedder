// Main exports for the audiom-embedder package

export { AudiomEmbedConfig } from './AudiomEmbedConfig.js';
export type { IAudiomEmbedConfig } from './AudiomEmbedConfig.js';

export { Coordinates } from './Coordinates.js';
export type { ICoordinates } from './Coordinates.js';

export { AudiomSource } from './AudiomSource.js';
export type { IAudiomSource } from './AudiomSource.js';

export { StepSize } from './StepSize.js';

export { AudiomMessageHandler, AudiomOutboundEventType, AudiomInboundCommandType, AudiomErrorCode } from './AudiomMessages.js';
export type {
  AudiomOutboundMessage,
  AudiomInboundCommand,
  IFeaturesPayload,
  IWorldInfoPayload,
  IViewChangedPayload,
  IHostActionPayload,
  IAudiomErrorPayload,
} from './AudiomMessages.js';

export * from './expressions/index.js';
