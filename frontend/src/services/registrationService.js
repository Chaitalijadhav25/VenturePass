const reservations = new Map();

export const registrationService = {
  reserveSlots(registrationId, slots, ttlMs = 10 * 60 * 1000) {
    reservations.set(registrationId, { slots, expiresAt: Date.now() + ttlMs });
  },
  releaseSlots(registrationId) {
    reservations.delete(registrationId);
  },
  getReservedSlots() {
    const now = Date.now();
    for (const [id,reservation] of reservations) if (reservation.expiresAt <= now) reservations.delete(id);
    return [...reservations.values()].reduce((sum, item) => sum + item.slots, 0);
  },
};
