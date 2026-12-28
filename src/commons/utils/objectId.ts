export const NIL_OBJECT_ID = "0".repeat(24);
export const isEmptyObjectId = (value?: string | null): boolean =>
  !value || value === NIL_OBJECT_ID;
export const objectIdOrEmpty = (value?: string | null): string =>
  isEmptyObjectId(value) ? "" : (value as string);
