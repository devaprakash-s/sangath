import type { ConsentSettings, GrievanceTicket, LocationPing } from '../types';

export const MAX_ROUTINE_LOCATION_RETENTION_HOURS = 24;

export interface SosDispatchPolicy {
  notifyPolice112: boolean;
  shareLocationWithPolice: boolean;
  notifyFamily: boolean;
  shareLocationWithFamily: boolean;
  notifyElderline14567: boolean;
  policySummary: string;
}

/**
 * Enforces Goa Requirement 15:
 * Separate granular consent for Police vs Family location sharing.
 * Approving one NEVER implies or unlocks the other.
 */
export function resolveSosRecipients(consent: ConsentSettings): SosDispatchPolicy {
  const sharePolice = Boolean(consent.shareLocationWithPolice);
  const shareFamily = Boolean(consent.shareLocationWithFamily);

  const parts: string[] = ['Dial 112 & Elderline 14567 notified'];
  parts.push(
    sharePolice
      ? 'Police Beat Officer receives live GPS pin (consented)'
      : 'Police Beat Officer receives registered address only (GPS off)'
  );
  parts.push(
    shareFamily
      ? 'Family contact receives alert and GPS pin (consented)'
      : 'Family location sharing is OFF (strictly withheld)'
  );

  return {
    notifyPolice112: true,
    shareLocationWithPolice: sharePolice,
    notifyFamily: shareFamily,
    shareLocationWithFamily: shareFamily,
    notifyElderline14567: true,
    policySummary: parts.join(' | ')
  };
}

/**
 * Enforces Goa Requirement 9 & 15:
 * Complaints relating to abandonment, abuse, property coercion, or family
 * disputes are ALWAYS confidential and NEVER visible to family contacts.
 */
export function enforceTicketPrivacy(ticket: GrievanceTicket): GrievanceTicket {
  const isSensitive =
    ticket.confidential || ticket.category === 'Abuse / Abandonment / Fraud';

  if (isSensitive) {
    return {
      ...ticket,
      confidential: true,
      visibleToFamily: false,
      maintenanceTribunalRouted: true,
      department: 'Elderline 14567 & Maintenance Tribunal (Confidential)'
    };
  }

  return ticket;
}

/**
 * Filters tickets visible to a family caregiver view.
 * Confidential abuse/abandonment/fraud cases can NEVER leak into family views.
 */
export function getFamilyVisibleTickets(tickets: GrievanceTicket[]): GrievanceTicket[] {
  return tickets.filter((t) => !t.confidential && t.visibleToFamily);
}

/**
 * Enforces Goa Requirement 15:
 * Routine continuous location pings are purged after retention limit (max 24h).
 * Emergency SOS snapshots are retained for active response and audit follow-up.
 */
export function pruneExpiredLocationPings(
  pings: LocationPing[],
  retentionHours: number,
  nowMs: number = Date.now()
): LocationPing[] {
  const clampedHours = Math.max(
    1,
    Math.min(retentionHours, MAX_ROUTINE_LOCATION_RETENTION_HOURS)
  );
  const cutoffMs = nowMs - clampedHours * 60 * 60 * 1000;
  return pings.filter((ping) => ping.kind === 'emergency' || ping.timestamp >= cutoffMs);
}

/**
 * Validates assisted consent record when an authorized helper assists a senior.
 */
export function buildAssistedConsent(
  current: ConsentSettings,
  helperName: string,
  helperRole: ConsentSettings['assistedConsentHelperRole']
): ConsentSettings {
  const cleanName = helperName.trim();
  if (!cleanName) {
    return {
      ...current,
      assistedConsentEnabled: false
    };
  }
  return {
    ...current,
    assistedConsentEnabled: true,
    assistedConsentHelperName: cleanName,
    assistedConsentHelperRole: helperRole,
    assistedConsentRecordedAt: new Date().toISOString()
  };
}
