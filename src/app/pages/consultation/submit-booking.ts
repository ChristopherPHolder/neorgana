import type { BookingForm, RecordFile } from './booking';

/**
 * THE ONE PLACE A BOOKING LEAVES THE PAGE.
 *
 * There is no backend yet. The booking provider is open decision D19 in the
 * brand manual (/brand#decisions), so this function sends nothing: no
 * network request is made, and the records the family chose are never read
 * or uploaded. They exist only as `File` handles in this browser tab and are
 * gone when the tab closes.
 *
 * To wire in a provider, replace the body of `submitBooking` and keep its
 * contract: resolve `{ ok: true }` once the provider has the request, or
 * `{ ok: false }` when it did not arrive (the page then shows the manual's
 * "Not sent" wording). The page needs no other change. Whatever is chosen
 * must keep the manual's rule that no request leaves for a third-party domain
 * the family has not been told about, and that only the clinical team can
 * open the records.
 */
export interface BookingRequest {
  readonly form: BookingForm;
  readonly records: readonly RecordFile[];
}

export interface SubmitResult {
  readonly ok: boolean;
}

export async function submitBooking(_request: BookingRequest): Promise<SubmitResult> {
  // D19: no provider yet. The request is deliberately neither read nor sent.
  return { ok: true };
}
