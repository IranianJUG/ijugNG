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
  description: string | null;
  address: string | null;
  linkGoogleMap: string | null;
  /** In rials. 0 is free; null means tickets are not on sale. */
  price: number | null;
  /** Null, like remainingCapacity, means unlimited. */
  capacity: number | null;
  remainingCapacity: number | null;
  /** The image itself as Base64 text: JPEG, PNG or WebP. */
  thumbnail: string | null;
  /** Id in the payment system, not the id above. Tickets can only be bought when it is set. */
  paymentEventId: number | null;
}

/** Information about a gallery image of an event; its content has its own address. */
export interface GalleryImage {
  id: number;
  fileName: string;
  contentType: string;
  fileSize: number;
}

/** Body for creating an event. Null fields are optional; see JugEvent for their meaning. */
export type NewEvent = Omit<JugEvent, 'id' | 'eventType'> & {
  eventTypeId: number;
  /** Whether the event has to be paid for. */
  payable: boolean;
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
