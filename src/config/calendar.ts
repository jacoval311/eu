export const CALENDAR_CONFIG = {
  recipientName: "Eukarys",
  senderName: "Jacobo",
  timeZone: "America/Chicago",
  cityLabel: "Chicago",
  targetYear: 2026,
  targetMonth: 12,
  totalDays: 24,
  anniversaryDay: 20,
  finaleDay: 24,
  previewKey: "eukarys",
  // En false para que Eukarys vea el desbloqueo real según la hora de Chicago.
  // Tú siempre puedes probar todos los días agregando ?preview=eukarys al final de la URL.
  defaultPreviewMode: false,
} as const;
