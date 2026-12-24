/** An event as returned inside a ticket by the older ticket API. */
export interface EventInterface {
  id: number;
  name: string;
  slug: string;
  thumbnail?: string;
  image: string;
  gallery?: string[];
  description?: string;
  tags?: string[];
  total_count?: number;
  remain_count?: number;
  short_description?: string;
  event_time: string;
  location_name?: string;
  location_address?: string;
  location_lat?: string;
  location_lng?: string;
  price?: number;
  created_at?: string;
  updated_at?: number;
  hasTicket?: boolean;
}

export interface EventType {
  id: number;
  name: string;
  code: string;
}

/** An event from the Quarkus event API. Dates are ISO 8601 in UTC. */
export interface JugEvent {
  id: number;
  subject: string;
  code: string;
  startDate: string;
  endDate: string;
  eventType: EventType;
  data: Record<string, unknown> | null;
  description: string | null;
  address: string | null;
  linkGoogleMap: string | null;
  /** In rials. 0 is free; null means tickets are not on sale. */
  price: number | null;
  /** Null, like remainingCapacity, means unlimited. */
  capacity: number | null;
  remainingCapacity: number | null;
  /** Name of an image uploaded to the event API, shown on event cards. */
  thumbnail: string | null;
  /** Full https links or storage paths; the first is the cover. */
  gallery: string[];
  /** Id in the payment system, not the id above. Tickets can only be bought when it is set. */
  paymentEventId: number | null;
  createdAt: string;
  updatedAt: string;
  version: number;
}

/** Body for creating an event. Null fields are optional; see JugEvent for their meaning. */
export type NewEvent = Omit<JugEvent, 'id' | 'eventType' | 'data' | 'createdAt' | 'updatedAt' | 'version'> & {
  eventTypeId: number;
};

/** Error body of the event API (RFC 7807). */
export interface ApiProblem {
  status: number;
  detail?: string;
  errors?: { field: string; message: string }[];
}

/** Answer of the older API when buying a ticket. */
export interface PurchaseResponse {
  success: boolean;
  data?: { pay_status: boolean; payment_id: string };
}

/** One page of results; `page` starts at 0. */
export interface PageResponse<T> {
  items: T[];
  page: number;
  size: number;
  totalItems: number;
  totalPages: number;
}
