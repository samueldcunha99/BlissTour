export interface Journey {
  slug: string;
  photo: string;
  title: string;
  state: string;
  destination: string;
  theme: string;
  route: string;
  teaser: string;
  logistics: string;
  days: { title: string; body: string }[];
}
export const journeys: Journey[] = [
  {
    slug: 'kerala-by-water',
    photo: 'munnar-tea',
    title: 'Kerala by water',
    state: 'Kerala',
    destination: 'kerala',
    theme: 'Coast',
    route: 'Kochi · Munnar · Alappuzha',
    teaser:
      'From a spice port to high tea country, then down to the broad, quiet water of the Kuttanad plain.',
    logistics:
      'Allow a full road transfer between the hills and the coast. Choose small hotels on land and discuss a daytime boat outing with a local operator.',
    days: [
      {
        title: 'Fort Kochi',
        body: 'Arrive by the harbour. Walk the seafront at an easy pace and leave the evening open for a first Kerala meal.',
      },
      {
        title: 'The spice port',
        body: 'Spend the morning around Mattancherry’s trading streets. Set aside the afternoon for a guided introduction to Kochi’s layered port history.',
      },
      {
        title: 'The climb to Munnar',
        body: 'Travel inland by road. Watch the vegetation change on the climb and settle in for two nights in the hills.',
      },
      {
        title: 'Tea country',
        body: 'Walk an agreed estate trail with a local guide. Ask about how leaves are picked and processed before a slow afternoon in town.',
      },
      {
        title: 'Down to Alappuzha',
        body: 'Set off after breakfast for the backwater plains. Spend the evening on shore and compare water routes for the next day.',
      },
      {
        title: 'A day on the water',
        body: 'Choose an operator-confirmed canal outing. Leave time for a home-style lunch before the onward journey.',
      },
    ],
  },
  {
    slug: 'rajasthan-in-ochre',
    photo: 'udaipur-lake',
    title: 'Rajasthan in ochre',
    state: 'Rajasthan',
    destination: 'rajasthan',
    theme: 'Heritage',
    route: 'Jaipur · Jodhpur · Udaipur',
    teaser:
      'Trace the changing colour of Rajasthan through Jaipur’s painted streets, Jodhpur’s sandstone and Udaipur’s lake light.',
    logistics:
      'Plan for two intercity journeys by rail or road and independent heritage-style guesthouses. Train timings and property character need confirmation.',
    days: [
      {
        title: 'Arrive in Jaipur',
        body: 'Begin with a neighbourhood walk in the walled city. Look up at the shopfronts and painted façades before the markets close.',
      },
      {
        title: 'The hill at Amer',
        body: 'Set aside the morning for Amer Fort. Return to Jaipur for a closer look at the Hawa Mahal and the streets around it.',
      },
      {
        title: 'Into the Marwar landscape',
        body: 'Travel west to Jodhpur. Keep the afternoon light and walk from the clock tower towards the old quarter.',
      },
      {
        title: 'Stone and indigo',
        body: 'Visit Mehrangarh and look down across the houses below. Spend the afternoon with a local guide exploring lanes at street level.',
      },
      {
        title: 'South to the lakes',
        body: 'Take the road to Udaipur. Find a lakeside viewpoint as daylight softens over the Aravalli hills.',
      },
      {
        title: 'The lake city',
        body: 'Explore the City Palace with time for its courtyards and views. Reserve the afternoon for miniature painting or a market walk.',
      },
      {
        title: 'A final morning',
        body: 'Revisit the waterfront before breakfast and leave the rest of the day open for departure.',
      },
    ],
  },
  {
    slug: 'the-himalayan-road',
    photo: 'shimla-ridge',
    title: 'The Himalayan road',
    state: 'Himachal Pradesh',
    destination: 'himachal-pradesh',
    theme: 'Mountains',
    route: 'Shimla · Kullu Valley · Manali',
    teaser:
      'Old hill-town promenades give way to cedar slopes, orchard country and the Beas valley.',
    logistics:
      'Road conditions determine the pace. Base in Shimla and Manali, with an overnight valley stop to break up the drive.',
    days: [
      {
        title: 'Shimla on foot',
        body: 'Arrive and ease into the hill town with a short stroll along the Ridge.',
      },
      {
        title: 'Cedar shade',
        body: 'Spend the morning exploring Shimla’s heritage architecture. Use the afternoon for a short forest walk suited to local conditions.',
      },
      {
        title: 'Down into the valley',
        body: 'Travel towards the Kullu Valley with time for roadside stops. Break the journey overnight.',
      },
      {
        title: 'Along the Beas',
        body: 'Continue to Manali and settle into a valley guesthouse. Wander the older village streets before dinner.',
      },
      {
        title: 'Wood and forest',
        body: 'Visit the wooded setting of Hadimba Devi Temple. Ask locally about a guided low-elevation walk.',
      },
      {
        title: 'A day of your own',
        body: 'Leave the morning loose for a market visit or an orchard walk. Allow a generous buffer for the return transfer.',
      },
    ],
  },
  {
    slug: 'meghalaya-on-foot',
    photo: 'sohra-falls',
    title: 'Meghalaya on foot',
    state: 'Meghalaya',
    destination: 'meghalaya',
    theme: 'Adventure',
    route: 'Shillong · Sohra · Nongriat',
    teaser:
      'Follow the Khasi Hills from Shillong to rain-cut escarpments and the living architecture of root bridges.',
    logistics:
      'Use a road transfer to Sohra and a locally guided walking day. Long flights of steps call for a route matched to fitness, weather and access.',
    days: [
      {
        title: 'Shillong',
        body: 'Begin at a city market with a local guide. Stay for a Khasi meal and a quiet evening in the hill town.',
      },
      {
        title: 'The plateau edge',
        body: 'Head south towards Sohra. Pause at accessible escarpment viewpoints as cloud and visibility allow.',
      },
      {
        title: 'Living roots',
        body: 'Discuss the route with a local guide before setting out from Tyrna. If the steps to Nongriat do not suit the group, choose a shorter village walk.',
      },
      {
        title: 'A slower hill day',
        body: 'Give tired legs a rest. Explore Sohra’s village roads and a waterfall viewpoint with current local access advice.',
      },
      {
        title: 'Return to Shillong',
        body: 'Follow the ridge road back and leave time for the onward transfer.',
      },
    ],
  },
  {
    slug: 'goa-beyond-the-beach',
    photo: 'panaji-lanes',
    title: 'Goa beyond the beach',
    state: 'Goa',
    destination: 'goa',
    theme: 'Culture',
    route: 'Panaji · Old Goa · South Goa',
    teaser:
      'Read Goa through tiled streets, river crossings and church courtyards, with the sea waiting at the end.',
    logistics:
      'Base the first nights in Panaji, then move south by road. Select a small guesthouse with a location and accessibility suited to the group.',
    days: [
      {
        title: 'Panaji in colour',
        body: 'Walk the lanes of Fontainhas, keeping homes and doorways private. Stay in town for a Goan dinner.',
      },
      {
        title: 'The old capital',
        body: 'Travel to Old Goa for its church precinct. Break for lunch and return by the Mandovi riverfront.',
      },
      {
        title: 'South by road',
        body: 'Head towards South Goa with a stop in Margao. Leave the afternoon for a shaded coastal walk.',
      },
      {
        title: 'Tide time',
        body: 'Give the morning to an unhurried breakfast and a final beach walk before departure.',
      },
    ],
  },
  {
    slug: 'deccan-in-stone',
    photo: 'ellora-pillars',
    title: 'The Deccan in stone',
    state: 'Maharashtra',
    destination: 'maharashtra',
    theme: 'Heritage',
    route: 'Mumbai · Chhatrapati Sambhajinagar · Ellora · Ajanta',
    teaser:
      'Begin among Mumbai’s architectural layers and travel inland to two remarkable rock-cut landscapes.',
    logistics:
      'Allow a separate transfer to Chhatrapati Sambhajinagar and two full excursion days. Site closing days and onward transport shape the final sequence.',
    days: [
      {
        title: 'Mumbai by the sea',
        body: 'Start with a waterfront walk in South Mumbai and a first look at its layered urban architecture.',
      },
      {
        title: 'Mumbai on foot',
        body: 'Explore the Fort district at walking pace. Leave the afternoon free for a museum chosen around opening days.',
      },
      {
        title: 'Inland to the Deccan',
        body: 'Travel to Chhatrapati Sambhajinagar and settle in. Discuss the cave visits and walking distances with a guide.',
      },
      {
        title: 'Ellora',
        body: 'Devote a day to a selected group of Ellora’s rock-cut monuments, with time to study Kailasa’s carved mass.',
      },
      {
        title: 'Ajanta',
        body: 'Travel to Ajanta and focus on a manageable group of caves. Leave time simply to see the sweep of the gorge.',
      },
      {
        title: 'Return',
        body: 'Keep the last morning flexible for a local market or onward transfer.',
      },
    ],
  },
];
