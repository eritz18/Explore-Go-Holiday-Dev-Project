const P = (id, cat, name, done = false) => ({ id, cat, name, done });
export const SAMPLE = {
  name: 'Traveler',
  wishlist: ['bali', 'kyoto'],
  trips: [
    { id: 't1', destId: 'boracay', start: '2027-01-15', end: '2027-01-19', travelers: 2, budget: 25000, desc: 'New Year getaway with friends.' },
    { id: 't2', destId: 'tokyo', start: '2026-03-10', end: '2026-03-14', travelers: 1, budget: 70000, desc: 'First visit to Japan.' }
  ],
  activities: [
    { id: 'a1', tripId: 't1', name: 'Arrive and check in', location: 'Caticlan Jetty Port', date: '2027-01-15', time: '10:00', notes: 'Boat transfer to the island.', done: false },
    { id: 'a2', tripId: 't1', name: 'Island hopping', location: 'Boracay', date: '2027-01-16', time: '09:00', notes: '', done: false },
    { id: 'a3', tripId: 't1', name: 'Sunset at White Beach', location: 'Station 2', date: '2027-01-15', time: '17:30', notes: 'Bring a camera.', done: false }
  ],
  expenses: [
    { id: 'e1', tripId: 't1', title: 'Flights', amount: 8200, category: 'Transportation' },
    { id: 'e2', tripId: 't1', title: 'Hotel deposit', amount: 6000, category: 'Accommodation' },
    { id: 'e3', tripId: 't2', title: 'Hostel', amount: 18000, category: 'Accommodation' },
    { id: 'e4', tripId: 't2', title: 'Ramen and street food', amount: 9500, category: 'Food' }
  ],
  packing: [
    P('p1','Clothing','T-shirts',true), P('p2','Clothing','Swimwear'), P('p3','Clothing','Light jacket'),
    P('p4','Toiletries','Toothbrush and toothpaste',true), P('p5','Toiletries','Sunscreen'),
    P('p6','Electronics','Phone charger',true), P('p7','Electronics','Power bank'),
    P('p8','Travel documents','Passport or valid ID'), P('p9','Travel documents','Booking confirmations'),
    P('p10','Essentials','Water bottle'), P('p11','Essentials','Personal medication')
  ]
};
