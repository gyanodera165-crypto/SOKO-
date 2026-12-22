// ─────────────────────────────────────────────────────────────
// Soko IQ · photos shown above each sample news item
// All photos are from Unsplash (free under the Unsplash License, no
// permission needed; crediting the photographer is appreciated).
// They are loaded from images.unsplash.com. To self-host, download them
// into /public/news and change `u()` to return './news/<id>.jpg'.
// ─────────────────────────────────────────────────────────────
const u = (photo: string) =>
  `https://images.unsplash.com/photo-${photo}?auto=format&fit=crop&w=900&h=450&q=70`;

export interface NewsPhoto {
  src: string;
  alt: string;
  by: string;
  page: string;
}

const P = (photo: string, alt: string, by: string, page: string): NewsPhoto => ({
  src: u(photo),
  alt,
  by,
  page: `https://unsplash.com/photos/${page}`,
});

export const NEWS_PHOTOS: Record<string, NewsPhoto> = {
  // Kenya
  k1: P('1564858611808-558666dbccf1', 'High-rise bank towers', 'Paul Fiedler', '8Vc-RuZgsQ0'),
  k2: P('1677058698151-1ba91e4c2a39', 'Person holding a mobile phone', 'Yoco Photography', 'b4hWEDaDy4o'),
  k3: P('1580674285999-8ea89504687f', 'Stack of banknotes', 'Claudio Schwarz', 'bMjY04PmsNw'),
  k4: P('1693902997450-7e912c0d3554', 'Nairobi city skyline', 'Kenny Murgor', 'vyagy6HJpVE'),
  k5: P('1579621970563-ebec7560ff3e', 'Green plant growing on coins', 'micheile henderson', 'lZ_4nPFKcV8'),
  k6: P('1748290310315-b1fa3564cd90', 'Bottles of spirits on display', 'Vidit Goswami', 'cGhVpwnUs1s'),
  k7: P('1509390559807-3144e7d29097', 'Transmission towers and wind turbines', 'American Public Power Association', 'znytbxrOv_4'),
  k8: P('1635236198091-33d5aa8466cc', 'Laptop showing a financial chart', 'rc.xyz NFT gallery', 'InWI1lteYfU'),
  k9: P('1758390285674-f1d55b9d1312', 'Workers harvesting tea leaves', 'Rohit Dey', '0zPGOUuZqEs'),
  k10: P('1768055104929-cf2317674a80', 'Trader analysing stock charts on a tablet', 'Jakub Żerdzicki', 'tFecc1boKYc'),
  // World
  g1: P('1771736006753-d911e5115a56', 'US hundred-dollar bills', 'Giorgio Trovato', 'P4xvs9snTno'),
  g2: P('1540743527709-032f806b207c', 'Fuel pump', 'Delfino Barboza', 'UMqpxPOrxsY'),
  g3: P('1744782211816-c5224434614f', 'Stock charts on multiple screens', 'Jakub Żerdzicki', 'VM_6EtTAfDQ'),
  g4: P('1762463176312-1757d5125c85', 'Stacked gold bars', 'Scottsdale Mint', 'j980acjBHtY'),
  g5: P('1566666152520-27af5f022a0f', 'Whisky bottle beside a glass', 'Jacek Dylag', 'JwWKV2gCPkE'),
  g6: P('1761850167081-473019536383', 'Mobile data on a smartphone', 'Jakub Żerdzicki', '494uYRfqWDc'),
  g7: P('1468254095679-bbcba94a7066', 'Wall Street signage', 'Patrick Weissenberger', 'uJhgEXPqSPk'),
  g8: P('1698191310487-9fc33b0e266a', 'European flags in front of a building', 'Carl Gruner', 'dxQ6ISn7_tQ'),
};
