/** Two letters at most, in place of a face. */
export const initialsOf = (first: string, last?: string | null) =>
  `${[...first][0]}${last ? [...last][0] : ''}`.toUpperCase();
