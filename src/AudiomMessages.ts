import { Coordinates } from './Coordinates.js';

// ─── Outbound Event Types (Embed → Parent) ────────────────────────────

/**
 * Event types sent from the embedded Audiom map to the parent window
 */
export enum AudiomOutboundEventType {
  /** Embed is fully initialized and ready to receive commands */
  Ready = 'ready',
  /** Avatar position changed */
  PositionChanged = 'positionChanged',
  /** Avatar entered one or more map features */
  FeatureEntered = 'featureEntered',
  /** Avatar exited one or more map features */
  FeatureExited = 'featureExited',
  /** Avatar crossed a feature boundary; contains all enclosing features */
  FeatureSelected = 'featureSelected',
  /** Response to a getState query */
  StateChanged = 'stateChanged',
  /** Response to getFeatures: the loaded map as GeoJSON */
  Features = 'features',
  /** Loaded extent and declared coordinate reference system */
  WorldInfo = 'worldInfo',
  /** Visual camera viewport, independent of the avatar */
  ViewChanged = 'viewChanged',
  /** Deliberate host action from the audio map */
  HostAction = 'hostAction',
  /** An error occurred processing an inbound command */
  Error = 'error'
}

/**
 * Error codes returned by the embedded Audiom map
 */
export enum AudiomErrorCode {
  /** Message from a disallowed origin */
  INVALID_ORIGIN = 'INVALID_ORIGIN',
  /** Message format is invalid */
  INVALID_MESSAGE = 'INVALID_MESSAGE',
  /** Unknown command type */
  UNKNOWN_COMMAND = 'UNKNOWN_COMMAND',
  /** Command execution failed */
  COMMAND_FAILED = 'COMMAND_FAILED',
  /** API not initialized */
  NOT_READY = 'NOT_READY'
}

/**
 * Payload for a map feature
 */
export interface IFeaturePayload {
  id: string;
  name: string;
  type: string;
  position: [number, number];
  properties: Record<string, unknown>;
}

// ─── Outbound Payloads ─────────────────────────────────────────────────

export interface IReadyPayload {
  apiVersion: string;
}

export interface IPositionChangedPayload {
  position: [number, number];
}

export interface IFeatureEnteredPayload {
  features: IFeaturePayload[];
}

export interface IFeatureExitedPayload {
  features: IFeaturePayload[];
}

export interface IFeatureSelectedPayload {
  features: IFeaturePayload[];
}

export interface IStateChangedPayload {
  position: [number, number];
}

export interface IAudiomErrorPayload {
  code: AudiomErrorCode;
  message: string;
  /** Echoed when the failed request supplied an id. */
  id?: string;
}

/** Loaded map export. `geojson` is an object, not a JSON string. */
export interface IFeaturesPayload {
  geojson: Record<string, unknown>;
  /** Echoed request id, when the parent supplied one. */
  id?: string;
}

/** Loaded-data extent in the declared CRS, not the host camera extent. */
export interface IWorldInfoPayload {
  bbox: [number, number, number, number] | [number, number, number, number, number, number];
  crs: string | null;
  mapType: string;
  featureCount: number;
  /** Echoed request id, when the parent supplied one. */
  id?: string;
}

/** Visual camera viewport in geographic coordinates. */
export interface IViewChangedPayload {
  /** [west, south, east, north]. May cross the antimeridian. */
  bounds: [number, number, number, number];
  zoom: number;
}

/** Control+Shift+Enter on the audio map. The host chooses the application behavior. */
export interface IHostActionPayload {
  position: [number, number];
  /** Degrees clockwise from north. */
  orientation: number;
}

// ─── Outbound Message Union ────────────────────────────────────────────

export type AudiomOutboundMessage =
  | { type: AudiomOutboundEventType.Ready; payload: IReadyPayload }
  | { type: AudiomOutboundEventType.PositionChanged; payload: IPositionChangedPayload }
  | { type: AudiomOutboundEventType.FeatureEntered; payload: IFeatureEnteredPayload }
  | { type: AudiomOutboundEventType.FeatureExited; payload: IFeatureExitedPayload }
  | { type: AudiomOutboundEventType.FeatureSelected; payload: IFeatureSelectedPayload }
  | { type: AudiomOutboundEventType.StateChanged; payload: IStateChangedPayload }
  | { type: AudiomOutboundEventType.Features; id?: string; payload: Omit<IFeaturesPayload, 'id'> }
  | { type: AudiomOutboundEventType.WorldInfo; id?: string; payload: Omit<IWorldInfoPayload, 'id'> }
  | { type: AudiomOutboundEventType.ViewChanged; payload: IViewChangedPayload }
  | { type: AudiomOutboundEventType.HostAction; payload: IHostActionPayload }
  | { type: AudiomOutboundEventType.Error; id?: string; payload: Omit<IAudiomErrorPayload, 'id'> };

// ─── Inbound Command Types (Parent → Embed) ───────────────────────────

/**
 * Command types sent from the parent window to the embedded Audiom map
 */
export enum AudiomInboundCommandType {
  /** Enable sounds without moving focus or changing the selected speech mode. */
  EnableSounds = 'enableSounds',
  /** Move the avatar to a specific position */
  MoveAvatar = 'moveAvatar',
  /** Query the current avatar position */
  GetState = 'getState',
  /** Query features currently enclosing the avatar */
  GetEnclosingFeatures = 'getEnclosingFeatures',
  /** Set feature type filters */
  SetFilters = 'setFilters',
  /** Execute an Audiom keyboard command programmatically */
  ExecuteCommand = 'executeCommand',
  /** Request the loaded map as GeoJSON. Does not move the avatar or camera. */
  GetFeatures = 'getFeatures',
  /** Request the loaded extent and declared coordinate reference system. */
  GetWorldInfo = 'getWorldInfo'
}

// ─── Inbound Payloads ──────────────────────────────────────────────────

export interface IMoveAvatarPayload {
  position: [number, number];
}

export interface ISetFiltersPayload {
  /** Feature types to show globally */
  global?: string[];
  /** Feature types to include in sonar scan */
  scan?: string[];
}

export interface IExecuteCommandPayload {
  command: string;
}

// ─── Inbound Command Union ─────────────────────────────────────────────

export type AudiomInboundCommand =
  | { type: AudiomInboundCommandType.EnableSounds }
  | { type: AudiomInboundCommandType.MoveAvatar; payload: IMoveAvatarPayload }
  | { type: AudiomInboundCommandType.GetState }
  | { type: AudiomInboundCommandType.GetEnclosingFeatures }
  | { type: AudiomInboundCommandType.SetFilters; payload: ISetFiltersPayload }
  | { type: AudiomInboundCommandType.ExecuteCommand; payload: IExecuteCommandPayload }
  | { type: AudiomInboundCommandType.GetFeatures; id?: string }
  | { type: AudiomInboundCommandType.GetWorldInfo; id?: string };

// ─── Listener Types ────────────────────────────────────────────────────

/**
 * Map from outbound event types to their payload types
 */
export interface AudiomEventPayloadMap {
  [AudiomOutboundEventType.Ready]: IReadyPayload;
  [AudiomOutboundEventType.PositionChanged]: IPositionChangedPayload;
  [AudiomOutboundEventType.FeatureEntered]: IFeatureEnteredPayload;
  [AudiomOutboundEventType.FeatureExited]: IFeatureExitedPayload;
  [AudiomOutboundEventType.Features]: IFeaturesPayload;
  [AudiomOutboundEventType.WorldInfo]: IWorldInfoPayload;
  [AudiomOutboundEventType.ViewChanged]: IViewChangedPayload;
  [AudiomOutboundEventType.HostAction]: IHostActionPayload;
  [AudiomOutboundEventType.FeatureSelected]: IFeatureSelectedPayload;
  [AudiomOutboundEventType.StateChanged]: IStateChangedPayload;
  [AudiomOutboundEventType.Error]: IAudiomErrorPayload;
}

/**
 * Typed listener callback for a specific outbound event.
 * Correlation ids travel beside the payload on the wire and are copied onto
 * the object passed to the listener.
 */
export type AudiomEventListener<T extends AudiomOutboundEventType> =
  (payload: AudiomEventPayloadMap[T]) => void;

function echoedId(data: { id?: unknown; payload?: unknown }): unknown {
  if (typeof data.id !== 'string') return data.payload;
  if (data.payload && typeof data.payload === 'object') {
    return { ...data.payload, id: data.id };
  }
  return { id: data.id };
}

// ─── Message Handler ───────────────────────────────────────────────────

/**
 * Helper class for bidirectional PostMessage communication with an embedded Audiom map.
 *
 * Listens for outbound events from the embed and provides methods to send
 * inbound commands to the embed.
 */
export class AudiomMessageHandler {
  private listenerMap: Map<AudiomOutboundEventType, Set<AudiomEventListener<any>>> = new Map();
  private allowedOrigin?: string;
  private messageListener?: (event: MessageEvent) => void;

  /**
   * @param allowedOrigin  If provided, only messages from this origin are accepted.
   */
  constructor(allowedOrigin?: string) {
    this.allowedOrigin = allowedOrigin;
  }

  // ── Event Listeners ────────────────────────────────────────────────

  /**
   * Register a typed listener for an outbound event from the embed.
   */
  on<T extends AudiomOutboundEventType>(
    eventType: T,
    listener: AudiomEventListener<T>
  ): void {
    let listeners = this.listenerMap.get(eventType);
    if (!listeners) {
      listeners = new Set();
      this.listenerMap.set(eventType, listeners);
    }
    listeners.add(listener);
    this.ensureListening();
  }

  /**
   * Remove a specific listener for an outbound event.
   */
  off<T extends AudiomOutboundEventType>(
    eventType: T,
    listener: AudiomEventListener<T>
  ): void {
    const listeners = this.listenerMap.get(eventType);
    if (listeners) {
      listeners.delete(listener);
      if (listeners.size === 0) {
        this.listenerMap.delete(eventType);
      }
    }
    if (this.listenerMap.size === 0) {
      this.stopListening();
    }
  }

  /**
   * Remove all listeners, optionally for a specific event type.
   */
  removeAllListeners(eventType?: AudiomOutboundEventType): void {
    if (eventType) {
      this.listenerMap.delete(eventType);
    } else {
      this.listenerMap.clear();
    }
    if (this.listenerMap.size === 0) {
      this.stopListening();
    }
  }

  // ── Inbound Commands ───────────────────────────────────────────────

  /** Request sound activation. Browser audio policies may still require a gesture in the iframe. */
  enableSounds(iframe: HTMLIFrameElement, targetOrigin: string): void {
    this.postCommand(iframe, { type: AudiomInboundCommandType.EnableSounds }, targetOrigin);
  }

  /**
   * Move the avatar to a specific geographic position.
   */
  moveAvatar(iframe: HTMLIFrameElement, position: Coordinates | [number, number], targetOrigin: string): void {
    const pos: [number, number] = position instanceof Coordinates
      ? position.toArray()
      : position;
    this.postCommand(iframe, {
      type: AudiomInboundCommandType.MoveAvatar,
      payload: { position: pos }
    }, targetOrigin);
  }

  /**
   * Query the current avatar position. The embed responds with a `stateChanged` event.
   */
  getState(iframe: HTMLIFrameElement, targetOrigin: string): void {
    this.postCommand(iframe, {
      type: AudiomInboundCommandType.GetState
    }, targetOrigin);
  }

  /**
   * Query features currently enclosing the avatar. The embed responds with a `featureSelected` event.
   */
  getEnclosingFeatures(iframe: HTMLIFrameElement, targetOrigin: string): void {
    this.postCommand(iframe, {
      type: AudiomInboundCommandType.GetEnclosingFeatures
    }, targetOrigin);
  }

  /**
   * Set feature type filters for global display and/or sonar scanning.
   */
  setFilters(iframe: HTMLIFrameElement, filters: ISetFiltersPayload, targetOrigin: string): void {
    this.postCommand(iframe, {
      type: AudiomInboundCommandType.SetFilters,
      payload: filters
    }, targetOrigin);
  }

  /**
   * Execute an Audiom keyboard command programmatically.
   */
  executeCommand(iframe: HTMLIFrameElement, command: string, targetOrigin: string): void {
    this.postCommand(iframe, {
      type: AudiomInboundCommandType.ExecuteCommand,
      payload: { command }
    }, targetOrigin);
  }

  /**
   * Request the currently loaded map as GeoJSON. The embed responds with `features`.
   * This does not move the avatar, camera, or focus.
   */
  getFeatures(iframe: HTMLIFrameElement, targetOrigin: string, id?: string): void {
    this.postCommand(iframe, {
      type: AudiomInboundCommandType.GetFeatures,
      ...(id !== undefined ? { id } : {})
    }, targetOrigin);
  }

  /**
   * Request the loaded extent and declared coordinate reference system.
   * The embed responds with `worldInfo`.
   */
  getWorldInfo(iframe: HTMLIFrameElement, targetOrigin: string, id?: string): void {
    this.postCommand(iframe, {
      type: AudiomInboundCommandType.GetWorldInfo,
      ...(id !== undefined ? { id } : {})
    }, targetOrigin);
  }

  // ── Lifecycle ──────────────────────────────────────────────────────

  /**
   * Clean up the message handler and remove all listeners.
   */
  dispose(): void {
    this.removeAllListeners();
  }

  // ── Private ────────────────────────────────────────────────────────

  private postCommand(iframe: HTMLIFrameElement, command: AudiomInboundCommand, targetOrigin: string): void {
    iframe.contentWindow?.postMessage(command, targetOrigin);
  }

  private ensureListening(): void {
    if (this.messageListener) {
      return;
    }

    this.messageListener = (event: MessageEvent) => {
      if (this.allowedOrigin && event.origin !== this.allowedOrigin) {
        return;
      }

      const data = event.data;
      if (!data || typeof data.type !== 'string') {
        return;
      }

      const listeners = this.listenerMap.get(data.type as AudiomOutboundEventType);
      if (listeners) {
        const argument = echoedId(data);
        listeners.forEach(listener => {
          listener(argument);
        });
      }
    };

    window.addEventListener('message', this.messageListener, false);
  }

  private stopListening(): void {
    if (this.messageListener) {
      window.removeEventListener('message', this.messageListener);
      this.messageListener = undefined;
    }
  }
}
