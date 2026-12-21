import React from 'react';
import { FormModal } from './ui';
import { DESTINATIONS } from '../data/destinations';
import { useStore } from '../hooks/useStore';
import { useFX } from './Effects';
import { parseDate, tripDays } from '../utils/helpers';

export default function TripModal({ visible, onClose, trip, destId, onSaved }) {
  const s = useStore(); const fx = useFX();
  const fields = [
    { key: 'destId', label: 'Destination', type: 'chips', req: true, options: DESTINATIONS.map((d) => ({ value: d.id, label: d.name })) },
    { key: 'start', label: 'Departure date', type: 'date', req: true, placeholder: 'YYYY-MM-DD' },
    { key: 'end', label: 'Return date', type: 'date', req: true, placeholder: 'YYYY-MM-DD' },
    { key: 'travelers', label: 'Travelers', type: 'number', req: true, placeholder: '1' },
    { key: 'budget', label: 'Budget (PHP)', type: 'number', req: true, placeholder: '20000' },
    { key: 'desc', label: 'Description', multiline: true, placeholder: 'What is this trip about?' }
  ];
  const validate = (v) => {
    const e = {}, a = parseDate(v.start), b = parseDate(v.end);
    if (a && b && b < a) e.end = 'Return date cannot be before departure';
    if (v.travelers && (!Number.isInteger(Number(v.travelers)) || Number(v.travelers) < 1)) e.travelers = 'Enter a whole number of 1 or more';
    return e;
  };
  return (
    <FormModal visible={visible} onClose={onClose} title={trip ? 'Edit trip' : 'New trip'} fields={fields} validate={validate}
      initial={trip || { destId: destId || '', travelers: '1' }} saveLabel={trip ? 'Save changes' : 'Create trip'}
      onSave={(v) => { const id = s.save('trips', { ...(trip ? { id: trip.id } : {}), destId: v.destId, start: v.start.trim(), end: v.end.trim(), travelers: Number(v.travelers), budget: Number(v.budget), desc: (v.desc || '').trim() });
        onClose(); if (!trip) setTimeout(() => fx.celebrate(), 300); onSaved && onSaved(id, tripDays(v.start, v.end)); }} />
  );
}
