import { inject, Injectable } from '@angular/core';
import { HttpClient, HttpContext, HttpEvent } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { HANDLES_OWN_ERRORS } from '../http.interceptor';
import { EventType, GalleryImage, JugEvent, NewEvent, PageResponse, PurchaseResponse } from '../interfaces/event';

const API_URL = environment.EVENT_API_URL + '/events';
const TYPES_URL = environment.EVENT_API_URL + '/event-types';

const ownErrors = () => new HttpContext().set(HANDLES_OWN_ERRORS, true);

@Injectable({
  providedIn: 'root',
})
export class EventService {
  private readonly http = inject(HttpClient);

  /** One page of events, latest start date first. The caller must show any error. */
  getPage(page: number, size: number): Observable<PageResponse<JugEvent>> {
    return this.http.get<PageResponse<JugEvent>>(API_URL, {
      params: { page, size, sort: '-startDate' },
      context: ownErrors(),
    });
  }

  getByCode(code: string): Observable<JugEvent> {
    return this.http.get<JugEvent>(`${API_URL}/code/${encodeURIComponent(code)}`);
  }

  /** The caller must show any error. */
  create(event: NewEvent): Observable<JugEvent> {
    return this.http.post<JugEvent>(API_URL, event, { context: ownErrors() });
  }

  /** Gallery images of an event, newest first. The caller must handle any error. */
  getGallery(event: JugEvent): Observable<GalleryImage[]> {
    return this.http.get<GalleryImage[]>(environment.GALLERY_API_URL, {
      params: { eventCode: event.code, eventID: event.id },
      context: ownErrors(),
    });
  }

  /** Adds an image to the gallery of an event, and reports the progress. The caller must show any error. */
  addToGallery(event: JugEvent, image: Blob, fileName: string): Observable<HttpEvent<GalleryImage>> {
    return this.http.post<GalleryImage>(environment.GALLERY_API_URL, image, {
      params: { eventCode: event.code, eventID: event.id, fileName },
      context: ownErrors(),
      observe: 'events',
      reportProgress: true,
    });
  }

  /** Up to 100 event types, by name. The caller must show any error. */
  getTypes(): Observable<PageResponse<EventType>> {
    return this.http.get<PageResponse<EventType>>(TYPES_URL, { params: { size: 100 }, context: ownErrors() });
  }

  /** The caller must show any error. */
  createType(type: Omit<EventType, 'id'>): Observable<EventType> {
    return this.http.post<EventType>(TYPES_URL, type, { context: ownErrors() });
  }

  /** Buys one ticket through the older API, which still handles payments. */
  buyTicket(paymentEventId: number): Observable<PurchaseResponse> {
    return this.http.get<PurchaseResponse>(`${environment.API_URL}/smartis/event/${paymentEventId}/1`);
  }
}
