import { describe, expect, it } from 'vitest';
import { compareExactListingNamePriority, isExactListingNameMatch, parseSearchIntent, resolveSearchFilters } from './searchIntent';

const hotspots = [
  { id: '1', name: 'Allen Safalya', latitude: 25.1, longitude: 75.8, city: 'Kota' },
];

describe('parseSearchIntent', () => {
  it.each([
    ['hostel for boys', 'Hostel', 'male'],
    ['boys hostel', 'Hostel', 'male'],
    ['hostle for boys', 'Hostel', 'male'],
    ['PG for boys', 'PG', 'male'],
    ['boys accommodation', undefined, 'male'],
    ['ladko ke liye pg', 'PG', 'male'],
  ] as const)('maps %s to structured type and suitability', (query, propertyType, gender) => {
    const intent = parseSearchIntent(query, hotspots);
    expect(intent.propertyType).toBe(propertyType);
    expect(intent.gender).toBe(gender);
  });

  it('extracts a hotspot from a natural location query', () => {
    const intent = parseSearchIntent('hostel near Allen Safalya', hotspots);
    expect(intent.hotspot?.name).toBe('Allen Safalya');
    expect(intent.locationQuery).toBe('Allen Safalya');
  });

  it('extracts a locality after removing intent words', () => {
    expect(parseSearchIntent('hostel in Indra Vihar').locationQuery).toBe('indra vihar');
    expect(parseSearchIntent('boy hostel talwandi').locationQuery).toBe('talwandi');
  });

  it('extracts budget and affordability intent', () => {
    const under = parseSearchIntent('hostel under 5000');
    expect(under.maxPrice).toBe(5000);
    expect(parseSearchIntent('cheap hostel').affordable).toBe(true);
  });
});

describe('resolveSearchFilters', () => {
  it('never weakens the stricter explicit budget', () => {
    const intent = parseSearchIntent('hostel under 5000');
    expect(resolveSearchFilters(intent, { maxPrice: 4000 }).filters.maxPrice).toBe(4000);
  });

  it('detects conflicting hard property and gender filters', () => {
    const intent = parseSearchIntent('boys hostel');
    expect(resolveSearchFilters(intent, { propertyType: 'PG' }).conflict).toBe(true);
    expect(resolveSearchFilters(intent, { gender: 'female' }).conflict).toBe(true);
  });
});

describe('isExactListingNameMatch', () => {
  it('matches an exact listing title without case or punctuation differences', () => {
    expect(isExactListingNameMatch('balkani hostel room for girls', 'Balkani hostel room for girls')).toBe(true);
  });

  it('matches an exact property name', () => {
    expect(isExactListingNameMatch('suwalka inn girls residency', 'Best girl hostel in kota', 'Suwalka Inn girls residency')).toBe(true);
  });

  it('does not treat a partial listing name as an exact match', () => {
    expect(isExactListingNameMatch('suwalka inn', 'Best hostel in kota', 'Suwalka Inn girls residency')).toBe(false);
  });

  it('orders the exact property ahead of a cheaper approximate result', () => {
    const exact = { title: 'Best hostel in kota', house_name: 'Suwalka Inn girls residency', price: 6000 };
    const approximate = { title: 'Suwalka girls hostel', house_name: 'Another Residency', price: 3500 };
    expect(compareExactListingNamePriority('suwalka inn girls residency', exact, approximate)).toBeLessThan(0);
  });
});