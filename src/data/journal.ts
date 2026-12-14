export interface Article {
  slug: string;
  destination: string;
  category: string;
  title: string;
  deck: string;
  photo: string;
  where: string;
  source: string;
  credit: string;
  chapters: [string, string, string][];
  fieldNote: string;
}
export const articles: Article[] = [
  {
    slug: 'bridges-that-grow',
    destination: 'meghalaya',
    category: 'Living landscapes',
    title: 'Bridges that grow',
    photo: 'meghalaya',
    where: 'Nongriat, Meghalaya',
    deck: 'A walk down into the Khasi Hills reveals a crossing made slowly, root by root.',
    chapters: [
      [
        'The long way down',
        'Start in Tyrna. The first part of the walk asks for very little imagination. Look at the steps ahead, settle into a pace and keep something in reserve for the way back. The plateau drops away in a hurry.',
        'The change is easiest to hear. Voices from higher up the path recede. Water grows louder. By the time a stream comes into view, the landscape has closed around the path in layers of green.',
      ],
      [
        'A crossing in two storeys',
        'At Nongriat, two root bridges hang over the same stretch of water. Look at the way an individual strand comes down to meet another, winds along the edge and disappears into a dense, load-bearing weave.',
        'Khasi communities have guided the aerial roots of living trees across waterways over generations. A bridge like this asks for continued attention as it grows. The people who use the crossing are also its custodians.',
      ],
      [
        'Leave time to come back',
        'Give the return climb its own place in the day. The same steps feel different uphill. A rest along the way offers another chance to see how the path connects the village to the ridge.',
        'If you are building a longer journey, use a separate day for the views around Sohra. The plateau and the enclosed valley tell quite different stories about the same rain.',
      ],
    ],
    fieldNote:
      'Talk through the number of steps and current trail conditions with a local guide. Leave the crossing clear for residents and follow village photography guidance.',
    source:
      'https://www.meghalayatourism.in/experiences/adventure-%26-outdoor/living-root-bridges/nongriat/',
    credit: 'Meghalaya Tourism',
  },
  {
    slug: 'printed-by-hand',
    destination: 'rajasthan',
    category: 'Craft',
    title: 'Printed by hand',
    photo: 'manifesto',
    where: 'Bagru, Rajasthan',
    deck: 'The smallest space in a length of Bagru cloth is the gap between one impression and the next.',
    chapters: [
      [
        'Begin at the edge',
        'A length of cotton stretches along the printing table. At one end, the pattern is complete. At the other, a hand brings a carved wooden block down beside the last impression. Watch the corner of the block. That is where the printer lines up the next repeat.',
        'It is tempting to take in the entire cloth at once. Choose one flower, follow it across the width and notice how its neighbours turn a single motif into a field.',
      ],
      [
        'The colour that stays out',
        'In the mud-resist technique called dabu, the printer puts down a paste that protects parts of the cloth from dye. The portions that remain exposed take the colour. Washing away the resist makes the protected design visible.',
        'In Bagru, near Jaipur, this knowledge has long been associated with Chhipa printers. A workshop may use several methods. Ask what went into the piece on the table and what stage comes next.',
      ],
      [
        'A question worth taking home',
        'Look at the carved face of a block beside the impression it leaves. At the end of the visit, try drawing the repeat from memory. It is a good way to discover how many choices went into a pattern that seemed immediately familiar.',
        'Leave an afternoon between a workshop visit and a trip to the city markets. Back in Jaipur you may find yourself turning a border over, looking for the meeting point of two impressions.',
      ],
    ],
    fieldNote:
      'Arrange a visit with a workshop that welcomes guests. Ask before taking portraits, touching blocks or stepping near cloth laid out to dry.',
    source: 'https://ignca.gov.in/PDF_data/Report_Mapping_Indian_Textiles.pdf#page=127',
    credit: 'Indira Gandhi National Centre for the Arts',
  },
  {
    slug: 'life-at-water-level',
    destination: 'kerala',
    category: 'Waterways',
    title: 'Life at water level',
    photo: 'hero-kerala',
    where: 'Alappuzha, Kerala',
    deck: 'In the backwaters, a landing can be a front door and a canal can be the way home.',
    chapters: [
      [
        'Find a place on shore',
        'Before deciding on a boat, stand beside a public landing in Alappuzha. Watch the direction of travel. Follow a passenger coming ashore, the turn of a bicycle onto a narrow road, the change in pace when a boat pulls away.',
        'The view from a broad channel is easy to recognise. A line of palms, a long roof of woven material, a strip of silver water. Closer to the bank, it becomes possible to read the day’s smaller journeys.',
      ],
      [
        'Choose the scale of the day',
        'A houseboat offers a slow, open view of the larger waterways. A smaller craft can bring canal edges into focus where local access allows. Ask an operator to show the proposed passage on a map and explain where the boat can actually go.',
        'Leave space in the plan for a meal on shore. Ask which dishes the cook recommends that day. A pause in one place is a different way to see the network of villages and fields around you.',
      ],
      [
        'The last crossing',
        'At the end of the afternoon, find a stretch of public waterfront. A boat moving through the reflection of a palm briefly turns one straight line into a series of bright, broken strokes.',
        'The port streets of Kochi make a natural companion to this journey. Set a quiet morning aside after the transfer and look for the water again.',
      ],
    ],
    fieldNote:
      'Ask about shade, boarding arrangements and time on shore. Confirm the route close to the date as rain and local water conditions can change an outing.',
    source: 'https://www.keralatourism.org/destination/alappuzha-kochi-backwater-cruise/300/',
    credit: 'Kerala Tourism',
  },
  {
    slug: 'a-descent-into-patan',
    destination: 'gujarat',
    category: 'Architecture',
    title: 'A descent into Patan',
    photo: 'gujarat',
    where: 'Patan, Gujarat',
    deck: 'At Rani ki Vav the skyline is underfoot. Follow the light from the lip of the stepwell towards its carved depths.',
    chapters: [
      [
        'Look across before looking down',
        'From the upper edge of Rani ki Vav, let your eye travel to the far end of the structure. The repeated breaks in the walls reveal where another tier begins. Then look down. Each change of level opens a different relationship between steps, columns and shade.',
        'The eleventh-century stepwell is associated with Queen Udayamati and the memory of Bhimdev I. Its architecture uses the idea of a temple turned down into the earth.',
      ],
      [
        'Choose one panel',
        'There is more carving here than a single visit can hold. Choose one figure that you can see clearly from the permitted path. Look at the hands and the treatment of cloth. Then look at the border that gives the figure its own space.',
        'Many of the sculptural themes relate to Vishnu. The geometry between figures matters too. Repeating lines carry the eye down the walls and give the dense surfaces a sense of order.',
      ],
      [
        'Patterns above ground',
        'Leave a little time in Patan for the city’s textile tradition. A visit to see patola weaving offers another lesson in repetition and the way a small element can organise a much larger surface.',
        'At the end of the day, put a photograph of the well beside a drawing of a woven pattern. In one, depth comes from shadow. In the other, it comes from colour.',
      ],
    ],
    fieldNote:
      'Use the designated viewing areas. For a short visit, concentrate on the long axis of the well and one group of sculptures, then allow time for Patan itself.',
    source: 'https://gujarattourism.com/north-zone/patan/rani-ki-vav.html',
    credit: 'Gujarat Tourism',
  },
  {
    slug: 'carved-from-the-top',
    destination: 'maharashtra',
    category: 'Architecture',
    title: 'Carved from the top',
    photo: 'ellora-pillars',
    where: 'Ellora, Maharashtra',
    deck: 'At Ellora’s Kailasa temple, the most revealing part of the building is the space carved away around it.',
    chapters: [
      [
        'Start with the courtyard',
        'Stand where the great mass of the temple and the high rock walls around it can be seen together. Trace the line of the courtyard with your eye. Imagine the space between those surfaces filled with stone.',
        'Kailasa is Cave 16 at Ellora. The makers cut into the rock from above, leaving a freestanding temple within the excavation. Seeing the surrounding void makes that extraordinary process easier to picture.',
      ],
      [
        'Go looking for the small things',
        'The first view is about scale. On a second pass, choose a column and follow it upwards. Look at the meeting point of its shaft and the carving above, then compare it with the next one.',
        'Move between bright and shaded areas slowly. As your eyes adjust, a surface that looked almost flat at first will start to separate into small ridges, recesses and figures.',
      ],
      [
        'Make a second comparison',
        'Ellora includes Buddhist, Hindu and Jain monuments. With a guide, select a small group that lets you compare a hall, a shrine and the freestanding form at Kailasa.',
        'Leave Ajanta for a different day. Its paintings and the curve of its gorge ask for a fresh start, and a separate outing gives each site more of your attention.',
      ],
    ],
    fieldNote:
      'Discuss walking distances, steps and rest stops before choosing a circuit. Confirm closing days for each site before fixing your transfer schedule.',
    source: 'https://whc.unesco.org/en/list/243/',
    credit: 'UNESCO World Heritage Centre',
  },
  {
    slug: 'the-lanes-of-fontainhas',
    destination: 'goa',
    category: 'City walks',
    title: 'The lanes of Fontainhas',
    photo: 'panaji-lanes',
    where: 'Panaji, Goa',
    deck: 'A small walking study in how a Goan neighbourhood meets the street, one window and doorstep at a time.',
    chapters: [
      [
        'Follow the shade',
        'Find a public lane in Fontainhas and choose the shady side. From here the opposite façades come into view as a sequence of rooflines, windows, door surrounds and painted plaster.',
        'Colour is the obvious place to start. Try a second pass with a different question. Where does a house end and the street begin? A step, a shallow porch and a grille each give a slightly different answer.',
      ],
      [
        'Read the lettering',
        'Watch for tiled names and the lettering on small signs. The scale of these details changes the pace of a walk. A few metres between two doors can hold as much interest as an entire block seen from a distance.',
        'These are lived-in streets. Give residents space at entrances, photograph from public ground and leave a camera down when a moment belongs to someone else.',
      ],
      [
        'Return to the river',
        'Take the rest of the morning into central Panaji and towards the Mandovi. The long sightlines at the waterfront open the city up again after the tighter streets of the neighbourhood.',
        'If Old Goa is also on your list, give its church precinct a separate morning. It offers another way to think about scale, this time through open ground and monumental architecture.',
      ],
    ],
    fieldNote:
      'Plan a short loop with a café stop and a flexible finish. A local walking guide can help place individual buildings in the history of Panaji.',
    source: 'https://goa-tourism.com/popular-destination/experience-fontainhas/',
    credit: 'Goa Tourism Development Corporation',
  },
];
