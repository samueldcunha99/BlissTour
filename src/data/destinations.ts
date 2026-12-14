import photoCredits from '../../public/images/credits.json';

export type Region = 'North' | 'Northeast' | 'East' | 'West' | 'Central' | 'South';
export type Interest =
  'Heritage' | 'Culture' | 'Mountains' | 'Coast' | 'Wildlife' | 'Wellness' | 'Adventure';
export interface Place {
  name: string;
  description: string;
}
interface DestinationNotes {
  name: string;
  region: Region;
  unionTerritory?: boolean;
  teaser: string;
  intro: string;
  interests: Interest[];
  season: string;
  duration: string;
  places: [string, string][];
  culture: string;
  food: string;
  practical: string;
  journey?: string;
  source?: { label: string; url: string };
}
export interface Destination extends Omit<DestinationNotes, 'places' | 'source'> {
  slug: string;
  type: 'State' | 'Union territory';
  accessibleName: string;
  places: Place[];
  image: string;
  imageAlt: string;
  sources: { label: string; url: string }[];
  seoTitle: string;
  seoDescription: string;
  contentStatus: string;
}

const notes: DestinationNotes[] = [
  {
    name: 'Kerala',
    region: 'South',
    interests: ['Coast', 'Culture', 'Wellness'],
    duration: '6–8 days',
    teaser: 'From the tea gardens of Munnar to the canals of Alappuzha.',
    intro:
      'On a canal near Alappuzha, the shore moves past at walking pace. Farther inland the road climbs through tea gardens, while out at Fort Kochi the sea still sets the rhythm of the harbour. Give each landscape a day of its own.',
    places: [
      [
        'Kochi',
        'Begin along the Fort Kochi waterfront, then follow the shore towards the old trading neighbourhood of Mattancherry. Look for the change from fishing nets to shopfronts and storerooms.',
      ],
      [
        'Munnar',
        'Climb into the Western Ghats for tea-covered slopes and a cooler night. A short guided tea-garden walk leaves time to watch the cloud lift from the ridgelines.',
      ],
      [
        'Alappuzha',
        'Take a small boat through the backwater canals. Fields, ferry landings and the houses beside the water tell a quieter story than an overnight cruise alone.',
      ],
    ],
    culture:
      'A Kathakali performance begins long before the first gesture. When the venue welcomes visitors to watch make-up, arrive early to see how a face becomes a character.',
    food: 'Order appam with stew for breakfast. Later, try a sadya served on a banana leaf, with rice, vegetable dishes and pickles tasted in combination.',
    season:
      'November to February is a starting point for the coast and backwaters. Munnar can feel considerably cooler.',
    practical:
      'Group the hill nights together and allow a full transfer between Munnar and the backwaters. Ask boat operators about the vessel, route and waste handling before committing.',
    journey: 'kerala-by-water',
    source: {
      label: 'Kerala Tourism',
      url: 'https://www.keralatourism.org/faq/top-destinations-to-be-included-in-a-kerala-tour-package',
    },
  },
  {
    name: 'Rajasthan',
    region: 'North',
    interests: ['Heritage', 'Culture', 'Adventure'],
    duration: '8–10 days',
    teaser: 'Three cities in pink stone, lake silver and desert gold.',
    intro:
      'Jaipur opens out in long market streets. In Udaipur, steps lead down to the water. In Jaisalmer, sandstone houses rise with the fort above the plain. The distances between them deserve as much thought as the monuments.',
    places: [
      [
        'Jaipur',
        'Start in the walled city, where the screened windows of Hawa Mahal face the bazaar. Leave a separate morning for the hilltop complex at Amber.',
      ],
      [
        'Udaipur',
        'Follow the eastern bank of Lake Pichola past the City Palace and the ghats. A second walk in the evening brings a different colour to the same façades.',
      ],
      [
        'Jaisalmer',
        'Walk up into the inhabited sandstone fort and leave room for everyday life in the narrow lanes. Outside its gates, carved merchant houses continue the story.',
      ],
    ],
    culture:
      'At a block-printing workshop near Jaipur, look at how a printer aligns each repeat by hand. Ask before photographing a worker or handling an unfinished length of cloth.',
    food: 'A plate of dal baati churma brings lentils, baked wheat rounds and sweetened crumbs together. In western Rajasthan, look for ker sangri made with desert berries and beans.',
    season:
      'October to March is often comfortable for city walks. Desert mornings and evenings can be cold.',
    practical:
      'Jaipur, Udaipur and Jaisalmer form a long circuit. Keep a transfer day in the plan or choose two cities for a shorter stay.',
    journey: 'rajasthan-in-ochre',
    source: { label: 'Rajasthan Tourism', url: 'https://www.tourism.rajasthan.gov.in/' },
  },
  {
    name: 'Himachal Pradesh',
    region: 'North',
    interests: ['Mountains', 'Adventure', 'Culture'],
    duration: '7–10 days',
    teaser: 'Cedar ridges, river valleys and the long bend of a mountain road.',
    intro:
      'A mountain journey in Himachal is measured in bends. Move from the pedestrian streets above Shimla to the Beas Valley, or make a slower circuit around Dharamshala with space for a village walk and a late breakfast.',
    places: [
      [
        'Shimla',
        'Walk the Ridge into the Mall, then slip away from the busiest streets towards the wooded slopes. The walking route is part of the experience in this hill city.',
      ],
      [
        'Manali',
        'Follow the Beas Valley to Manali and the deodar woods around Hadimba Temple. Plan a valley day around one village instead of racing between viewpoints.',
      ],
      [
        'Dharamshala',
        'Upper Dharamshala and McLeod Ganj introduce a different side of the foothills, with Tibetan craft, monasteries and paths beneath the Dhauladhar range.',
      ],
    ],
    culture:
      'Kullu shawls are recognisable by their patterned borders. A weaving demonstration offers a way to understand how the pattern builds across the loom.',
    food: 'Look for siddu, a steamed wheat bread served with ghee or a filling. In Dharamshala, Tibetan kitchens add thukpa and momos to the table.',
    season:
      'March to June and autumn are starting points for lower valleys. Snow, rain and road conditions vary sharply with elevation.',
    practical:
      'Keep buffers around drives between valleys. Check the specific road and altitude for any side trip with a local operator as dates approach.',
    journey: 'the-himalayan-road',
    source: {
      label: 'Himachal Tourism',
      url: 'https://himachaltourism.gov.in/destination/manali/',
    },
  },
  {
    name: 'Goa',
    region: 'West',
    interests: ['Coast', 'Heritage', 'Culture'],
    duration: '4–6 days',
    teaser: 'Across the river, past the old churches, down to the sea.',
    intro:
      'Come inland from the shore and Goa rearranges itself. There are tiled houses along Panaji’s lanes, church bells in Old Goa and ferry crossings on wide rivers. Give the coast its own unhurried stretch at the end.',
    places: [
      [
        'Old Goa',
        'Spend a morning with the Basilica of Bom Jesus and Sé Cathedral. These are places of worship, so pace a visit around the people who use them.',
      ],
      [
        'Panaji',
        'Walk the lanes of Fontainhas, pausing at painted façades and shaded corners before returning to the Mandovi riverfront. Many of these houses are private homes.',
      ],
      [
        'North and South Goa',
        'Contrast the shoreline around Anjuna in the north with Palolem’s curved bay in the south. Pick one coastal base to avoid repeated cross-state drives.',
      ],
    ],
    culture:
      'Look for the tiled nameplates and shell-window details of older Goan houses. Take photographs from public streets and ask before stepping inside a courtyard.',
    food: 'Try fresh poi with a Goan breakfast, a coconut-based fish curry at lunch, or the layered dessert bebinca. Menus change with the catch and the season.',
    season:
      'November to February is a common window for coastal days. Strong surf and rain can change beach plans at other times.',
    practical:
      'Base the heritage days near Panaji and group beach days by coast. Follow local beach flags and lifeguard guidance throughout the year.',
    journey: 'goa-beyond-the-beach',
    source: {
      label: 'Goa Tourism Development Corporation',
      url: 'https://goa-tourism.com/popular-destination/experience-fontainhas/',
    },
  },
  {
    name: 'Maharashtra',
    region: 'West',
    interests: ['Heritage', 'Mountains', 'Culture'],
    duration: '7–10 days',
    teaser: 'Sea-facing streets and entire sanctuaries carved from basalt.',
    intro:
      'From the stone arcades of Mumbai, turn inland to the Deccan. At Ajanta, rock shelters hold traces of painting. At Ellora, a temple takes shape from a single mass of stone. The Western Ghats add another scale to the journey.',
    places: [
      [
        'Mumbai',
        'Trace the streets between the Fort district and the sea. Look up for carved façades and stay for the evening walkers on Marine Drive.',
      ],
      [
        'Ajanta and Ellora',
        'Give these two separate cave complexes a day each. Ajanta is known for Buddhist paintings, while Ellora brings Buddhist, Hindu and Jain monuments into one long escarpment.',
      ],
      [
        'Western Ghats',
        'Take a separate hill break around Mahabaleshwar, where forest and valley viewpoints show a different side of the state from the Deccan cave country.',
      ],
    ],
    culture:
      'Paithani weaving joins silk, metal-wrapped thread and intricate borders. In the Deccan, a visit arranged directly with a workshop puts the making in focus.',
    food: 'In Mumbai, start with a vada pav. Inland, look for a thali with bhakri, lentils and seasonal vegetables, or a bowl of spicy misal with bread.',
    season:
      'November to February suits many city and cave visits. In the Ghats, rain can transform visibility and walking conditions.',
    practical:
      'Use Chhatrapati Sambhajinagar as a base for the cave sites. Confirm monument closure days before deciding the order of visits.',
    journey: 'deccan-in-stone',
  },
  {
    name: 'Meghalaya',
    region: 'Northeast',
    interests: ['Mountains', 'Adventure', 'Culture'],
    duration: '5–7 days',
    teaser: 'Rain-shaped escarpments and bridges that grow across streams.',
    intro:
      'The road south from Shillong climbs onto open grassland before the plateau falls away. Far below are forest paths and root bridges shaped over generations. Stay long enough to leave a day free for cloud, rain or a conversation.',
    places: [
      [
        'Shillong',
        'Start in the hill capital with its markets and music. A walk through a produce market gives a closer look at food from the surrounding Khasi Hills.',
      ],
      [
        'Sohra',
        'Follow the edge of the plateau around Sohra, also called Cherrapunjee. Deep gorges and waterfalls appear and disappear as cloud crosses the escarpment.',
      ],
      [
        'Nongriat',
        'A long stair descent reaches the village and its double-decker living root bridge. Ask a community guide about the route, pace and care of the growing roots.',
      ],
    ],
    culture:
      'Living root bridges are maintained by the communities who use them. Walking with a local guide gives the trees and paths a history far beyond a photograph.',
    food: 'In the Khasi Hills, ask about jadoh, a rice dish often prepared with meat, or dohneiiong, pork with black sesame. Home and market kitchens have their own versions.',
    season:
      'October to April can offer clearer walking windows. Water levels, rainfall and stone steps need checking before a bridge hike.',
    practical:
      'Nongriat involves sustained stair climbing. Allow time for the return and confirm trail conditions and village arrangements with a local guide.',
    journey: 'meghalaya-on-foot',
    source: {
      label: 'Meghalaya Tourism',
      url: 'https://www.meghalayatourism.in/experiences/adventure-%26-outdoor/living-root-bridges/nongriat/',
    },
  },
  {
    name: 'Andhra Pradesh',
    region: 'South',
    interests: ['Coast', 'Heritage', 'Mountains'],
    duration: '5–7 days',
    teaser: 'Eastern Ghats, coffee hills and a long Bay of Bengal shore.',
    intro:
      'Start beside the water at Visakhapatnam, then follow the folds of the Eastern Ghats towards Araku. Tirupati belongs to a separate southern chapter, with its own pilgrimage rhythm.',
    places: [
      [
        'Visakhapatnam',
        'Walk the city’s seafront and leave time for the headlands along the coast.',
      ],
      [
        'Araku Valley',
        'Coffee cultivation, hill villages and forested slopes shape this inland valley.',
      ],
      ['Tirupati', 'The city is the gateway to Tirumala and its hilltop Venkateswara Temple.'],
    ],
    culture:
      'Look for Kalamkari textiles, whose figurative patterns are drawn or block-printed in different Andhra traditions.',
    food: 'Try a pesarattu, a green-gram pancake, with ginger chutney. In Araku, taste coffee near the hills where it grows.',
    season:
      'November to February often brings gentler temperatures on the coast. Hill nights can be cooler.',
    practical:
      'Visakhapatnam and Tirupati are far apart. Treat them as separate bases and check temple arrangements directly.',
  },
  {
    name: 'Arunachal Pradesh',
    region: 'Northeast',
    interests: ['Mountains', 'Culture', 'Adventure'],
    duration: '7–10 days',
    teaser: 'High monasteries and cultivated valleys in the eastern Himalaya.',
    intro:
      'The ascent through Dirang to Tawang unfolds across distinct mountain communities. In another part of the state, the fields of Ziro invite a slower journey on foot.',
    places: [
      [
        'Tawang',
        'The monastery stands above a high valley of clustered houses and mountain slopes.',
      ],
      [
        'Dirang',
        'Pause in the river valley to see the older settlement and its stone-built houses.',
      ],
      [
        'Ziro',
        'Follow local guidance around Apatani villages and the patterned rice fields of the valley.',
      ],
    ],
    culture:
      'Village textiles and bamboo work vary across communities. Ask a local host which workshops welcome visitors.',
    food: 'A meal in the western hills might include thukpa, momos and a cup of butter tea.',
    season:
      'Spring and autumn are useful starting points. Mountain passes can see sudden weather changes.',
    practical:
      'Choose one circuit first. Confirm current entry documents and road conditions with the state tourism office before travel.',
  },
  {
    name: 'Assam',
    region: 'Northeast',
    interests: ['Wildlife', 'Culture', 'Adventure'],
    duration: '6–8 days',
    teaser: 'River islands, tall grass and tea in the Brahmaputra valley.',
    intro:
      'The Brahmaputra connects landscapes that feel entirely different on the ground. Pair the river island of Majuli with the grasslands of Kaziranga or the historic tanks of Sivasagar.',
    places: [
      [
        'Majuli',
        'Visit a satra with local guidance to learn how devotional theatre and music are practised on the island.',
      ],
      [
        'Kaziranga',
        'Grassland and wetland form habitat for the greater one-horned rhinoceros. Sightings depend on conditions.',
      ],
      [
        'Sivasagar',
        'The town’s large historic tank and Ahom-era monuments give the valley a different scale.',
      ],
    ],
    culture:
      'Majuli’s mask makers build expressive faces for theatre using lightweight frames. Ask before visiting an active workshop.',
    food: 'Try a rice thali with a tangy tenga preparation, and compare teas from the upper valley.',
    season:
      'Late autumn to early spring is a starting point for this circuit. Park access and river crossings vary seasonally.',
    practical:
      'Check park-zone openings separately from ferry timetables and build slack around both.',
  },
  {
    name: 'Bihar',
    region: 'East',
    interests: ['Heritage', 'Culture', 'Wellness'],
    duration: '4–6 days',
    teaser: 'Monastery courtyards and the brick outlines of an ancient university.',
    intro:
      'The Buddhist sites south of Patna reward a deliberate pace. Move between Bodh Gaya, the hills of Rajgir and Nalanda, allowing a morning for each rather than combining all three in a rush.',
    places: [
      [
        'Bodh Gaya',
        'The Mahabodhi Temple complex draws worshippers from across the Buddhist world.',
      ],
      [
        'Nalanda',
        'Walk beside the excavated red-brick monasteries and teaching spaces of the ancient mahavihara.',
      ],
      ['Rajgir', 'The surrounding hills frame old pilgrimage sites including Vulture Peak.'],
    ],
    culture:
      'Madhubani painting from Bihar’s Mithila region uses vivid pattern, fine lines and stories from domestic and religious life.',
    food: 'Litti chokha pairs baked wheat balls filled with roasted gram flour with mashed, roasted vegetables.',
    season:
      'November to February often suits outdoor archaeological sites. Winter mornings may be foggy.',
    practical:
      'Check worship and photography arrangements at Bodh Gaya. Bring shade for the exposed paths at Nalanda.',
  },
  {
    name: 'Chhattisgarh',
    region: 'Central',
    interests: ['Culture', 'Heritage', 'Wildlife'],
    duration: '5–7 days',
    teaser: 'River falls, forested plateaus and cast-metal craft.',
    intro:
      'In Bastar, the Indravati spreads over the broad lip of Chitrakote Falls. Farther north at Sirpur, brick and stone remains trace an earlier river settlement.',
    places: [
      ['Chitrakote Falls', 'See the Indravati drop over a broad crescent of rock near Jagdalpur.'],
      ['Sirpur', 'Visit the brick Lakshmana Temple and the surrounding archaeological landscape.'],
      [
        'Kanger Valley',
        'Forested limestone country near Jagdalpur includes caves and stream-cut terrain.',
      ],
    ],
    culture:
      'Bastar’s metalworkers use lost-wax casting to produce detailed figures and objects. Arrange visits with a maker’s permission.',
    food: 'Rice is central to many meals. Look for chila, a savoury pancake, or steamed rice-flour fara.',
    season:
      'The cooler months suit outdoor visits. Falls, caves and forest access depend on rain and local management.',
    practical:
      'Sirpur and Bastar are separate legs. Confirm local route advice and permitted forest visits when planning.',
    source: {
      label: 'Chhattisgarh Tourism Board',
      url: 'https://tourism.cgstate.gov.in/destinations/Bastar/Chitrakote',
    },
  },
  {
    name: 'Gujarat',
    region: 'West',
    interests: ['Heritage', 'Culture', 'Wildlife'],
    duration: '6–9 days',
    teaser: 'Courtyard neighbourhoods, carved stepwells and Kutch textiles.',
    intro:
      'Start in the old neighbourhoods of Ahmedabad before moving north to Patan or west towards Bhuj. Watch how stone and cloth carry different patterns across the region.',
    places: [
      [
        'Ahmedabad',
        'Explore the old city’s pol neighbourhoods on foot with a guide familiar with residential courtyards.',
      ],
      [
        'Patan',
        'Rani ki Vav descends through tiers of carved stone rather than rising above the street.',
      ],
      [
        'Bhuj',
        'Use the city as a base to discover the varied embroidery, weaving and block printing of Kutch.',
      ],
    ],
    culture:
      'Ajrakh printing uses repeated blocks and layers of colour. Visit a Kutch workshop by arrangement to follow the sequence.',
    food: 'Try a Gujarati thali of dal, vegetables, breads and rice, or a Kutchi dabeli with a spiced potato filling.',
    season:
      'November to February generally suits inland walking. Salt-desert access depends on water and local conditions.',
    practical:
      'Keep Kutch as its own leg. Village workshops are often family spaces and welcome advance introductions.',
  },
  {
    name: 'Haryana',
    region: 'North',
    interests: ['Heritage', 'Wildlife', 'Culture'],
    duration: '3–4 days',
    teaser: 'Pilgrimage tanks, wetland birds and gardens on the foothill road.',
    intro:
      'Between Delhi and the Shivalik foothills lie several very different short journeys. Spend a morning with wetland birds, or follow the historic route north to Kurukshetra and Pinjore.',
    places: [
      [
        'Kurukshetra',
        'Walk the perimeter of Brahma Sarovar and explore the town’s pilgrimage traditions.',
      ],
      [
        'Pinjore Gardens',
        'A series of descending terraces, water channels and pavilions structures the garden.',
      ],
      [
        'Sultanpur National Park',
        'The wetland near Gurugram offers opportunities for birdwatching in season.',
      ],
    ],
    culture:
      'Wrestling akharas and folk performance are part of regional life. Ask a local host about a public event that welcomes visitors.',
    food: 'Look for a winter meal of bajra roti, seasonal greens and curd.',
    season: 'Cooler months suit gardens and birding. Bird activity and winter visibility vary.',
    practical:
      'Sultanpur lies on a different side of Delhi from the route to Pinjore. Check park opening arrangements directly.',
    source: {
      label: 'Kurukshetra destination guide',
      url: 'https://www.incredibleindia.gov.in/en/haryana/kurukshetra',
    },
  },
  {
    name: 'Jharkhand',
    region: 'East',
    interests: ['Wildlife', 'Heritage', 'Culture'],
    duration: '4–6 days',
    teaser: 'Plateau waterfalls, sal forests and a pilgrimage town.',
    intro:
      'Ranchi’s plateau breaks into a series of waterfalls before the road reaches wooded country. Deoghar adds a separate pilgrimage stop in the state’s northeast.',
    places: [
      ['Hundru Falls', 'Outside Ranchi, the Subarnarekha tumbles over a rocky escarpment.'],
      [
        'Betla National Park',
        'Explore a forest landscape within the Palamau Tiger Reserve through locally authorised visits.',
      ],
      ['Deoghar', 'The Baidyanath Dham temple complex is a major focus for pilgrims.'],
    ],
    culture:
      'Sohrai and Khovar paintings from the Hazaribagh area use wall surfaces, earth colours and animal or plant motifs.',
    food: 'Dhuska, a fried rice-and-pulse preparation, is often eaten with a chickpea or potato curry.',
    season:
      'Autumn and winter can be comfortable for plateau travel. Waterfall flow varies with rainfall.',
    practical:
      'Allow extra driving time between Ranchi, Betla and Deoghar. Stay on marked viewpoints around waterfalls.',
  },
  {
    name: 'Karnataka',
    region: 'South',
    interests: ['Heritage', 'Culture', 'Mountains'],
    duration: '6–9 days',
    teaser: 'Boulder fields, cave sanctuaries and the streets of Mysuru.',
    intro:
      'At Hampi the stone of a temple seems to come straight out of the surrounding boulders. Continue north to Badami for a second encounter with rock-cut architecture, or spend a separate leg in Mysuru.',
    places: [
      [
        'Hampi',
        'Walk through the Vijayanagara ruins beside the Tungabhadra and leave time between monument clusters.',
      ],
      ['Badami', 'Sandstone cave temples rise above Agastya Lake, with the old town spread below.'],
      [
        'Mysuru',
        'Pair the palace with Devaraja Market for two very different readings of the city.',
      ],
    ],
    culture:
      'In Mysuru, look at the gold detail and fine brushwork of traditional Mysore painting.',
    food: 'Try bisi bele bath, a rice-and-lentil dish, followed by a small piece of Mysore pak.',
    season:
      'November to February is a helpful starting point for exposed stone sites. Plan midday shade.',
    practical:
      'Mysuru sits well south of Hampi and Badami. Allow a dedicated transfer or choose one part of the state.',
  },
  {
    name: 'Madhya Pradesh',
    region: 'Central',
    interests: ['Heritage', 'Culture', 'Wildlife'],
    duration: '6–8 days',
    teaser: 'Sacred stone, riverside cenotaphs and carved temple walls.',
    intro:
      'Three architectural traditions offer three different ways to read central India. Look for carved gateways at Sanchi, royal memorials by the Betwa and finely worked façades at Khajuraho.',
    places: [
      ['Sanchi', 'Walk around the Great Stupa to examine the narrative reliefs on its gateways.'],
      [
        'Orchha',
        'Follow the Betwa riverbank past the chhatris, then cross towards the palace complex.',
      ],
      [
        'Khajuraho',
        'Spend time with the smaller carved details as well as the soaring temple towers.',
      ],
    ],
    culture:
      'Chanderi weaving is known for fine, light cloth and contrasting borders. Ask to see the warp and weft at a workshop.',
    food: 'A breakfast of poha brightened with sev is especially associated with the Malwa region.',
    season: 'October to March is a common heritage-tour window. The central plains can become hot.',
    practical:
      'Sanchi works well from Bhopal. Orchha and Khajuraho form a more compact second leg.',
  },
  {
    name: 'Manipur',
    region: 'Northeast',
    interests: ['Culture', 'Wildlife', 'Heritage'],
    duration: '3–5 days',
    teaser: 'A lake of floating vegetation and markets at the heart of Imphal.',
    intro:
      'The Imphal Valley joins a historic citadel to a market run by women traders. South of the city, floating vegetation gives Loktak Lake its changing surface.',
    places: [
      ['Kangla', 'Explore the historic seat of Manipur’s rulers beside the Imphal River.'],
      [
        'Ima Keithel',
        'Textiles, produce and daily goods share space in Imphal’s women-run market.',
      ],
      [
        'Loktak Lake',
        'Look across the lake from a designated viewpoint to see the floating phumdis.',
      ],
    ],
    culture:
      'Handwoven phaneks and patterned shawls can be seen in Imphal’s textile markets. Ask before photographing a stall.',
    food: 'Eromba combines cooked vegetables, chilli and often fermented fish, usually served with rice.',
    season: 'The cooler, drier part of the year is an initial planning window for valley visits.',
    practical:
      'Confirm current district access, transport and official local guidance before fixing any route.',
    source: { label: 'Manipur Tourism', url: 'https://manipurtourism.gov.in/places-to-see/' },
  },
  {
    name: 'Mizoram',
    region: 'Northeast',
    interests: ['Mountains', 'Culture', 'Adventure'],
    duration: '4–6 days',
    teaser: 'Ridgetop towns and folded hills on the eastern horizon.',
    intro:
      'From Aizawl the city falls away into steep valleys on either side. Try a short journey west to Reiek, or take the longer eastward road towards Champhai’s fields.',
    places: [
      [
        'Aizawl',
        'Look across the ridgelines, then explore local craft and history at the state museum.',
      ],
      ['Reiek', 'The hill and village west of Aizawl offer a walking excursion from the capital.'],
      ['Champhai', 'A basin of cultivated land opens beneath the hills near the eastern frontier.'],
    ],
    culture:
      'Puan textiles use carefully arranged bands of colour and pattern. Buy directly from a weaver or a local cooperative where possible.',
    food: 'Ask about bai, a vegetable preparation with many household variations, alongside rice.',
    season:
      'October to March is a starting point for ridge walks. Cloud can obscure views at any time.',
    practical:
      'Road distance understates travel time across the ridges. Check current entry arrangements before travel.',
  },
  {
    name: 'Nagaland',
    region: 'Northeast',
    interests: ['Culture', 'Mountains', 'Adventure'],
    duration: '5–7 days',
    teaser: 'Village ridges, wooded slopes and the markets of Kohima.',
    intro:
      'Begin in Kohima and let one village shape the pace of a day. Different communities have their own textiles, languages and food traditions, best encountered through an introduction.',
    places: [
      ['Kohima', 'Explore the state capital’s markets and pause at the terraced war cemetery.'],
      [
        'Khonoma',
        'Walk with a village guide through terraces and learn about local forest conservation.',
      ],
      ['Mokokchung', 'The hill town is a starting point for learning about Ao Naga communities.'],
    ],
    culture:
      'A shawl’s motifs can carry community-specific meanings. Ask the seller about the pattern and who traditionally wears it.',
    food: 'Rice, smoked meats, greens and fermented ingredients appear in different combinations across communities.',
    season:
      'Autumn and the cooler winter months are common starting points. Hill nights may be cold.',
    practical:
      'Arrange village visits with local hosts. Verify current entry requirements and inter-town road conditions.',
  },
  {
    name: 'Odisha',
    region: 'East',
    interests: ['Heritage', 'Culture', 'Coast'],
    duration: '4–6 days',
    teaser: 'Stone wheels, painted cloth and the long beach at Puri.',
    intro:
      'Follow a short triangle between Bhubaneswar, Konark and Puri. The route moves from temple neighbourhoods to the carved wheels of the Sun Temple, then opens out on the Bay of Bengal.',
    places: [
      ['Bhubaneswar', 'Walk the old temple quarter near the Bindu Sagar tank.'],
      ['Konark', 'Examine the stone wheels and carved horses of the Sun Temple’s chariot form.'],
      ['Puri', 'Pair a beach walk with time in the pilgrimage town and its craft markets.'],
    ],
    culture:
      'Raghurajpur near Puri is known for pattachitra painting. Visit a family workshop by invitation to see the detailed line work.',
    food: 'Try dalma, a dish of lentils and vegetables, and chhena poda, a baked fresh-cheese sweet.',
    season:
      'November to February often suits the coastal heritage circuit. Check local weather close to travel.',
    practical:
      'Temple entry and photography arrangements differ by site. Ask locally before joining a queue.',
    source: { label: 'Odisha Tourism', url: 'https://odishatourism.gov.in/en/east-odisha' },
  },
  {
    name: 'Punjab',
    region: 'North',
    interests: ['Heritage', 'Culture'],
    duration: '4–6 days',
    teaser: 'Sacred music in Amritsar and the old courts of the plains.',
    intro:
      'Spend a full day around the sarovar in Amritsar and its adjoining old streets. To the east, Patiala and Kapurthala open different chapters of Punjab’s princely history.',
    places: [
      [
        'Amritsar',
        'Visit Sri Harmandir Sahib and observe the rhythms of worship and communal service.',
      ],
      ['Patiala', 'Explore the old city around Qila Mubarak and the bazaars beyond its gates.'],
      [
        'Kapurthala',
        'Look for the varied architectural influences in the town’s palaces and Moorish Mosque.',
      ],
    ],
    culture:
      'Phulkari embroidery builds colour with silk thread on cloth. Ask about the differences between contemporary and heirloom pieces.',
    food: 'Try an Amritsari kulcha with chhole or a winter plate of sarson da saag and makki di roti.',
    season: 'October to March is a common starting window. Fog can affect winter journeys.',
    practical:
      'At gurdwaras, follow the local arrangements for head covering, shoes, washing and photography.',
  },
  {
    name: 'Sikkim',
    region: 'Northeast',
    interests: ['Mountains', 'Culture', 'Wellness'],
    duration: '5–7 days',
    teaser: 'Monastery ridges and mountain views that arrive with the cloud breaks.',
    intro:
      'Allow mornings more than one chance to bring a mountain view. Combine Gangtok with quieter days around Pelling or Ravangla, where monasteries and wooded ridges set the pace.',
    places: [
      [
        'Gangtok',
        'Start with a walk along MG Marg before exploring monasteries in the surrounding hills.',
      ],
      [
        'Pelling',
        'Use the town as a base for Pemayangtse Monastery and views towards Khangchendzonga.',
      ],
      ['Ravangla', 'The Buddha Park occupies a hillside setting near the town.'],
    ],
    culture:
      'Monastery murals and prayer flags are part of active religious life. Ask before taking pictures inside.',
    food: 'Try a steaming bowl of thukpa or a meal featuring gundruk, fermented leafy greens.',
    season:
      'Spring and autumn can suit lower-altitude circuits. Cloud and mountain access are variable.',
    practical:
      'Check current permits for each proposed side trip. Keep a buffer around hill drives.',
  },
  {
    name: 'Tamil Nadu',
    region: 'South',
    interests: ['Heritage', 'Culture', 'Coast'],
    duration: '6–8 days',
    teaser: 'Coastal sculpture, Chola stonework and busy temple streets.',
    intro:
      'Begin with the reliefs carved into granite at Mamallapuram. Inland, Thanjavur and Madurai take the architecture into a living world of processions, flower sellers and temple kitchens.',
    places: [
      [
        'Mamallapuram',
        'Walk between the rock reliefs, the Five Rathas and the seafront Shore Temple.',
      ],
      [
        'Thanjavur',
        'The Brihadeeswarar Temple rises from a broad paved courtyard in the old Chola heartland.',
      ],
      [
        'Madurai',
        'The market streets around Meenakshi Temple follow the pulse of the pilgrimage city.',
      ],
    ],
    culture:
      'Around Thanjavur, bronze casting and classical music continue long artisan and performance traditions.',
    food: 'Start with idli and sambar, then sample a rice meal with a range of vegetable preparations and curd.',
    season:
      'December to February often suits the plains. Northeast monsoon rain can affect the coast in late autumn.',
    practical:
      'Plan a separate stop for each town. Check temple dress, worship and entry arrangements locally.',
  },
  {
    name: 'Telangana',
    region: 'South',
    interests: ['Heritage', 'Culture'],
    duration: '4–6 days',
    teaser: 'Hyderabad’s old markets and the carved stone of Kakatiya country.',
    intro:
      'Start beneath the arches of Charminar, then head northeast. In and around Warangal, temple halls, gateways and the open setting of Ramappa tell an older Deccan story.',
    places: [
      [
        'Hyderabad',
        'Walk the lanes around Charminar and Laad Bazaar to see bangles, textiles and food stalls.',
      ],
      ['Warangal', 'Look for the distinctive freestanding stone gateways at the old fort site.'],
      [
        'Ramappa Temple',
        'At Palampet, carved brackets and a raised stone platform reward a slow circuit.',
      ],
    ],
    culture: 'The geometric patterns of Pochampally ikat come from dyeing yarn before weaving.',
    food: 'Taste a Hyderabadi biryani and compare it with a Telangana meal of millet breads, lentils and tangy chutneys.',
    season: 'November to February is often comfortable for open-air heritage sites.',
    practical:
      'Stay inland for the Warangal and Palampet leg to reduce repeated drives from Hyderabad.',
  },
  {
    name: 'Tripura',
    region: 'Northeast',
    interests: ['Heritage', 'Culture'],
    duration: '4–6 days',
    teaser: 'A lake palace, a hill of rock carvings and Agartala’s royal past.',
    intro:
      'From Agartala, travel south to a palace set in a lake or head northeast to the sculpted hillside of Unakoti. The two excursions work better as distinct chapters.',
    places: [
      [
        'Agartala',
        'Visit Ujjayanta Palace, whose museum places the former royal residence in a wider regional story.',
      ],
      ['Neermahal', 'The palace sits in Rudrasagar Lake near Melaghar.'],
      ['Unakoti', 'Large rock-cut faces and reliefs emerge from the wooded hillside.'],
    ],
    culture:
      'Risa and rignai are distinctive handwoven garments. Ask a weaver about the use of each length of cloth.',
    food: 'Look for local preparations of bamboo shoots and berma, fermented fish used as seasoning.',
    season:
      'The cooler months are a starting point for outdoor visits. Lake conditions affect boat access.',
    practical:
      'Check boating at Melaghar before making the journey and allow time for steps at Unakoti.',
    source: {
      label: 'Sepahijala District',
      url: 'https://sepahijala.nic.in/tourist-place/neermahal/',
    },
  },
  {
    name: 'Uttar Pradesh',
    region: 'North',
    interests: ['Heritage', 'Culture'],
    duration: '6–9 days',
    teaser: 'Riverfront rituals, Mughal gardens and the courtyards of Lucknow.',
    intro:
      'Three cities suggest three quite different walks. Circle a garden tomb at Agra, wander the old quarters of Lucknow and follow the ghats alongside the Ganga at Varanasi.',
    places: [
      [
        'Agra',
        'Pair the Taj Mahal with Agra Fort to see two different scales of Mughal architecture.',
      ],
      ['Lucknow', 'Explore the Bara Imambara complex and the older markets around Chowk.'],
      [
        'Varanasi',
        'Walk a short stretch of connected ghats and pause where the steps meet the river.',
      ],
    ],
    culture:
      'Look for chikankari embroidery in Lucknow and woven silk in Varanasi. A maker can explain the work behind a finished piece.',
    food: 'Compare Lucknow’s kebabs and breads with a morning kachori in Varanasi.',
    season:
      'October to March is a common starting point. Winter fog and river levels may affect plans.',
    practical:
      'Space out the intercity journeys and respect privacy at places of worship and cremation ghats.',
  },
  {
    name: 'Uttarakhand',
    region: 'North',
    interests: ['Mountains', 'Wellness', 'Adventure'],
    duration: '5–8 days',
    teaser: 'From the Ganga’s foothills to the wooded ridges of Kumaon.',
    intro:
      'Rishikesh gives the river a broad stage beneath the first hills. Across in Kumaon, Nainital and Almora invite a different journey through lakeside paths and old market streets.',
    places: [
      [
        'Rishikesh',
        'Walk the riverbank between the ghats and make time for a quiet morning by the Ganga.',
      ],
      ['Nainital', 'Circle Naini Lake and take a short hill walk when local conditions allow.'],
      [
        'Almora',
        'The long ridge and its historic Lala Bazaar offer an introduction to Kumaoni town life.',
      ],
    ],
    culture:
      'Look for aipan, the white-on-red ritual designs associated with homes and ceremonies in Kumaon.',
    food: 'Ask for a Kumaoni meal with bhatt ki churkani, made with black soybeans, or an Almora bal mithai.',
    season:
      'Spring and autumn are often chosen for foothill walking. Monsoon conditions can affect roads.',
    practical:
      'Choose Garhwal or Kumaon as the focus of a short trip. Verify the route and weather before hill drives.',
  },
  {
    name: 'West Bengal',
    region: 'East',
    interests: ['Culture', 'Mountains', 'Heritage'],
    duration: '6–9 days',
    teaser: 'Riverfront Kolkata, open-air art and Darjeeling tea country.',
    intro:
      'West Bengal stretches from the lower Ganga to Himalayan tea hills. For a shorter visit, linger in Kolkata and Santiniketan; for a longer one, add a separate northern leg.',
    places: [
      ['Kolkata', 'Walk the Hooghly riverfront and explore the bookstalls around College Street.'],
      [
        'Santiniketan',
        'Discover the landscape of art and learning associated with Rabindranath Tagore.',
      ],
      ['Darjeeling', 'Tea slopes surround the hill town and the narrow-gauge Himalayan Railway.'],
    ],
    culture:
      'In Kolkata’s Kumartuli, clay sculptors work towards the festival calendar. Ask to enter a workshop and keep passageways clear.',
    food: 'Look for a Bengali meal with rice, seasonal vegetables and fish, followed by a fresh sandesh.',
    season:
      'Winter can suit the plains. Spring and autumn are useful starting points for Darjeeling.',
    practical:
      'Kolkata and Darjeeling lie far apart. Check hill-rail services directly before planning around a particular ride.',
  },
  {
    name: 'Andaman and Nicobar Islands',
    region: 'East',
    unionTerritory: true,
    interests: ['Coast', 'Heritage', 'Wildlife'],
    duration: '5–7 days',
    teaser: 'Island ferries, forest-backed beaches and a layered maritime history.',
    intro:
      'A first visit can stay entirely within the Andaman Islands. Combine the capital’s history with a single island base and give ferry schedules room to change.',
    places: [
      [
        'Cellular Jail',
        'The memorial in Sri Vijaya Puram documents colonial imprisonment and the independence struggle.',
      ],
      ['Swaraj Dweep', 'Radhanagar Beach curves between tropical forest and the sea.'],
      ['Shaheed Dweep', 'A smaller island stop with coastal villages and intertidal landscapes.'],
    ],
    culture:
      'The capital’s museums introduce the islands’ distinct histories. Respect protected communities and restrictions on contact.',
    food: 'Look for coastal fish preparations and the varied mainland cuisines of the islands’ resident communities.',
    season:
      'The drier part of the year is a starting point. Sea conditions can interrupt boats and water activities.',
    practical:
      'Limit the plan to officially permitted visitor areas. Confirm ferry schedules and build a buffer before the flight home.',
    source: {
      label: 'Andaman and Nicobar Tourism',
      url: 'https://tourism.andamannicobar.gov.in/plan-your-itinerary.php',
    },
  },
  {
    name: 'Chandigarh',
    region: 'North',
    unionTerritory: true,
    interests: ['Heritage', 'Culture'],
    duration: '2–3 days',
    teaser: 'Modernist concrete, found-object sculpture and a walk beside the lake.',
    intro:
      'The scale shifts rapidly in Chandigarh. Move from the monumental buildings of the Capitol to the narrow passages of the Rock Garden, then finish beside open water.',
    places: [
      [
        'Capitol Complex',
        'Study the civic buildings and sculptural forms of the planned capital on an authorised visit.',
      ],
      [
        'Rock Garden',
        'Nek Chand’s landscape turns reused ceramics and other found materials into figures and courtyards.',
      ],
      ['Sukhna Lake', 'The long promenade is an easy place to watch the city settle into evening.'],
    ],
    culture:
      'Compare the city’s formal modernist grid with the handmade surfaces at the Rock Garden.',
    food: 'The city’s kitchens offer Punjabi staples from stuffed parathas to chhole and kulcha.',
    season: 'Autumn and spring are often comfortable for walking. Summer afternoons can be hot.',
    practical:
      'Check access arrangements for the Capitol Complex in advance and treat a lake walk as a separate outing.',
    source: { label: 'Chandigarh Tourism', url: 'https://chandigarhtourism.gov.in/page/travel' },
  },
  {
    name: 'Dadra and Nagar Haveli and Daman and Diu',
    region: 'West',
    unionTerritory: true,
    interests: ['Coast', 'Heritage', 'Culture'],
    duration: '3–6 days',
    teaser: 'Separated coastal forts and a green inland pocket around Silvassa.',
    intro:
      'This union territory contains geographically separate districts. Pair Daman with inland Silvassa, or give Diu its own visit on the southern edge of the Saurashtra peninsula.',
    places: [
      ['Daman', 'Walk the fortifications around Moti Daman and look across the Daman Ganga.'],
      ['Diu', 'The sea-facing fort gives a sense of the island’s former maritime defences.'],
      ['Silvassa', 'Explore the inland district’s cultural history at the Tribal Cultural Museum.'],
    ],
    culture:
      'Warli art in the region uses fine geometric figures to tell stories of work, music and ceremony.',
    food: 'Coastal kitchens draw on local fish and Gujarati cooking, while inland meals feature grains and seasonal vegetables.',
    season:
      'November to February can suit the coast and inland walks. Sea conditions need a local check.',
    practical: 'Diu is a substantial journey from Daman. Pick one coast for a short break.',
  },
  {
    name: 'Delhi',
    region: 'North',
    unionTerritory: true,
    interests: ['Heritage', 'Culture'],
    duration: '3–5 days',
    teaser: 'Garden tombs, red sandstone and market lanes threaded through an old capital.',
    intro:
      'Delhi makes more sense one neighbourhood at a time. Walk the Mughal city in the morning, then choose a garden or a single monument for the afternoon.',
    places: [
      ['Red Fort', 'Approach the sandstone walls from the street life of Shahjahanabad.'],
      ['Humayun’s Tomb', 'Walk the garden axes for changing views of the domed tomb.'],
      [
        'Qutb Minar',
        'Look beyond the tower to the carved stone and architectural layers of the complex.',
      ],
    ],
    culture:
      'Old Delhi’s markets group trades into particular lanes, from paper and books to wedding fabrics.',
    food: 'Plan a short tasting walk around chaat, kebabs or parathas instead of trying to cross the city for every meal.',
    season: 'Autumn and late winter can suit city walks. Heat, fog and air quality vary.',
    practical:
      'Group monuments by neighbourhood and check individual closure days before setting the route.',
  },
  {
    name: 'Jammu and Kashmir',
    region: 'North',
    unionTerritory: true,
    interests: ['Mountains', 'Culture', 'Heritage'],
    duration: '5–8 days',
    teaser: 'Lakeside gardens, mountain meadows and two distinct regional capitals.',
    intro:
      'A Srinagar stay can begin beside Dal Lake and extend into the old city’s craft neighbourhoods. Jammu belongs to a separate landscape of foothills and historic temples.',
    places: [
      ['Srinagar', 'Explore the shores of Dal Lake and the stepped Mughal gardens.'],
      ['Gulmarg', 'The mountain meadows offer a contrast with the low-lying city and lake.'],
      ['Jammu', 'The old city and the Bahu Fort area overlook the Tawi River.'],
    ],
    culture:
      'In the Kashmir Valley, look for the patient layering and painting of papier-mâché craft.',
    food: 'Kahwa is a spiced tea associated with Kashmir. In Jammu, look for rajma served with rice.',
    season:
      'Spring and summer bring different valley landscapes from winter. Jammu has a distinct, warmer climate.',
    practical:
      'Confirm current official travel guidance, transport and local access for the specific districts on your route.',
  },
  {
    name: 'Ladakh',
    region: 'North',
    unionTerritory: true,
    interests: ['Mountains', 'Culture', 'Adventure'],
    duration: '6–9 days',
    teaser: 'Indus-side monasteries beneath bare, high-altitude mountains.',
    intro:
      'Let Leh set a slow beginning to a high-altitude trip. Once acclimatised, follow the Indus towards monasteries whose courtyards and painted halls open onto very different views.',
    places: [
      ['Leh', 'Walk the old town below Leh Palace and allow time to adjust to elevation.'],
      ['Thiksey', 'The monastery rises in tiers above the Indus Valley.'],
      ['Alchi', 'The low-lying monastic complex is known for its historic painted interiors.'],
    ],
    culture:
      'Monasteries are active religious places. Ask about access to individual halls and rules for photography.',
    food: 'Try a bowl of skyu, small pieces of wheat dough cooked in a stew, or a cup of butter tea.',
    season:
      'Summer is a common planning window. Mountain roads and weather require date-specific checks.',
    practical:
      'Leave arrival days light. Discuss altitude and your itinerary with an appropriate clinician before departure, and verify local access arrangements.',
  },
  {
    name: 'Lakshadweep',
    region: 'South',
    unionTerritory: true,
    interests: ['Coast', 'Wildlife'],
    duration: '4–6 days',
    teaser: 'Coral lagoons and narrow islands in the Arabian Sea.',
    intro:
      'Choose an authorised island stay and let the lagoon determine the day. The small land area, fragile reef and infrequent connections call for a light itinerary.',
    places: [
      ['Kavaratti', 'The capital island has a lagoon and a local maritime tradition.'],
      ['Agatti', 'A narrow island with a long lagoon edge and the archipelago’s air gateway.'],
      ['Bangaram', 'An atoll setting associated with lagoon visits and marine life.'],
    ],
    culture:
      'Traditional boats and fishing skills have long linked the islands. Ask hosts how visitors can learn about their community.',
    food: 'Tuna and coconut are central to island cooking and appear in a variety of curries and dried preparations.',
    season:
      'The drier months are a starting point, subject to sea conditions, transport and island-specific access.',
    practical:
      'Confirm permitted islands, entry documentation and authorised arrangements before making any travel commitments.',
    source: {
      label: 'Lakshadweep Administration',
      url: 'https://lakshadweep.gov.in/tourist-place/bangaram/',
    },
  },
  {
    name: 'Puducherry',
    region: 'South',
    unionTerritory: true,
    interests: ['Coast', 'Culture', 'Heritage'],
    duration: '3–4 days',
    teaser: 'Veranda-lined streets, Tamil courtyards and the Bay of Bengal.',
    intro:
      'The seafront town is best read across its old canal, from the quieter French Quarter into the busier Tamil neighbourhoods. Karaikal offers a separate coastal chapter farther south.',
    places: [
      ['Promenade Beach', 'Walk the seafront beside Puducherry’s old quarter.'],
      [
        'Sri Aurobindo Ashram',
        'A place of quiet reflection in the heart of the town, subject to its visitor arrangements.',
      ],
      ['Karaikal', 'Explore a separate enclave on the delta coast, with its own town and beach.'],
    ],
    culture:
      'Compare the street-facing verandas of Tamil houses with the courtyards and high walls of the French Quarter.',
    food: 'Local cooking brings together Tamil and Franco-Tamil traditions. Try a home-style seafood curry or a bakery breakfast.',
    season:
      'December to February often suits coastal walking. Late-year rain can affect the promenade.',
    practical:
      'Puducherry’s four districts are geographically separate. Keep the first trip centred on the main town or add Karaikal with a transfer.',
  },
];

export const sourceReviewDate = '8 December 2026';

export const destinations: Destination[] = notes
  .map((entry): Destination => {
    const slug = entry.name.toLowerCase().replaceAll(' ', '-');
    const type = entry.unionTerritory ? 'Union territory' : 'State';
    const national = {
      label: 'Incredible India',
      url: `https://www.incredibleindia.gov.in/en/${slug}`,
    };
    return {
      ...entry,
      slug,
      type,
      accessibleName: `${entry.name}, ${type.toLowerCase()} in the ${entry.region} region`,
      places: entry.places.map(([name, description]) => ({ name, description })),
      image: `/images/${slug}.webp`,
      imageAlt: photoCredits.find((photo) => photo.file === slug + '.webp')!.alt,
      sources: entry.source ? [entry.source, national] : [national],
      seoTitle: `${entry.name} travel guide`,
      seoDescription: `${entry.teaser} Explore ${entry.places.map(([name]) => name).join(', ')} with the Bliss Tours India atlas.`,
      contentStatus:
        'Editorial concept. Seasonal windows and suggested routes require local confirmation.',
    };
  })
  .sort((a, b) => a.name.localeCompare(b.name));
