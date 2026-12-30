import { describe, expect, it } from 'vitest';
import { prioritizeExactNameMatches } from './searchPriority';

const rooms = [
  { id: 'approximate', title: 'Premium hostel room', house_name: 'BL Residency Annexe' },
  { id: 'exact-house', title: 'Premium hostel room for boys', house_name: 'BL Residency' },
  { id: 'other', title: 'Girls PG', house_name: 'Agnya Residency' },
];

describe('prioritizeExactNameMatches', () => {
  it('moves exact property-name matches first without changing the order within either group', () => {
    const result = prioritizeExactNameMatches(rooms, ' BL-Residency ');

    expect(result.map((room) => room.id)).toEqual(['exact-house', 'approximate', 'other']);
  });

  it('keeps the existing order when there is no exact name match', () => {
    const result = prioritizeExactNameMatches(rooms, 'BL Residenc');

    expect(result.map((room) => room.id)).toEqual(['approximate', 'exact-house', 'other']);
  });
});