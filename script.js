const images = {
  seattle: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/39/Seattle_3.jpg/1280px-Seattle_3.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  colchuck: "https://upload.wikimedia.org/wikipedia/commons/b/bb/Colchuck_Lake_%284009082549%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  hoh: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/40/Hoh_Rain_Forest_Olympic_June_2018_001.jpg/1280px-Hoh_Rain_Forest_Olympic_June_2018_001.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  multnomah: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/20/Multnomah_Falls_October_2019_stack.jpg/1280px-Multnomah_Falls_October_2019_stack.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  leavenworth: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f4/Leavenworth_-_The_Bavarian_Village_-_Flowers.jpg/1280px-Leavenworth_-_The_Bavarian_Village_-_Flowers.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  lakeUnion: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0b/Stand_up_paddle_surfing_on_Lake_Union_02.jpg/1280px-Stand_up_paddle_surfing_on_Lake_Union_02.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  rainier: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a2/Paradise_River_8217.JPG/1280px-Paradise_River_8217.JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  banff: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c5/Moraine_Lake_17092005.jpg/1280px-Moraine_Lake_17092005.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  pike: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/52/Waterfront_Viewpoint_Sign_at_Pike_Place_Market%2C_Seattle%2C_Washington%2C_2025.jpg/1280px-Waterfront_Viewpoint_Sign_at_Pike_Place_Market%2C_Seattle%2C_Washington%2C_2025.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  punchbowl: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a5/Devils_Punchbowl_in_Oregon.jpg/1280px-Devils_Punchbowl_in_Oregon.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  fallback: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/39/Seattle_3.jpg/1280px-Seattle_3.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail"
};

const places = [
  {
    id: "colchuck",
    title: "Colchuck Lake",
    category: "hike",
    image: images.colchuck,
    area: "Leavenworth / Alpine Lakes Wilderness",
    time: "full-day",
    transport: "car",
    budget: "$$",
    difficulty: "hard",
    months: "Late June - October",
    distance: "8-9 mi round trip",
    gain: "2,200-2,400 ft",
    drive: "2.5-3 hr from Seattle",
    photo: 10,
    summary: "The turquoise alpine lake everyone saves, shares, and swears is worth the alarm-clock pain.",
    vibe: "Cold blue water, granite slabs, Dragontail Peak, larches, and a payoff that feels wildly bigger than a normal day hike.",
    logistics: [
      "Start extremely early on weekends; the Stuart Lake trailhead lot and road fill fast.",
      "A Northwest Forest Pass or America the Beautiful Pass is typically needed for parking.",
      "Expect limited cell service, a rougher final climb, and snow patches in early summer.",
      "Pair with dinner in Leavenworth if you have energy left."
    ],
    photoTips: [
      "Shoot from the granite slabs near the lake outlet for the cleanest water-and-peaks frame.",
      "Bring a polarizing lens or sunglasses; midday glare can wash out the water color.",
      "Wide shots work better than closeups here."
    ],
    source: "https://www.wta.org/go-hiking/hikes/colchuck-lake"
  },
  {
    id: "leavenworth",
    title: "Leavenworth",
    category: "roadtrip",
    image: images.leavenworth,
    area: "Central Cascades",
    time: "weekend",
    transport: "car",
    budget: "$$",
    difficulty: "easy",
    months: "May - July for river days; winter for lights",
    distance: "Town + nearby trails",
    gain: "Depends on hike",
    drive: "2-2.5 hr from Seattle",
    photo: 9,
    summary: "A Bavarian-themed mountain town that becomes a base camp for alpine hikes, river floats, bratwurst, beer gardens, and cabin weekends.",
    vibe: "Touristy in the fun way: flower boxes, mountain backdrops, river heat, Bavarian storefronts, and a downtown that photographs well at golden hour.",
    logistics: [
      "Better as an overnight than a rushed day if you want Colchuck, tubing, and town time.",
      "Book lodging early for summer weekends; prices jump fast.",
      "Use it as a base for Colchuck Lake, Icicle Gorge, Stuart Lake, rafting, or tubing.",
      "Go downtown after the main heat of the day when the lights come on."
    ],
    photoTips: [
      "Shoot town streets with the Cascades behind them.",
      "Waterfront Park gives a softer, less crowded side of Leavenworth.",
      "Evening storefront light is more flattering than midday sun."
    ],
    source: "https://leavenworth.org/"
  },
  {
    id: "hoh",
    title: "Hoh Rain Forest",
    category: "roadtrip",
    image: images.hoh,
    area: "Olympic National Park",
    time: "weekend",
    transport: "car ferry",
    budget: "$$",
    difficulty: "easy",
    months: "May - July, with year-round rain layers",
    distance: "0.8 mi Hall of Mosses; longer Hoh River Trail options",
    gain: "Minimal on short loops",
    drive: "4.5-5.5 hr with ferry/road timing",
    photo: 10,
    summary: "A moss-loaded temperate rainforest where the experience is less about a summit and more about atmosphere.",
    vibe: "Fern floor, old-growth trees, damp air, hanging moss, quiet green light, and a fully cinematic Pacific Northwest mood.",
    logistics: [
      "Go early; summer entrance lines can be rough around popular Olympic areas.",
      "Bring a rain shell even when Seattle is sunny.",
      "Food and gas are limited near the rainforest, so stock up around Forks or Port Angeles.",
      "Pair with Rialto Beach, Ruby Beach, Lake Crescent, or Forks for a full Olympic loop."
    ],
    photoTips: [
      "Use darker clothing if you want to stand out against the green.",
      "Cloudy weather is good here; harsh sun makes the forest harder to photograph.",
      "Try vertical shots under the mossy bigleaf maples."
    ],
    source: "https://home.nps.gov/olym/planyourvisit/visiting-the-hoh.htm"
  },
  {
    id: "punchbowl",
    title: "Devils Punchbowl",
    category: "roadtrip",
    image: images.punchbowl,
    area: "Oregon Coast near Newport",
    time: "weekend",
    transport: "car",
    budget: "$$",
    difficulty: "easy",
    months: "May - July, especially clear coast days",
    distance: "Short viewpoint stop",
    gain: "Minimal",
    drive: "5-6 hr from Seattle",
    photo: 8,
    summary: "A collapsed sea cave where waves surge and churn inside a natural rock bowl.",
    vibe: "Rugged Oregon coast, sea spray, cliffs, tide drama, and moody road-trip photos.",
    logistics: [
      "Check tides before visiting; high tide gives the most dramatic wave action from above.",
      "Stay behind railings and avoid slippery cliff edges.",
      "This makes most sense as part of an Oregon Coast weekend, not a Seattle day trip.",
      "Pair with Newport, Yaquina Head, Cannon Beach, Thor's Well, or Cape Perpetua."
    ],
    photoTips: [
      "Use a fast shutter for crashing waves or a tiny video clip for motion.",
      "Cloudy weather makes the coast look dramatic instead of washed out.",
      "Keep your phone secure; wind is not joking here."
    ],
    source: "https://stateparks.oregon.gov/index.cfm?do=park.profile&parkId=156"
  },
  {
    id: "multnomah",
    title: "Multnomah + Wahkeena Falls Loop",
    category: "hike",
    image: images.multnomah,
    area: "Columbia River Gorge, Oregon",
    time: "weekend",
    transport: "car",
    budget: "$$",
    difficulty: "moderate",
    months: "May - October",
    distance: "About 5-6 mi loop",
    gain: "About 1,600-1,700 ft",
    drive: "3-3.5 hr to Portland/Gorge area",
    photo: 10,
    summary: "Oregon's signature waterfall scene, upgraded from quick viewpoint stop into a proper waterfall loop.",
    vibe: "Huge two-tier falls, Benson Bridge, mossy Gorge forest, side waterfalls, switchbacks, and classic PNW waterfall drama.",
    logistics: [
      "The I-84 Multnomah Falls parking area uses timed-use permits in peak season; book or arrive outside permit hours.",
      "The loop is much more of a hike than the famous bridge photo suggests.",
      "Base it out of Portland or combine with a Columbia Gorge day.",
      "Wear grippy shoes; mist and wet rock are normal."
    ],
    photoTips: [
      "The bridge shot is classic, but the upper trail gives less obvious angles.",
      "Overcast light is ideal for waterfall photos.",
      "Use live photo/video for the falling-water motion."
    ],
    source: "https://www.recreation.gov/timed-entry/10089144"
  },
  {
    id: "silver-falls",
    title: "Silver Falls Trail of Ten Falls",
    category: "hike",
    image: images.multnomah,
    area: "Silver Falls State Park, Oregon",
    time: "weekend",
    transport: "car",
    budget: "$$",
    difficulty: "moderate",
    months: "May - July, with October color as a future rerun",
    distance: "7.2 mi loop",
    gain: "About 800 ft overall elevation change",
    drive: "4-4.5 hr from Seattle",
    photo: 9,
    summary: "The Oregon waterfall hike people usually mean when they talk about a long, famous trail packed with waterfall after waterfall.",
    vibe: "Canyon trail, lush forest, curtains of falling water, and several places where the trail passes behind waterfalls.",
    logistics: [
      "This is best as an Oregon overnight with Portland, Salem, or the Gorge.",
      "Check Oregon State Parks alerts before driving; sections can close after storms or repairs.",
      "Dogs are restricted on many canyon sections, so do not plan this as a dog-friendly day.",
      "Bring a light layer; waterfall corridors can feel colder than the parking lot."
    ],
    photoTips: [
      "Behind-the-waterfall shots are the signature here.",
      "A small microfiber cloth helps because lenses get misted quickly.",
      "Forest greens look best under cloudy skies."
    ],
    source: "https://stateparks.oregon.gov/index.cfm?do=parkPage.dsp_parkRates&parkId=151"
  },
  {
    id: "lake-union",
    title: "Lake Union Kayak + Paddleboard",
    category: "water",
    image: images.lakeUnion,
    area: "South Lake Union / Eastlake / UW",
    time: "after-work",
    transport: "transit",
    budget: "$$",
    difficulty: "easy",
    months: "June - July for warm evenings",
    distance: "1-2 hr rental window",
    gain: "Flat water",
    drive: "In Seattle",
    photo: 9,
    summary: "The easiest way to make a normal summer evening feel like a Seattle movie scene.",
    vibe: "Floatplanes, skyline, houseboats, kayaks, SUP boards, boats, and golden-hour city water.",
    logistics: [
      "Northwest Outdoor Center, Agua Verde, UW Waterfront, and Seattle Paddle Club are all useful options depending on your start point.",
      "Reserve for sunny weekends; weekday evenings are calmer.",
      "Bring a waterproof phone pouch, sunglasses strap, and quick-dry clothes.",
      "Pair with Gas Works sunset, Fremont dinner, Eastlake coffee, or Agua Verde tacos."
    ],
    photoTips: [
      "Sunset gives skyline reflections and warmer skin tones.",
      "Shoot low from the board/kayak for a more immersive angle.",
      "A waterproof pouch is non-negotiable if you want footage."
    ],
    source: "https://www.nwoc.com/"
  },
  {
    id: "rainier",
    title: "Mount Rainier Paradise + Skyline Trail",
    category: "hike",
    image: images.rainier,
    area: "Mount Rainier National Park",
    time: "full-day",
    transport: "car",
    budget: "$$",
    difficulty: "moderate",
    months: "Late June - July, depending on snow",
    distance: "Flexible: Myrtle Falls short walk to Skyline sections",
    gain: "Varies by route",
    drive: "2.5-3 hr from Seattle",
    photo: 10,
    summary: "The most iconic big-mountain day from Seattle, especially when wildflowers start showing near Paradise.",
    vibe: "Glacier views, meadows, waterfalls, marmots, wildflowers, and Mount Rainier filling the whole frame.",
    logistics: [
      "Mount Rainier is not using timed-entry reservations in 2026, but parking still rewards early arrival.",
      "Paradise can hold snow into summer, so check trail conditions before assuming a dry hike.",
      "Bring layers; mountain weather can swing hard.",
      "Use Myrtle Falls as the easy photo stop and Skyline as the bigger hike."
    ],
    photoTips: [
      "Myrtle Falls with Rainier behind it is the classic frame.",
      "Go early or late to avoid harsh light and crowded compositions.",
      "Wildflower shots work best from trail level without stepping into meadows."
    ],
    source: "https://home.nps.gov/mora/planyourvisit/fees.htm"
  },
  {
    id: "olympic-loop",
    title: "Olympic Peninsula Loop",
    category: "roadtrip",
    image: images.hoh,
    area: "Olympic National Park + coast",
    time: "weekend",
    transport: "car ferry",
    budget: "$$",
    difficulty: "moderate",
    months: "May - July",
    distance: "2-4 day loop",
    gain: "Varies",
    drive: "Long loop; do not rush",
    photo: 10,
    summary: "The highest-variety road trip from Seattle: rainforest, beaches, mountains, lakes, waterfalls, and ferry moments.",
    vibe: "Lake Crescent blue, Rialto driftwood, Hoh moss, Hurricane Ridge views, Sol Duc Falls, Ruby Beach stacks, and Cape Flattery cliffs.",
    logistics: [
      "Two nights is the sweet spot; one night is possible but cramped.",
      "Book lodging around Port Angeles, Forks, or Lake Crescent early.",
      "Driving takes longer than maps suggest because roads are winding and stops add up.",
      "Plan beach sunsets around tide tables."
    ],
    photoTips: [
      "Rialto or Ruby Beach at sunset gives the strongest coastal shots.",
      "Lake Crescent is best on a clear morning or late afternoon.",
      "Use a wide angle for driftwood and sea stacks."
    ],
    source: "https://www.nps.gov/olym/planyourvisit/visiting-in-summer.htm"
  },
  {
    id: "banff",
    title: "Banff + Canadian Rockies",
    category: "roadtrip",
    image: images.banff,
    area: "Alberta, Canada",
    time: "mega-trip",
    transport: "flight car",
    budget: "$$$$",
    difficulty: "moderate",
    months: "Late June - September",
    distance: "4-7 day trip",
    gain: "Depends on hikes",
    drive: "Fly to Calgary, then rental car",
    photo: 10,
    summary: "The future-bucket-list version of your PNW summer: Moraine Lake, Lake Louise, Icefields Parkway, Yoho, and Jasper energy.",
    vibe: "Unreal turquoise lakes, glacier roads, dramatic peaks, sunrise shuttles, wildlife, and mountain-town nights.",
    logistics: [
      "Moraine Lake is not a normal private-car parking situation; use Parks Canada shuttles or authorized operators.",
      "Book lodging and shuttle plans early because summer prices get rude.",
      "You need a passport and should budget this as a dedicated trip, not a casual weekend.",
      "Best base options: Banff, Canmore, or Lake Louise depending on budget."
    ],
    photoTips: [
      "Moraine Lake sunrise is famous for a reason, but it requires logistics.",
      "Peyto Lake is one of the easiest huge-payoff viewpoints.",
      "Icefields Parkway pullouts are content gold; leave schedule slack."
    ],
    source: "https://parks.canada.ca/pn-np/ab/banff/visit/parkbus/louise?gccf=true"
  },
  {
    id: "pike-place",
    title: "Pike Place Food Crawl",
    category: "food",
    image: images.pike,
    area: "Downtown waterfront",
    time: "half-day",
    transport: "transit",
    budget: "$$",
    difficulty: "easy",
    months: "Any, best on weekday mornings",
    distance: "Market wandering",
    gain: "City steps",
    drive: "In Seattle",
    photo: 8,
    summary: "Touristy, yes. Still mandatory if you do it as a food crawl and lower-level wandering session instead of a quick sign photo.",
    vibe: "Flowers, neon, fish throwers, chowder lines, hidden shops, lower-market weirdness, waterfront add-on.",
    logistics: [
      "Go early on a weekday if you want breathing room.",
      "Food route: Mee Sum Pastry, Beecher's, Pike Place Chowder, Daily Dozen, Rachel's Ginger Beer, then waterfront walk.",
      "The lower levels are where it becomes more fun and less obvious.",
      "Transit is easier than parking."
    ],
    photoTips: [
      "Flower bouquets are the strongest color shot.",
      "The sign is better slightly off-center with market movement underneath.",
      "Lower market windows give moodier frames."
    ],
    source: "https://www.pikeplacemarket.org/"
  },
  {
    id: "skydiving",
    title: "Skydive Snohomish",
    category: "adventure",
    image: images.seattle,
    area: "Snohomish",
    time: "half-day",
    transport: "car",
    budget: "$$$",
    difficulty: "extreme",
    months: "Best in stable summer weather",
    distance: "Tandem booking",
    gain: "Freefall",
    drive: "About 35-50 min from Seattle traffic-dependent",
    photo: 10,
    summary: "The biggest adrenaline story near Seattle: tandem skydiving over the Snohomish River Valley with mountain views on clear days.",
    vibe: "Big nerves, tiny plane, huge sky, ridiculous post-jump confidence, and a video package you will absolutely rewatch.",
    logistics: [
      "Book in advance and keep weather flexibility; clouds/wind can delay jumps.",
      "Budget for the media package if you care about the memory and social footage.",
      "You need valid ID and should check age/weight/health requirements directly before booking.",
      "Pair with a chill Snohomish food stop after, not a hard hike."
    ],
    photoTips: [
      "Get the media package; phone footage is not the point here.",
      "Wear clean, solid colors that pop against sky.",
      "Ask about handcam vs outside video options."
    ],
    source: "https://www.skydivesnohomish.com/"
  },
  {
    id: "rattlesnake",
    title: "Rattlesnake Ledge",
    category: "hike",
    image: images.seattle,
    area: "North Bend",
    time: "half-day",
    transport: "car",
    budget: "$",
    difficulty: "moderate",
    months: "May - July",
    distance: "About 4-5 mi round trip",
    gain: "About 1,100-1,400 ft",
    drive: "40-55 min from Seattle",
    photo: 8,
    summary: "The classic first Seattle-area hike: quick climb, big lake overlook, easy enough for a Thursday or Friday adventure.",
    vibe: "Forest switchbacks, cliffy lake view, post-hike North Bend food, and a very clear 'I live here now' moment.",
    logistics: [
      "Crowded on weekends; sunrise or weekday evening is much better.",
      "Stay well back from cliff edges, especially when taking photos.",
      "Pair with Snoqualmie Falls, North Bend, or a second short hike if you have a full day."
    ],
    photoTips: [
      "Shoot from the side angles rather than standing at the most crowded center point.",
      "Lake in the background is the whole shot.",
      "Avoid risky cliff poses; the ledge has real exposure."
    ],
    source: "https://mtsgreenway.org/location/rattlesnake-ledge-trailhead/"
  },
  {
    id: "lake-22",
    title: "Lake 22",
    category: "hike",
    image: images.hoh,
    area: "Mountain Loop Highway",
    time: "half-day",
    transport: "car",
    budget: "$",
    difficulty: "moderate",
    months: "May - November, snow depending",
    distance: "5.4 mi round trip",
    gain: "1,350 ft",
    drive: "1.5 hr from Seattle",
    photo: 8,
    summary: "A wet, green, highly photogenic lake hike with old-growth, waterfalls, boardwalk energy, and mountain views.",
    vibe: "Rainforest trail, creek crossings, misty lake bowl, and classic Mountain Loop greenery.",
    logistics: [
      "A Northwest Forest Pass is typically needed.",
      "Expect mud and water on trail; wear shoes you trust.",
      "Parking fills fast because this is very popular.",
      "Do not walk onto snowfields or under unstable ice near the lake."
    ],
    photoTips: [
      "Cloudy weather works well here.",
      "Shoot the boardwalk/wetland sections for texture.",
      "Use the lake outlet for the broad view."
    ],
    source: "https://www.wta.org/go-hiking/hikes/lake-22-lake-twenty-two"
  },
  {
    id: "artist-point",
    title: "Artist Point + Picture Lake",
    category: "hike",
    image: images.rainier,
    area: "Mount Baker",
    time: "full-day",
    transport: "car",
    budget: "$$",
    difficulty: "easy",
    months: "Late July often best; road/snow dependent",
    distance: "Short viewpoints + optional hikes",
    gain: "Varies",
    drive: "3 hr from Seattle",
    photo: 10,
    summary: "One of Washington's most photogenic car-accessible alpine zones when the road is open.",
    vibe: "Mount Shuksan reflections, Baker views, snowy peaks, sunset photographers, and easy high-country payoff.",
    logistics: [
      "The final road to Artist Point depends on snow clearing; verify before going.",
      "Picture Lake is the easy reflection stop; Artist Point is the big alpine platform.",
      "Bring layers even in July.",
      "Pair with Heather Meadows, Bagley Lakes, or a Bellingham food stop."
    ],
    photoTips: [
      "Picture Lake at sunrise or calm evening can mirror Mount Shuksan.",
      "Artist Point sunset gives strong silhouettes and mountain layers.",
      "Use a longer lens for compressed peak shots."
    ],
    source: "https://www.fs.usda.gov/r06/mbs/recreation/artist-point-trailhead"
  },
  {
    id: "snoqualmie",
    title: "Snoqualmie Falls",
    category: "city",
    image: images.multnomah,
    area: "Snoqualmie",
    time: "half-day",
    transport: "car",
    budget: "$",
    difficulty: "easy",
    months: "Any; strongest flow after rain",
    distance: "Viewpoints + optional short walk",
    gain: "Minimal",
    drive: "35-45 min from Seattle",
    photo: 8,
    summary: "The fast, iconic waterfall trip near Seattle when you want reward without a real hike.",
    vibe: "Huge waterfall, mist, easy viewpoint, and a nice add-on to North Bend or Rattlesnake.",
    logistics: [
      "The main viewpoints are easy; parking can be busy on sunny weekends.",
      "Pair with Rattlesnake Ledge, Twin Falls, or North Bend food.",
      "Great backup when mountain weather is messy."
    ],
    photoTips: [
      "Overcast weather is better for waterfall detail.",
      "Use the lower view if open and you want a different angle.",
      "A quick video captures the scale better than a flat photo."
    ],
    source: "https://www.snoqualmiewa.gov/378/Snoqualmie-Falls"
  },
  {
    id: "poo-poo",
    title: "Poo Poo Point + Paragliders",
    category: "adventure",
    image: images.seattle,
    area: "Issaquah Alps",
    time: "after-work",
    transport: "car",
    budget: "$",
    difficulty: "moderate",
    months: "May - July",
    distance: "About 4 mi round trip via Chirico",
    gain: "About 1,600-1,800 ft",
    drive: "30-45 min from Seattle",
    photo: 8,
    summary: "A steep after-work climb to a paraglider launch with big Issaquah, Bellevue, and Rainier views on clear days.",
    vibe: "Sweaty switchbacks, open launch field, paragliders floating out, and sunset snack energy.",
    logistics: [
      "Parking can be busy; weekday evenings are often better.",
      "Bring a headlamp if starting late.",
      "For tandem paragliding, book through a licensed local operator and treat weather as the boss."
    ],
    photoTips: [
      "Frame paragliders against the valley instead of empty sky.",
      "Sunset gives the launch field a better look.",
      "Rainier appears only when visibility cooperates."
    ],
    source: "https://www.seattleparagliding.com/"
  },
  {
    id: "smith",
    title: "Smith Tower Observatory",
    category: "city",
    image: images.seattle,
    area: "Pioneer Square",
    time: "after-work",
    transport: "transit",
    budget: "$$",
    difficulty: "easy",
    months: "Any clear evening",
    distance: "Observatory visit",
    gain: "Elevator",
    drive: "In Seattle",
    photo: 8,
    summary: "A moodier, more old-Seattle viewpoint with cocktails and an open-air deck.",
    vibe: "Historic tower, city lights, speakeasy feel, and a less obvious skyline post than the Space Needle.",
    logistics: [
      "Tickets are required for observatory access.",
      "Best after work on a clear evening.",
      "Pair with Pioneer Square dinner, waterfront walk, or International District food."
    ],
    photoTips: [
      "Shoot through the open-air deck for city depth.",
      "Blue hour is better than full dark.",
      "The interior details are part of the story."
    ],
    source: "https://www.smithtower.com/"
  },
  {
    id: "chihuly",
    title: "Chihuly + Space Needle Night",
    category: "culture",
    image: images.seattle,
    area: "Seattle Center",
    time: "after-work",
    transport: "transit",
    budget: "$$$",
    difficulty: "easy",
    months: "Any, strong rainy-day pick",
    distance: "Museum + viewpoint",
    gain: "City walking",
    drive: "In Seattle",
    photo: 9,
    summary: "A high-color museum stop beside Seattle's most recognizable landmark.",
    vibe: "Glass color, reflections, garden installations, Space Needle frames, and polished city-night photos.",
    logistics: [
      "Check hours before going because private events can affect timing.",
      "Bundle tickets can reduce cost if you do both Space Needle and Chihuly.",
      "Seattle Center also pairs with MoPOP, Climate Pledge events, and Queen Anne food."
    ],
    photoTips: [
      "Use reflections in the glasshouse for layered shots.",
      "Night lighting makes the glass feel richer.",
      "Avoid flash; it kills the vibe."
    ],
    source: "https://www.chihulygardenandglass.com/"
  },
  {
    id: "kerry-park",
    title: "Kerry Park Sunset",
    category: "city",
    image: images.seattle,
    area: "Queen Anne",
    time: "after-work",
    transport: "transit",
    budget: "$",
    difficulty: "easy",
    months: "Any clear sunset",
    distance: "Viewpoint stop",
    gain: "City hill",
    drive: "In Seattle",
    photo: 9,
    summary: "The postcard skyline shot: Space Needle, downtown, Elliott Bay, and Rainier if the sky is behaving.",
    vibe: "Classic Seattle, compact viewpoint, sunset crowd, and the fastest way to get a strong skyline photo.",
    logistics: [
      "Arrive 30-45 minutes before sunset if you want a clean rail spot.",
      "Transit works, but expect an uphill walk.",
      "Pair with Queen Anne ice cream, coffee, or a Seattle Center evening."
    ],
    photoTips: [
      "Use portrait mode with the skyline behind you for a clean intern-summer profile shot.",
      "Rainier only appears on clear days, so do not force it.",
      "Blue hour after sunset is often better than sunset itself."
    ],
    source: "https://www.seattle.gov/parks/allparks/kerry-park"
  },
  {
    id: "gas-works",
    title: "Gas Works Park",
    category: "city",
    image: images.lakeUnion,
    area: "Wallingford / Lake Union",
    time: "after-work",
    transport: "transit",
    budget: "$",
    difficulty: "easy",
    months: "May - July evenings",
    distance: "Park hangout",
    gain: "Small hill",
    drive: "In Seattle",
    photo: 9,
    summary: "The best casual skyline-lawn hangout after a Lake Union paddle or Fremont food run.",
    vibe: "Industrial structures, kite hill, boats, skyline, lake breeze, and big summer picnic energy.",
    logistics: [
      "Bring a blanket or jacket; the hill gets breezy.",
      "Bathrooms and parking can be annoying on peak evenings.",
      "Pair with Fremont, Lake Union kayaking, or a Burke-Gilman bike ride."
    ],
    photoTips: [
      "Shoot from the hill for skyline-over-lake composition.",
      "The old machinery gives texture if skyline shots feel too basic.",
      "Golden hour is the whole point."
    ],
    source: "https://www.seattle.gov/parks/allparks/gas-works-park"
  },
  {
    id: "alki",
    title: "Alki Beach",
    category: "water",
    image: images.seattle,
    area: "West Seattle",
    time: "half-day",
    transport: "transit",
    budget: "$$",
    difficulty: "easy",
    months: "June - July",
    distance: "Beach walk + food",
    gain: "Flat",
    drive: "In Seattle",
    photo: 8,
    summary: "Seattle's summer beach strip with skyline views, volleyball, bikes, bonfire energy, and sunset food.",
    vibe: "California-ish by Seattle standards: beach path, city view, casual restaurants, and sunset groups.",
    logistics: [
      "Use the water taxi when timing works; it makes the trip feel more special.",
      "Parking gets tight on sunny weekends.",
      "Pair with Marination Ma Kai, beach volleyball, or a West Seattle sunset walk."
    ],
    photoTips: [
      "Shoot the skyline from the beach path.",
      "Sunset silhouettes work well here.",
      "Bike or longboard shots fit the vibe."
    ],
    source: "https://www.seattle.gov/parks/allparks/alki-beach-park"
  },
  {
    id: "green-lake",
    title: "Green Lake Paddle + Loop",
    category: "water",
    image: images.lakeUnion,
    area: "North Seattle",
    time: "after-work",
    transport: "transit",
    budget: "$$",
    difficulty: "easy",
    months: "June - July",
    distance: "2.8 mi loop plus rental",
    gain: "Flat",
    drive: "In Seattle",
    photo: 7,
    summary: "A mellow after-work loop, picnic, or paddle when you want outside time without logistics.",
    vibe: "Joggers, picnic grass, small boats, neighborhood summer, and easy social plans.",
    logistics: [
      "Best on warm weekday evenings.",
      "Bring snacks and make it a low-pressure reset after office days.",
      "Pair with Tangletown, Phinney, or Wallingford food."
    ],
    photoTips: [
      "Golden hour over the water is better than midday.",
      "Use the path curve for walking shots.",
      "This is more lifestyle than epic landscape."
    ],
    source: "https://www.seattle.gov/parks/allparks/green-lake-park"
  },
  {
    id: "capitol-hill",
    title: "Capitol Hill Night",
    category: "food",
    image: images.seattle,
    area: "Capitol Hill",
    time: "after-work",
    transport: "transit",
    budget: "$$",
    difficulty: "easy",
    months: "Any Thursday-Saturday",
    distance: "Neighborhood night",
    gain: "City walking",
    drive: "In Seattle",
    photo: 7,
    summary: "The main Seattle social neighborhood for dinner, dessert, bars, bookstores, vintage, and late-night wandering.",
    vibe: "Busy sidewalks, neon, cafes, music, small bars, queer nightlife, and the strongest casual going-out energy in the city.",
    logistics: [
      "Light rail makes this easy without parking.",
      "Start with dinner, then choose either dessert/cafe or bars.",
      "Good for Thursday nights because you do not need a car or early wakeup."
    ],
    photoTips: [
      "Neon signs and street corners carry the mood.",
      "Use night mode sparingly; motion blur can look good here.",
      "Food photos work better near windows or bar lighting."
    ],
    source: "https://visitseattle.org/neighborhoods/capitol-hill/"
  },
  {
    id: "ballard",
    title: "Ballard Locks + Golden Gardens",
    category: "city",
    image: images.seattle,
    area: "Ballard",
    time: "half-day",
    transport: "transit",
    budget: "$$",
    difficulty: "easy",
    months: "May - July",
    distance: "Neighborhood + beach",
    gain: "Light walking",
    drive: "In Seattle",
    photo: 8,
    summary: "A clean Sunday formula: farmers market, Ballard food, locks, then Golden Gardens sunset.",
    vibe: "Scandinavian-meets-brewery neighborhood, boats moving through locks, beach fires, and mountain sunset if clear.",
    logistics: [
      "Sunday market is the best anchor.",
      "Golden Gardens parking fills on peak sunny days.",
      "Pack a layer; beach sunsets get chilly quickly."
    ],
    photoTips: [
      "Use the locks for candid boat shots.",
      "Golden Gardens is strongest at sunset with the Olympics in the distance.",
      "Market flowers and produce add color."
    ],
    source: "https://visitseattle.org/neighborhoods/ballard/"
  },
  {
    id: "fremont",
    title: "Fremont + Sunday Market",
    category: "food",
    image: images.lakeUnion,
    area: "Fremont",
    time: "half-day",
    transport: "transit",
    budget: "$$",
    difficulty: "easy",
    months: "May - July",
    distance: "Neighborhood crawl",
    gain: "Light walking",
    drive: "In Seattle",
    photo: 7,
    summary: "Quirky Seattle in one neighborhood: market stalls, public art, cafes, canal walks, and easy access to Gas Works.",
    vibe: "Vintage, artsy, mildly weird, sunny canal patios, and good low-effort weekend wandering.",
    logistics: [
      "Best on Sunday for the market.",
      "Pair with Gas Works, Lake Union, or a Burke-Gilman bike ride.",
      "Transit and rideshare are easier than circling for parking."
    ],
    photoTips: [
      "The Fremont Troll is goofy but iconic.",
      "Canal-side shots feel more local than touristy.",
      "Market textures make good short-form clips."
    ],
    source: "https://visitseattle.org/neighborhoods/fremont/"
  },
  {
    id: "international-district",
    title: "International District Food Crawl",
    category: "food",
    image: images.pike,
    area: "Chinatown-International District",
    time: "after-work",
    transport: "transit",
    budget: "$$",
    difficulty: "easy",
    months: "Any",
    distance: "Food crawl",
    gain: "Flat city walking",
    drive: "In Seattle",
    photo: 7,
    summary: "A high-value food night for noodles, bakeries, boba, hot pot, dumplings, groceries, and group dinners.",
    vibe: "Dense food blocks, casual storefronts, night market feel in pockets, and better with friends who want to order everything.",
    logistics: [
      "Light rail to International District/Chinatown makes it easy.",
      "Build the night around one main meal plus dessert/boba.",
      "Pair with Smith Tower or waterfront before/after."
    ],
    photoTips: [
      "Food table spreads are the best shot.",
      "Use storefront signs and steam for atmosphere.",
      "Short video clips work better than single photos for this one."
    ],
    source: "https://visitseattle.org/neighborhoods/chinatown-international-district/"
  },
  {
    id: "twice-sold",
    title: "Twice Sold Tales",
    category: "culture",
    image: images.seattle,
    area: "Capitol Hill",
    time: "after-work",
    transport: "transit",
    budget: "$",
    difficulty: "easy",
    months: "Any rainy or chill evening",
    distance: "Bookstore stop",
    gain: "City walking",
    drive: "In Seattle",
    photo: 7,
    summary: "A used bookstore with resident cats, perfect for a softer Seattle evening between bigger outdoor days.",
    vibe: "Shelves, cats, quiet browsing, Capitol Hill side quest, and wholesome offbeat-city energy.",
    logistics: [
      "Check current hours before going.",
      "Pair with Capitol Hill dinner, coffee, or Elliott Bay Book Company.",
      "Best when you want a low-cost plan that still feels memorable."
    ],
    photoTips: [
      "Respect the cats and staff; no flash.",
      "Book stacks and window light are the shot.",
      "This is more candid/story than polished landscape."
    ],
    source: "https://www.twicesoldtales.info/"
  },
  {
    id: "mount-si",
    title: "Mount Si",
    category: "hike",
    image: images.seattle,
    area: "North Bend",
    time: "full-day",
    transport: "car",
    budget: "$",
    difficulty: "hard",
    months: "May - July",
    distance: "About 8 mi round trip",
    gain: "About 3,100-3,500 ft",
    drive: "45-60 min from Seattle",
    photo: 7,
    summary: "The classic Seattle conditioning hike: not the prettiest mile-for-mile, but a rite of passage.",
    vibe: "Steady climb, sweaty switchbacks, summit rocks, and a strong post-hike meal excuse.",
    logistics: [
      "Start early because this is popular and exposed near the top.",
      "Bring more water than you think; the climb is sustained.",
      "Skip the Haystack scramble unless you are genuinely prepared."
    ],
    photoTips: [
      "Views near the top are better than most forest sections.",
      "Summit snack photos beat trail photos here.",
      "Clear days give the best reward."
    ],
    source: "https://www.wta.org/go-hiking/hikes/mount-si"
  },
  {
    id: "mailbox",
    title: "Mailbox Peak",
    category: "hike",
    image: images.seattle,
    area: "North Bend",
    time: "full-day",
    transport: "car",
    budget: "$",
    difficulty: "hard",
    months: "June - July",
    distance: "About 9-10 mi via new trail",
    gain: "About 4,000 ft",
    drive: "45-60 min from Seattle",
    photo: 8,
    summary: "A brutal local benchmark hike with a literal mailbox at the summit.",
    vibe: "Leg day disguised as a hike, forest grind, steep finish, and a ridiculous summit prop.",
    logistics: [
      "Take the new trail unless you know exactly what you are signing up for.",
      "Bring poles for the descent if your knees complain.",
      "This is not a casual first hike; build up with Rattlesnake, Si, and Poo Poo first."
    ],
    photoTips: [
      "The mailbox summit shot is mandatory.",
      "Use the sign/box as scale against the valley.",
      "Clouds can ruin views, so watch forecast."
    ],
    source: "https://www.wta.org/go-hiking/hikes/mailbox-peak"
  },
  {
    id: "wallace",
    title: "Wallace Falls",
    category: "hike",
    image: images.multnomah,
    area: "Gold Bar",
    time: "half-day",
    transport: "car",
    budget: "$",
    difficulty: "moderate",
    months: "May - July",
    distance: "About 5.6 mi to upper falls",
    gain: "About 1,300 ft",
    drive: "1.2-1.5 hr from Seattle",
    photo: 8,
    summary: "A reliable waterfall hike with multiple viewpoints and enough effort to feel earned.",
    vibe: "River forest, waterfall viewpoints, moss, and a good option when alpine trails are still snowy.",
    logistics: [
      "Discover Pass is typically needed for state park parking.",
      "The middle falls viewpoint is the best effort-to-payoff stop.",
      "Go early; this is a popular beginner-to-moderate weekend hike."
    ],
    photoTips: [
      "Overcast light is ideal.",
      "Middle Falls gives the cleanest composition.",
      "Use a railing-safe angle; do not climb for the shot."
    ],
    source: "https://parks.wa.gov/find-parks/state-parks/wallace-falls-state-park"
  },
  {
    id: "heybrook",
    title: "Heybrook Lookout",
    category: "hike",
    image: images.rainier,
    area: "Stevens Pass corridor",
    time: "half-day",
    transport: "car",
    budget: "$",
    difficulty: "moderate",
    months: "May - July",
    distance: "About 2.6 mi round trip",
    gain: "About 850-900 ft",
    drive: "1.2-1.5 hr from Seattle",
    photo: 8,
    summary: "Short, steep, and satisfying: a fire lookout climb with big mountain views for a modest time investment.",
    vibe: "Forest push, wooden tower, breezy platform, and quick-hit Cascades payoff.",
    logistics: [
      "The trail is short but climbs immediately.",
      "The lookout stairs can feel exposed if heights bother you.",
      "Pair with Index, Wallace Falls, or a Stevens Pass corridor drive."
    ],
    photoTips: [
      "Shoot from below the tower for scale.",
      "Platform views work best on clear mornings.",
      "A friend-on-stairs shot gives depth."
    ],
    source: "https://www.wta.org/go-hiking/hikes/heybrook-lookout"
  },
  {
    id: "dirty-harry",
    title: "Dirty Harry's Balcony",
    category: "hike",
    image: images.seattle,
    area: "I-90 / Snoqualmie Pass",
    time: "half-day",
    transport: "car",
    budget: "$",
    difficulty: "moderate",
    months: "May - July",
    distance: "About 4-5 mi round trip",
    gain: "About 1,300-1,600 ft",
    drive: "45-60 min from Seattle",
    photo: 7,
    summary: "A less-obvious I-90 viewpoint hike with a rocky overlook and strong valley/mountain payoff.",
    vibe: "Forest road remnants, steady climb, rocky balcony, and fewer first-timer crowds than Rattlesnake.",
    logistics: [
      "Navigation can feel less obvious than Rattlesnake; download the route.",
      "Good shoulder-season hike when higher trails are still questionable.",
      "Pair with Snoqualmie Pass food or a second short waterfall stop."
    ],
    photoTips: [
      "Use the rocky overlook as foreground.",
      "Cloud gaps over the I-90 peaks make dramatic shots.",
      "Wide framing beats tight portraits here."
    ],
    source: "https://www.wta.org/go-hiking/hikes/dirty-harrys-balcony"
  },
  {
    id: "franklin",
    title: "Franklin Falls",
    category: "hike",
    image: images.multnomah,
    area: "Snoqualmie Pass",
    time: "half-day",
    transport: "car",
    budget: "$",
    difficulty: "easy",
    months: "May - July",
    distance: "About 2 mi round trip",
    gain: "About 250 ft",
    drive: "1 hr from Seattle",
    photo: 7,
    summary: "Short waterfall payoff near Snoqualmie Pass, useful for a light day or a rainy backup plan.",
    vibe: "Forest walk, cool air, waterfall mist, and minimal suffering.",
    logistics: [
      "Parking can be messy on peak weekends.",
      "Trail and access vary seasonally; check current reports.",
      "Pair with Snoqualmie Pass, Twin Falls, or North Bend."
    ],
    photoTips: [
      "Bring a lens cloth because mist is constant near the falls.",
      "A person near the base gives scale.",
      "Avoid standing where rock is slick."
    ],
    source: "https://www.wta.org/go-hiking/hikes/franklin-falls"
  },
  {
    id: "goat-lake",
    title: "Goat Lake",
    category: "hike",
    image: images.colchuck,
    area: "Mountain Loop Highway",
    time: "full-day",
    transport: "car",
    budget: "$",
    difficulty: "moderate",
    months: "June - July",
    distance: "About 10 mi round trip",
    gain: "About 1,400 ft",
    drive: "2 hr from Seattle",
    photo: 8,
    summary: "A longer forest-and-lake day with backpacking energy but day-hike logistics.",
    vibe: "River forest, old mining-road traces, big lake basin, and a calmer alternative to the most viral alpine hikes.",
    logistics: [
      "Longer distance makes it feel bigger than the elevation suggests.",
      "A Northwest Forest Pass is commonly needed.",
      "Start early and bring enough food; this is not a tiny stroll."
    ],
    photoTips: [
      "Lake-shore rocks create good foreground.",
      "Cloudy reflections can be pretty here.",
      "Shoot the river sections too; the approach is part of the appeal."
    ],
    source: "https://www.wta.org/go-hiking/hikes/goat-lake"
  },
  {
    id: "storm-king",
    title: "Mount Storm King + Lake Crescent",
    category: "hike",
    image: images.hoh,
    area: "Olympic National Park",
    time: "weekend",
    transport: "car ferry",
    budget: "$$",
    difficulty: "hard",
    months: "May - July",
    distance: "About 4 mi round trip",
    gain: "About 1,700-2,000 ft",
    drive: "3-4 hr from Seattle with ferry/route",
    photo: 10,
    summary: "A short, steep Olympic climb with one of the most dramatic Lake Crescent views.",
    vibe: "Blue lake, steep forest, rope-assisted upper section, and a viewpoint that looks edited in real life.",
    logistics: [
      "This is steep and exposed near the unofficial upper viewpoint; turn around if it feels sketchy.",
      "Combine with Marymere Falls and Lake Crescent lodge area.",
      "Best as part of an Olympic overnight, not an isolated day."
    ],
    photoTips: [
      "Lake Crescent from above is the shot.",
      "Use a wide angle and keep people away from exposed edges.",
      "Clear weather matters a lot here."
    ],
    source: "https://www.nps.gov/places/000/storm-king-trailhead.htm"
  },
  {
    id: "north-cascades",
    title: "North Cascades + Diablo Lake",
    category: "roadtrip",
    image: images.colchuck,
    area: "North Cascades Highway",
    time: "weekend",
    transport: "car",
    budget: "$$",
    difficulty: "moderate",
    months: "July, road status dependent",
    distance: "Viewpoints + optional hikes",
    gain: "Varies",
    drive: "2.5-3.5 hr from Seattle",
    photo: 10,
    summary: "Electric-blue lake viewpoints and jagged peaks, with 2026 access status worth checking before you commit.",
    vibe: "Remote-feeling alpine highway, turquoise Diablo Lake, huge peaks, and less city energy than the I-90 hikes.",
    logistics: [
      "Check WSDOT SR 20 status before planning because North Cascades access can change.",
      "Ross Lake, Diablo Lake overlook, Blue Lake, and Maple Pass are common anchors when open.",
      "Pack food and gas earlier than you think."
    ],
    photoTips: [
      "Diablo Lake overlook is the easiest high-payoff shot.",
      "Midday can actually help the lake color.",
      "Use people as scale against the huge landscape."
    ],
    source: "https://wsdot.wa.gov/construction-planning/search-projects/sr-20-north-cascades-highway-emergency-repairs"
  }
];

const weekends = [
  {
    title: "Classic Seattle Starter",
    text: "Kerry Park sunset, Pike Place food crawl, Lake Union paddle, Gas Works golden hour, Ballard Farmers Market, Ballard Locks, and Golden Gardens."
  },
  {
    title: "Snoqualmie / North Bend",
    text: "Rattlesnake Ledge, Snoqualmie Falls, Mount Si or Lake 22 if you want more effort, then North Bend food after."
  },
  {
    title: "Leavenworth Alpine Weekend",
    text: "Drive Friday, hike Colchuck or Icicle Gorge Saturday, float or wander downtown Sunday, then return before late traffic."
  },
  {
    title: "Olympic Peninsula Loop",
    text: "Port Angeles, Lake Crescent, Storm King or Marymere, Hoh Rain Forest, Rialto/Ruby sunset, and ferry timing on the return."
  },
  {
    title: "Rainier Day",
    text: "Leave before sunrise, Paradise and Myrtle Falls first, Skyline sections if snow allows, then a low-effort dinner on the way back."
  },
  {
    title: "Oregon Waterfall Weekend",
    text: "Portland base, Multnomah-Wahkeena loop, Columbia Gorge stops, or Silver Falls Trail of Ten Falls as the waterfall-heavy day."
  },
  {
    title: "Adrenaline Weekend",
    text: "Skydive Snohomish or paragliding, then keep the rest gentle: beach sunset, Smith Tower, museums, or Lake Union."
  },
  {
    title: "Banff Future Trip",
    text: "Fly to Calgary, rent a car, reserve shuttles, base in Banff/Canmore, then hit Moraine, Louise, Peyto, Yoho, and Icefields Parkway."
  }
];

const savedKey = "seattle-summer-saved";
const visitedKey = "seattle-summer-visited";
let saved = new Set(JSON.parse(localStorage.getItem(savedKey) || "[]"));
let visited = new Set(JSON.parse(localStorage.getItem(visitedKey) || "[]"));
let sortMode = "fit";

const grid = document.querySelector("#placeGrid");
const resultCount = document.querySelector("#resultCount");
const filters = {
  search: document.querySelector("#searchInput"),
  time: document.querySelector("#timeFilter"),
  category: document.querySelector("#categoryFilter"),
  transport: document.querySelector("#transportFilter"),
  difficulty: document.querySelector("#difficultyFilter"),
  budget: document.querySelector("#budgetFilter")
};

function placeText(place) {
  return [
    place.title,
    place.area,
    place.summary,
    place.vibe,
    place.months,
    place.logistics.join(" "),
    place.photoTips.join(" ")
  ].join(" ").toLowerCase();
}

function matches(place) {
  const q = filters.search.value.trim().toLowerCase();
  const transportValues = place.transport.split(" ");
  return (!q || placeText(place).includes(q)) &&
    (filters.time.value === "all" || place.time === filters.time.value) &&
    (filters.category.value === "all" || place.category === filters.category.value) &&
    (filters.transport.value === "all" || transportValues.includes(filters.transport.value)) &&
    (filters.difficulty.value === "all" || place.difficulty === filters.difficulty.value) &&
    (filters.budget.value === "all" || place.budget === filters.budget.value);
}

function driveMinutes(place) {
  if (place.drive.includes("In Seattle")) return 0;
  const number = Number((place.drive.match(/(\d+(\.\d+)?)/) || [99])[0]);
  return number * 60;
}

function filteredPlaces() {
  const items = places.filter(matches);
  const sorters = {
    fit: (a, b) => b.photo - a.photo || driveMinutes(a) - driveMinutes(b),
    photo: (a, b) => b.photo - a.photo || a.title.localeCompare(b.title),
    near: (a, b) => driveMinutes(a) - driveMinutes(b) || b.photo - a.photo
  };
  return items.sort(sorters[sortMode]);
}

function chip(text) {
  return `<span class="chip">${text}</span>`;
}

function renderPlaces() {
  const items = filteredPlaces();
  resultCount.textContent = `${items.length} places match`;

  if (!items.length) {
    grid.innerHTML = `<div class="empty"><strong>No exact matches.</strong><br />Try a wider time window, transport mode, or search term.</div>`;
    return;
  }

  grid.innerHTML = items.map((place) => `
    <article class="place-card">
      <img src="${place.image || images.fallback}" alt="${place.title}" loading="lazy" />
      <div class="place-body">
        <div class="place-title-row">
          <h3>${place.title}</h3>
          <span class="score" title="Photo payoff">${place.photo}</span>
        </div>
        <p>${place.summary}</p>
        <div class="meta-line">
          ${chip(place.time.replace("-", " "))}
          ${chip(place.transport.replace(" ", " + "))}
          ${chip(place.budget)}
          ${chip(place.difficulty)}
        </div>
        <div class="actions">
          <button class="primary" type="button" data-detail="${place.id}">Open details</button>
          <button class="icon-btn ${saved.has(place.id) ? "saved" : ""}" type="button" data-save="${place.id}">Save</button>
          <button class="icon-btn ${visited.has(place.id) ? "saved" : ""}" type="button" data-visit="${place.id}">Done</button>
        </div>
      </div>
    </article>
  `).join("");
}

function renderWeekends() {
  document.querySelector("#weekendGrid").innerHTML = weekends.map((item) => `
    <article class="weekend">
      <h3>${item.title}</h3>
      <p>${item.text}</p>
    </article>
  `).join("");
}

function openDetails(id) {
  const place = places.find((item) => item.id === id);
  const dialog = document.querySelector("#detailDialog");
  const content = document.querySelector("#dialogContent");
  content.innerHTML = `
    <section class="detail-hero" style="background-image: linear-gradient(180deg, rgba(5, 13, 13, 0.1), rgba(5, 13, 13, 0.78)), url('${place.image || images.fallback}')">
      <p class="eyebrow">${place.area}</p>
      <h2>${place.title}</h2>
    </section>
    <section class="detail-body">
      <div class="detail-grid">
        <div class="fact"><span>Best window</span><strong>${place.months}</strong></div>
        <div class="fact"><span>Time block</span><strong>${place.time.replace("-", " ")}</strong></div>
        <div class="fact"><span>Transit</span><strong>${place.transport.replace(" ", " + ")}</strong></div>
        <div class="fact"><span>Budget</span><strong>${place.budget}</strong></div>
        <div class="fact"><span>Distance</span><strong>${place.distance}</strong></div>
        <div class="fact"><span>Elevation</span><strong>${place.gain}</strong></div>
        <div class="fact"><span>From Seattle</span><strong>${place.drive}</strong></div>
        <div class="fact"><span>Difficulty</span><strong>${place.difficulty}</strong></div>
      </div>
      <div class="detail-columns">
        <div class="detail-section">
          <h3>What it feels like</h3>
          <p>${place.vibe}</p>
        </div>
        <div class="detail-section">
          <h3>Logistics</h3>
          <ul>${place.logistics.map((item) => `<li>${item}</li>`).join("")}</ul>
        </div>
        <div class="detail-section">
          <h3>Photo strategy</h3>
          <ul>${place.photoTips.map((item) => `<li>${item}</li>`).join("")}</ul>
        </div>
        <div class="detail-section">
          <h3>Why it belongs</h3>
          <p>${place.summary}</p>
        </div>
      </div>
      <p class="source-line">Planning source: <a href="${place.source}" target="_blank" rel="noreferrer">${place.source}</a></p>
    </section>
  `;
  dialog.showModal();
}

function persist() {
  localStorage.setItem(savedKey, JSON.stringify([...saved]));
  localStorage.setItem(visitedKey, JSON.stringify([...visited]));
}

Object.values(filters).forEach((input) => input.addEventListener("input", renderPlaces));

document.addEventListener("click", (event) => {
  const detail = event.target.closest("[data-detail]");
  const save = event.target.closest("[data-save]");
  const visit = event.target.closest("[data-visit]");
  const sort = event.target.closest("[data-sort]");

  if (detail) openDetails(detail.dataset.detail);
  if (save) {
    saved.has(save.dataset.save) ? saved.delete(save.dataset.save) : saved.add(save.dataset.save);
    persist();
    renderPlaces();
  }
  if (visit) {
    visited.has(visit.dataset.visit) ? visited.delete(visit.dataset.visit) : visited.add(visit.dataset.visit);
    persist();
    renderPlaces();
  }
  if (sort) {
    sortMode = sort.dataset.sort;
    document.querySelectorAll("[data-sort]").forEach((button) => button.classList.toggle("active", button === sort));
    renderPlaces();
  }
});

document.querySelector("#closeDialog").addEventListener("click", () => {
  document.querySelector("#detailDialog").close();
});

renderPlaces();
renderWeekends();
