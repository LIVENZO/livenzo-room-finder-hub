type SearchableRoomName = {
  title: string;
  house_name?: string | null;
};

const normalizeRoomName = (value: string) => value
  .normalize('NFKD')
  .replace(/[\u0300-\u036f]/g, '')
  .toLowerCase()
  .replace(/[^a-z0-9]/g, '');

export const prioritizeExactNameMatches = <T extends SearchableRoomName>(rooms: T[], query: string): T[] => {
  const normalizedQuery = normalizeRoomName(query);
  if (!normalizedQuery) return rooms;

  const isExactNameMatch = (room: T) =>
    normalizeRoomName(room.title) === normalizedQuery
    || normalizeRoomName(room.house_name ?? '') === normalizedQuery;

  if (!rooms.some(isExactNameMatch)) return rooms;

  return [
    ...rooms.filter(isExactNameMatch),
    ...rooms.filter((room) => !isExactNameMatch(room)),
  ];
};