/**
 * Material Symbols glyphs this site uses. app/fonts/material-symbols.woff2 is a
 * subset of exactly these names: after adding one, run `pnpm icons:pull` and
 * commit the font, or it renders as its ligature text (`pnpm check:icons`).
 */
export const ICON_NAMES = [
  'account_balance',
  'add',
  'arrow_downward',
  'arrow_forward',
  'calculate',
  'calendar_month',
  'campaign',
  'check',
  'check_circle',
  'chevron_left',
  'chevron_right',
  'close',
  'content_copy',
  'edit_note',
  'error',
  'event_available',
  'expand_more',
  'explore',
  'fact_check',
  'flight_takeoff',
  'forum',
  'handshake',
  'help',
  'location_on',
  'pause',
  'person_add',
  'play_arrow',
  'public',
  'schedule',
  'school',
  'science',
  'search',
  'tab',
  'task_alt',
  'travel_explore',
  'videocam',
  'volunteer_activism',
  'waving_hand',
  'workspace_premium',
] as const;

export type IconName = (typeof ICON_NAMES)[number];
