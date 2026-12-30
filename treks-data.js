(function () {
  window.PhilmontApp = window.PhilmontApp || {};

  window.PhilmontApp.TREK_CONTEXT = {
    topPicksRequired: 4,
    excursionLength: "9-Day Excursion",
    allowedRange: "9-1 through 9-8",
    allowedDifficulties: ["C", "R"],
    guidance: [
      "Focus on 9-day itineraries 9-1 through 9-8 (Challenging or Rugged difficulty only).",
      "Look at activities and program highlights first to narrow down your choices.",
      "Second, compare campsites, daily hiking distances, climbing, and camp elevations.",
      "Skip Strenuous (9-9, 9-10) and Super Strenuous (9-11, 9-12) treks unless your crew wants maximum hiking.",
      "Share your ranked Top 4 treks with your crew advisor."
    ]
  };

  window.PhilmontApp.TREKS = [
    {
      id: "9-1",
      title: "Trek 9-1",
      subtitle: "Baldy Summit & Burro Packing",
      difficulty: "C",
      difficultyLabel: "Challenging",
      miles: 37,
      region: "North Country",
      updatedFrom: "Updated from 2026 9-3",
      minElev: 6968,
      maxElev: 10820,
      highestPoint: "Baldy Mountain (12,441 ft)",
      highestPointFeet: 12441,
      campsSummary: {
        staffed: 4,
        trail: 2,
        dry: 1,
        layover: 1,
        dryNote: "Black Horse Mine (Days 6 & 7)",
        showersCount: 1,
        showerCamps: ["Indian Writings"]
      },
      flags: {
        burroMandatory: true,
        horseRide: false,
        mountainBiking: false,
        burnScar: false,
        valleVidal: false,
        fishing: false,
        hasChuckwagon: false,
        hasAbreuDinner: false
      },
      conservation: {
        day: 3,
        location: "Sioux",
        time: "2:00 PM",
        project: "New Trail Construction"
      },
      trailheads: {
        start: "Six Mile Gate Trailhead",
        end: "Maxwell Trailhead",
        sectionalMaps: "North"
      },
      overview:
        "Traverse Philmont's North Country with maximum program time and the shortest total mileage of the 9-day treks. Explore dinosaurs and ancient Puebloan petroglyphs, pack a real burro for three days, learn logging and fur trading, and summit Philmont's highest peak—Baldy Mountain.",
      highlights: [
        "Baldy Mountain (12,441 ft) — highest peak on Philmont",
        "Mandatory 3-day burro packing (Ponil → Miranda)",
        "T-Rex Track, petroglyphs & Puebloan archaeology (Indian Writings)",
        "Spar pole climbing & logging campfire (Pueblano)",
        "Challenge course (Head of Dean) & muzzleloaders/tomahawks (Miranda)",
        "Black Horse Mine & Baldy Mining District history"
      ],
      watchOuts: [
        "Mandatory Burro Packing: If assigned 9-1, your crew MUST take the burro (Days 4–6). Do not choose if anyone has burro allergies or strongly opposes hiking with one.",
        "Dry camp for 2 nights at Black Horse Mine (water carried from Black Horse Creek / Baldy Town).",
        "No Chuckwagon Dinner on this itinerary (Western Lore/Cantina is a passthrough at Ponil)."
      ],
      featureTags: ["baldy", "burro", "archaeology", "logging", "muzzleloader", "challenge", "layover"],
      elevationPoints: [6968, 7200, 7700, 8100, 8700, 10820, 12441, 8800, 7400],
      elevationLabels: ["D1", "D2", "D3", "D4", "D5", "D6", "D7*", "D8", "D9"],
      days: [
        { day: 1, camp: "Camping HQ", isStaffed: false, isDry: false, hasShowers: false, miles: 0, gain: 0, loss: 0, foodPickup: "", programs: "Opening Campfire" },
        { day: 2, camp: "INDIAN WRITINGS", isStaffed: true, isDry: false, hasShowers: true, miles: 3.8, gain: 1480, loss: 1240, foodPickup: "Camping HQ", programs: "Ranger Training; T-Rex Track; Ancestral Puebloan Archaeology Program (petroglyphs, dig site, atlatl)" },
        { day: 3, camp: "Sioux", isStaffed: false, isDry: false, hasShowers: false, miles: 6.9, gain: 8050, loss: 7550, foodPickup: "", programs: "Hart Peak; Passthrough Philturn Five Points Camp Program & Cantina @ Ponil; Trail Construction Project; Trail Camp" },
        { day: 4, camp: "PUEBLANO", isStaffed: true, isDry: false, hasShowers: false, miles: 7.2, gain: 3530, loss: 2800, foodPickup: "Ponil", programs: "Burro Pick Up & Packing Demo @ Ponil Burro Pens; Continental Tie & Lumber Company Program (spar pole climbing, crosscut), Campfire Show" },
        { day: 5, camp: "HEAD OF DEAN", isStaffed: true, isDry: false, hasShowers: false, miles: 2.1, gain: 1480, loss: 800, foodPickup: "", programs: "Challenge Course Program (initiative games & low challenge course)" },
        { day: 6, camp: "Black Horse Mine", isStaffed: false, isDry: true, hasShowers: false, miles: 6.5, gain: 9950, loss: 7890, foodPickup: "", programs: "Burro Drop off @ Miranda Burro Pens; Black Horse Mine; Baldy Hike Prep; Dry Camp (Water @ Black Horse Creek)" },
        { day: 7, camp: "Black Horse Mine (Layover)", isStaffed: false, isDry: true, hasShowers: false, miles: 6.2, milesOptional: true, gain: 4030, loss: 4030, foodPickup: "Baldy Town", programs: "Baldy Mountain (12,441 ft); Passthrough Claude Mining & Milling Program @ French Henry (optional); Passthrough Historic Baldy Mining District @ Baldy Town; Dry Camp (Water @ Baldy Town)" },
        { day: 8, camp: "MIRANDA", isStaffed: true, isDry: false, hasShowers: false, miles: 2.6, gain: 430, loss: 2310, foodPickup: "", programs: "Bent, St. Vrain & Company Fur Trading Program (muzzleloader shooting & tomahawk throwing)" },
        { day: 9, camp: "Camping HQ", isStaffed: false, isDry: false, hasShowers: false, miles: 1.7, gain: 70, loss: 630, foodPickup: "", programs: "Hike to Maxwell Trailhead; Closing Campfire" }
      ]
    },
    {
      id: "9-2",
      title: "Trek 9-2",
      subtitle: "South Country Feasts & Homesteads",
      difficulty: "C",
      difficultyLabel: "Challenging",
      miles: 41,
      region: "South Country",
      updatedFrom: "Updated from 2026 9-2",
      minElev: 6729,
      maxElev: 9343,
      highestPoint: "Trail Peak (10,250 ft, optional)",
      highestPointFeet: 10250,
      campsSummary: {
        staffed: 3,
        trail: 4,
        dry: 1,
        layover: 0,
        dryNote: "Magpie (Day 2)",
        showersCount: 1,
        showerCamps: ["Beaubien"]
      },
      flags: {
        burroMandatory: false,
        horseRide: false,
        mountainBiking: false,
        burnScar: false,
        valleVidal: false,
        fishing: true,
        hasChuckwagon: true,
        hasAbreuDinner: true
      },
      conservation: {
        day: 8,
        location: "Abreu",
        time: "10:30 AM",
        project: "Forest thinning (Fuels Reduction)"
      },
      trailheads: {
        start: "Hike out from Camping HQ",
        end: "Rayado Trailhead",
        sectionalMaps: "South"
      },
      overview:
        "A program-focused South Country trek through scenic meadows, riverways, and mesas with shorter hiking days. Standout evening feasts—both the Beaubien Chuckwagon Dinner AND the Abreu Family Dinner—plus challenge courses, homesteading, and optional Trail Peak and Lookout Peak hikes.",
      highlights: [
        "BOTH Chuckwagon Dinner (Beaubien) & Abreu Family Dinner",
        "High Ropes/Climbing Wall (RMSC COPE) & Challenge Course (Urraca)",
        "Abreu Family Homestead (adobe bricks, goats, chickens, fiber arts)",
        "3 campfire shows (Urraca, Crater Lake, Beaubien)",
        "Optional B-24 Crash Site / Trail Peak & Lookout Peak hikes",
        "Kit Carson Museum & Rayado Rancho (Day 9)"
      ],
      watchOuts: [
        "No major 11,000+ ft peaks required—ideal if you prefer scenic valleys and program time over extreme climbs.",
        "New Mexico Fishing License required if bringing personal gear for self-guided fishing.",
        "No shooting/range sports or mine tours on this itinerary."
      ],
      featureTags: ["chuckwagon", "homestead", "challenge", "fishing"],
      elevationPoints: [6729, 7300, 7900, 8600, 9343, 8400, 7000, 6800, 6729],
      elevationLabels: ["D1", "D2", "D3", "D4", "D5", "D6", "D7", "D8", "D9"],
      days: [
        { day: 1, camp: "Camping HQ", isStaffed: false, isDry: false, hasShowers: false, miles: 0, gain: 0, loss: 0, foodPickup: "", programs: "Opening Campfire" },
        { day: 2, camp: "Magpie", isStaffed: false, isDry: true, hasShowers: false, miles: 4.4, gain: 930, loss: 230, foodPickup: "Camping HQ", programs: "Ranger Training; High Ropes/Climbing Wall @ RMSC COPE Course; Dry Camp (Water @ Urraca Creek or Camping Headquarters)" },
        { day: 3, camp: "URRACA", isStaffed: true, isDry: false, hasShowers: false, miles: 1.9, gain: 1140, loss: 550, foodPickup: "", programs: "Challenge Course Program; Campfire Show" },
        { day: 4, camp: "Bear Caves", isStaffed: false, isDry: false, hasShowers: false, miles: 7.9, gain: 3810, loss: 3380, foodPickup: "", programs: "Inspiration Point; Stone Wall Pass; Campfire Show @ Crater Lake; Trail Camp" },
        { day: 5, camp: "BEAUBIEN", isStaffed: true, isDry: false, hasShowers: true, miles: 8.5, milesOptional: true, gain: 4110, loss: 3220, foodPickup: "", programs: "Trail Peak (optional); High Mountain Ranching; Chuckwagon Dinner; Campfire Show" },
        { day: 6, camp: "Fish Camp", isStaffed: false, isDry: false, hasShowers: false, miles: 4.2, gain: 1750, loss: 2380, foodPickup: "Phillips Junction", programs: "Passthrough Commissary & Trading Post @ Phillips Junction; Trail Camp (no services)" },
        { day: 7, camp: "ABREU", isStaffed: true, isDry: false, hasShowers: false, miles: 7.9, milesOptional: true, gain: 5480, loss: 6970, foodPickup: "", programs: "Lookout Peak (optional); Abreu Family Homestead Program; Cantina; Abreu Family Dinner" },
        { day: 8, camp: "Olympia", isStaffed: false, isDry: false, hasShowers: false, miles: 3.3, gain: 110, loss: 600, foodPickup: "", programs: "Forest Fuels Reduction Project @ Abreu; Trail Camp" },
        { day: 9, camp: "Camping HQ", isStaffed: false, isDry: false, hasShowers: false, miles: 2.6, gain: 300, loss: 520, foodPickup: "", programs: "Rayado Rancho Program; Kit Carson Museum; Hike to Rayado Trailhead; Closing Campfire" }
      ]
    },
    {
      id: "9-3",
      title: "Trek 9-3",
      subtitle: "Mt. Phillips Campout & All-Around Adventure",
      difficulty: "R",
      difficultyLabel: "Rugged",
      miles: 47,
      region: "South Country",
      updatedFrom: "Updated from 2026 9-1",
      minElev: 7214,
      maxElev: 11706,
      highestPoint: "Mount Phillips (11,736 ft)",
      highestPointFeet: 11736,
      campsSummary: {
        staffed: 4,
        trail: 3,
        dry: 1,
        layover: 0,
        dryNote: "Mount Phillips (Day 6)",
        showersCount: 2,
        showerCamps: ["Beaubien", "Miners Park"]
      },
      flags: {
        burroMandatory: false,
        horseRide: false,
        mountainBiking: false,
        burnScar: false,
        valleVidal: false,
        fishing: true,
        hasChuckwagon: true,
        hasAbreuDinner: false
      },
      conservation: {
        day: 3,
        location: "Abreu",
        time: "7:30 AM",
        project: "Forest thinning (Fuels Reduction)"
      },
      trailheads: {
        start: "Rayado Trailhead",
        end: "Lovers Leap Trailhead",
        sectionalMaps: "North, South"
      },
      overview:
        "A classic, well-rounded South Country expedition combining rock climbing, high ropes, frontier living history, and a Chuckwagon Dinner with an unforgettable night camping high atop Mount Phillips (11,706 ft) followed by Comanche Peak and Big Red.",
      highlights: [
        "Camp overnight atop Mount Phillips (11,706 ft) + Comanche Peak & Big Red",
        "Rock climbing, bouldering & crate stacking (Miners Park)",
        "High Ropes / Climbing Tower at RMSC COPE Course (Day 9)",
        "Beaubien Chuckwagon Dinner & Abreu Family Homestead",
        "Black Mountain Encampment (muzzleloaders, blacksmithing, Colfax County War)",
        "2 camps with potential showers (Beaubien & Miners Park)"
      ],
      watchOuts: [
        "Dry camp high atop Mount Phillips (11,706 ft) — pack enough water from Clear Creek and be ready for cold/windy high-altitude temps.",
        "New Mexico Fishing License required for self-guided fishing.",
        "Day 7 has a big descent (-5,300 ft) from Mount Phillips down to Black Mountain."
      ],
      featureTags: ["mt-phillips", "climbing", "chuckwagon", "homestead", "muzzleloader", "fishing"],
      elevationPoints: [7214, 7250, 8100, 9300, 9900, 11706, 8900, 8200, 7400],
      elevationLabels: ["D1", "D2", "D3", "D4", "D5", "D6", "D7", "D8", "D9"],
      days: [
        { day: 1, camp: "Camping HQ", isStaffed: false, isDry: false, hasShowers: false, miles: 0, gain: 0, loss: 0, foodPickup: "", programs: "Opening Campfire" },
        { day: 2, camp: "ABREU", isStaffed: true, isDry: false, hasShowers: false, miles: 5.8, gain: 1180, loss: 480, foodPickup: "Camping HQ", programs: "Ranger Training; Passthrough Rayado Rancho Program @ Rayado; Abreu Family Homestead Program; Cantina" },
        { day: 3, camp: "Lower Bonito", isStaffed: false, isDry: false, hasShowers: false, miles: 4.7, gain: 3080, loss: 1310, foodPickup: "", programs: "Forest Fuels Reduction Project @ Abreu; Trail Camp" },
        { day: 4, camp: "BEAUBIEN", isStaffed: true, isDry: false, hasShowers: true, miles: 4.6, gain: 2110, loss: 1750, foodPickup: "", programs: "High Mountain Ranching Program; Chuckwagon Dinner; Campfire Show" },
        { day: 5, camp: "Wild Horse", isStaffed: false, isDry: false, hasShowers: false, miles: 6.7, gain: 3330, loss: 2240, foodPickup: "Phillips Junction", programs: "Passthrough Commissary & Trading Post @ Phillips Junction; Trail Camp" },
        { day: 6, camp: "Mount Phillips", isStaffed: false, isDry: true, hasShowers: false, miles: 7.3, gain: 3870, loss: 2590, foodPickup: "", programs: "Passthrough Taos Trappers Program @ Clear Creek; Mount Phillips (11,736 ft); Dry Camp (water @ Clear Creek)" },
        { day: 7, camp: "BLACK MOUNTAIN", isStaffed: true, isDry: false, hasShowers: false, miles: 7.0, milesOptional: true, gain: 2700, loss: 5300, foodPickup: "", programs: "Comanche Peak; Big Red; Bonito Peak OR Comanche Pass; Black Mountain Encampment Program (muzzleloader, blacksmithing, Colfax County War)" },
        { day: 8, camp: "MINERS PARK", isStaffed: true, isDry: false, hasShowers: true, miles: 5.1, gain: 2400, loss: 3480, foodPickup: "", programs: "Rock Climbing Program Miners Park (climbing, bouldering gym, crate stacking)" },
        { day: 9, camp: "Camping HQ", isStaffed: false, isDry: false, hasShowers: false, miles: 5.5, gain: 1300, loss: 2200, foodPickup: "", programs: "Lovers Leap; High Ropes/Climbing Tower @ RMSC COPE Course; Hike to Lovers Leap Trailhead; Closing Campfire" }
      ]
    },
    {
      id: "9-4",
      title: "Trek 9-4",
      subtitle: "Valle Vidal, Horses, Mountain Bikes & Stars",
      difficulty: "R",
      difficultyLabel: "Rugged",
      miles: 52,
      region: "North Country & Valle Vidal",
      updatedFrom: "New itinerary for 2027",
      minElev: 7221,
      maxElev: 8126,
      highestPoint: "Dean Skyline / Valle Vidal (~8,126 ft camps)",
      highestPointFeet: 8126,
      campsSummary: {
        staffed: 4,
        trail: 3,
        dry: 1,
        layover: 0,
        dryNote: "Seally Canyon (Day 7)",
        showersCount: 0,
        showerCamps: []
      },
      flags: {
        burroMandatory: false,
        horseRide: true,
        mountainBiking: true,
        burnScar: true,
        valleVidal: true,
        fishing: false,
        hasChuckwagon: false,
        hasAbreuDinner: false
      },
      conservation: {
        day: 5,
        location: "Sioux",
        time: "7:30 AM",
        project: "New Trail Construction"
      },
      trailheads: {
        start: "Nine Mile Trailhead",
        end: "Six Mile Gate Trailhead",
        sectionalMaps: "North, South"
      },
      overview:
        "Brand-new for 2027! Venture into Philmont's rugged north and across the boundary into the wide-open Valle Vidal for unique bucket-list programs you won't find on any other 9-day C/R trek: horseback riding, mountain biking, dark-sky astronomy, rock climbing, and historic railroading.",
      highlights: [
        "ONLY 9-day C/R trek with Horseback Riding (Ponil)",
        "ONLY 9-day trek with Backcountry Mountain Biking (Whiteman Vega passthrough)",
        "Dark-Sky Astronomy & Space Science (Ring Place)",
        "Rock Climbing (Dean Cow) & Challenge Course (Dan Beard)",
        "Cimarron & Northwestern Railway & pump car ride (Metcalf Station)",
        "52 miles (meets 50-Miler distance) in pristine Valle Vidal"
      ],
      watchOuts: [
        "Crosses the 2018 Ute Park Fire burn recovery area — expect sun exposure, weather hazards, and early morning starts.",
        "Horse rides require Logistics reservation and have strict height/weight limits (e.g., max 210 lbs at 73\"+).",
        "No shower camps listed on this itinerary; Mountain Biking (Day 7) and Indian Writings (Day 9) are passthroughs.",
        "No Chuckwagon Dinner or major high-country peaks (Baldy / Mt. Phillips)."
      ],
      featureTags: ["valle-vidal", "horses", "bikes", "astronomy", "railroad", "climbing", "challenge"],
      elevationPoints: [7221, 7450, 7950, 7500, 7900, 8126, 8000, 7550, 7221],
      elevationLabels: ["D1", "D2", "D3", "D4", "D5", "D6", "D7", "D8", "D9"],
      days: [
        { day: 1, camp: "Camping HQ", isStaffed: false, isDry: false, hasShowers: false, miles: 0, gain: 0, loss: 0, foodPickup: "", programs: "Opening Campfire" },
        { day: 2, camp: "DEAN COW", isStaffed: true, isDry: false, hasShowers: false, miles: 5.0, gain: 2970, loss: 2660, foodPickup: "Camping HQ", programs: "Ranger Training; Rock Climbing Program" },
        { day: 3, camp: "New Dean", isStaffed: false, isDry: false, hasShowers: false, miles: 3.9, milesOptional: true, gain: 1630, loss: 1120, foodPickup: "", programs: "Black Jack's Hideout; Trail Camp" },
        { day: 4, camp: "Sioux", isStaffed: true, isDry: false, hasShowers: false, miles: 5.0, milesOptional: true, gain: 2040, loss: 2460, foodPickup: "Ponil", programs: "Horse Ride; Passthrough Philturn Five Points Camp Program & Cantina @ Ponil; Trail Camp" },
        { day: 5, camp: "DAN BEARD", isStaffed: true, isDry: false, hasShowers: false, miles: 7.2, gain: 8770, loss: 8260, foodPickup: "", programs: "Trail Construction Project @ Sioux; Challenge Course Program" },
        { day: 6, camp: "RING PLACE", isStaffed: true, isDry: false, hasShowers: false, miles: 7.8, gain: 910, loss: 700, foodPickup: "Ring Place", programs: "Astronomy & Space Science Program" },
        { day: 7, camp: "Seally Canyon", isStaffed: false, isDry: true, hasShowers: false, miles: 5.6, gain: 440, loss: 540, foodPickup: "", programs: "Passthrough Mountain Biking Program @ Whiteman Vega; Dry Low-Impact Camp (Water @ Whiteman Vega)" },
        { day: 8, camp: "METCALF STATION", isStaffed: true, isDry: false, hasShowers: false, miles: 9.7, gain: 1420, loss: 2090, foodPickup: "", programs: "Cimarron & Northwestern Railway Program (pump car ride, railroad construction); Campfire Show" },
        { day: 9, camp: "Camping HQ", isStaffed: false, isDry: false, hasShowers: false, miles: 7.4, gain: 2130, loss: 2630, foodPickup: "", programs: "Passthrough Ancestral Puebloan Archaeology Program @ Indian Writings; T-Rex Track; Hike to Six Mile Gate Trailhead; Closing Campfire" }
      ]
    },
    {
      id: "9-5",
      title: "Trek 9-5",
      subtitle: "Valle Vidal Wilderness, Trains & Archaeology",
      difficulty: "R",
      difficultyLabel: "Rugged",
      miles: 52,
      region: "North Country & Valle Vidal",
      updatedFrom: "Updated from 2026 9-7",
      minElev: 6968,
      maxElev: 8280,
      highestPoint: "Valle Vidal High Basin / Hart Peak (7,975 ft)",
      highestPointFeet: 8280,
      campsSummary: {
        staffed: 4,
        trail: 3,
        dry: 1,
        layover: 0,
        dryNote: "Beatty Lakes (Day 6)",
        showersCount: 1,
        showerCamps: ["Indian Writings"]
      },
      flags: {
        burroMandatory: false,
        horseRide: false,
        mountainBiking: false,
        burnScar: false,
        valleVidal: true,
        fishing: false,
        hasChuckwagon: false,
        hasAbreuDinner: false
      },
      conservation: {
        day: 4,
        location: "Sioux",
        time: "7:30 AM",
        project: "New Trail Construction"
      },
      trailheads: {
        start: "Six Mile Gate Trailhead",
        end: "Ponil Trailhead",
        sectionalMaps: "North"
      },
      overview:
        "A high-mileage North Country & Valle Vidal expedition built for crews who love big distance, wild map-and-compass meadow walking, and rich history. Overnight at Indian Writings (T-Rex track, archaeology, atlatl), Dan Beard (challenge course), Ring Place (astronomy & space science), and Metcalf Station (railroad).",
      highlights: [
        "Pristine Valle Vidal low-impact camping & meadow walking",
        "Overnight T-Rex Track, petroglyphs, archaeology & atlatl (Indian Writings)",
        "Astronomy & Space Science Program (Ring Place, Day 5)",
        "Cimarron & Northwestern Railway & pump car ride (Metcalf Station)",
        "Challenge Course at Dan Beard & Hart Peak climb",
        "52 miles (meets 50-Miler distance) with NO burn scar warning"
      ],
      watchOuts: [
        "Two big mileage days near the end (9.0 mi on Day 7 and 9.8 mi on Day 8).",
        "No rock climbing, no shooting/firearms range sports (only atlatl), no Chuckwagon Dinner, and no 11,000+ ft peaks.",
        "Note: The guidebook's individual Day 5 description confirms Astronomy & Space Science at Ring Place."
      ],
      featureTags: ["valle-vidal", "astronomy", "archaeology", "railroad", "challenge"],
      elevationPoints: [6968, 7100, 7600, 7950, 8150, 8280, 7700, 7350, 7000],
      elevationLabels: ["D1", "D2", "D3", "D4", "D5", "D6", "D7", "D8", "D9"],
      days: [
        { day: 1, camp: "Camping HQ", isStaffed: false, isDry: false, hasShowers: false, miles: 0, gain: 0, loss: 0, foodPickup: "", programs: "Opening Campfire" },
        { day: 2, camp: "INDIAN WRITINGS", isStaffed: true, isDry: false, hasShowers: true, miles: 3.8, gain: 1480, loss: 1240, foodPickup: "Camping HQ", programs: "Ranger Training; T-Rex Track; Ancestral Puebloan Archaeology Program (petroglyphs, dig site, atlatl)" },
        { day: 3, camp: "Sioux", isStaffed: false, isDry: false, hasShowers: false, miles: 6.0, gain: 2720, loss: 2280, foodPickup: "", programs: "Hart Peak; Passthrough Philturn Five Points Program & Cantina @ Ponil; Trail Camp" },
        { day: 4, camp: "DAN BEARD", isStaffed: true, isDry: false, hasShowers: false, miles: 7.2, gain: 8770, loss: 8260, foodPickup: "", programs: "Trail Construction Project @ Sioux; Challenge Course Program" },
        { day: 5, camp: "RING PLACE", isStaffed: true, isDry: false, hasShowers: false, miles: 7.8, gain: 910, loss: 700, foodPickup: "Ring Place", programs: "Astronomy & Space Science Program; Low Impact Camping" },
        { day: 6, camp: "Beatty Lakes", isStaffed: false, isDry: true, hasShowers: false, miles: 3.2, gain: 440, loss: 290, foodPickup: "", programs: "Dry Camp (Water @ Ring Place or Windmill South of Camp); Low Impact Camping" },
        { day: 7, camp: "METCALF STATION", isStaffed: true, isDry: false, hasShowers: false, miles: 9.0, gain: 1180, loss: 2230, foodPickup: "", programs: "Cimarron & Northwestern Railway Program (pump car ride, railroad construction); Campfire Show" },
        { day: 8, camp: "Flume Canyon", isStaffed: false, isDry: false, hasShowers: false, miles: 9.8, gain: 4200, loss: 3710, foodPickup: "Ponil", programs: "Passthrough Philturn Five Points Camp Program & Cantina @ Ponil; Trail Camp" },
        { day: 9, camp: "Camping HQ", isStaffed: false, isDry: false, hasShowers: false, miles: 4.6, gain: 2400, loss: 3100, foodPickup: "", programs: "Hike to Ponil Trailhead; Closing Campfire" }
      ]
    },
    {
      id: "9-6",
      title: "Trek 9-6",
      subtitle: "Three 11,000' Peaks, Gold Mine & Trappers",
      difficulty: "R",
      difficultyLabel: "Rugged",
      miles: 46,
      region: "South Country",
      updatedFrom: "Updated from 2026 9-9",
      minElev: 7739,
      maxElev: 10580,
      highestPoint: "Mount Phillips (11,736 ft)",
      highestPointFeet: 11736,
      campsSummary: {
        staffed: 3,
        trail: 4,
        dry: 1,
        layover: 0,
        dryNote: "Carson Meadows (Day 2) & Divide (Day 6) marked dry in day table",
        showersCount: 1,
        showerCamps: ["Beaubien"]
      },
      flags: {
        burroMandatory: false,
        horseRide: false,
        mountainBiking: false,
        burnScar: false,
        valleVidal: false,
        fishing: false,
        hasChuckwagon: true,
        hasAbreuDinner: false
      },
      conservation: {
        day: 7,
        location: "Divide",
        time: "7:30 AM",
        project: "New Trail Construction"
      },
      trailheads: {
        start: "Zastrow Trailhead",
        end: "Webster Trailhead",
        sectionalMaps: "South"
      },
      overview:
        "Follow in the footsteps of New Mexican settlers up the Rayado Valley to Beaubien Meadow and across THREE 11,000+ ft summits: Mount Phillips, Comanche Peak, and Big Red. Experience overnight muzzleloader shooting & tomahawk throwing at Clear Creek, gold mining at Cyphers Mine, and forest stewardship.",
      highlights: [
        "Triple 11,000' peak challenge: Mt. Phillips (11,736'), Comanche Peak (11,303') & Big Red (11,020')",
        "Overnight at Cyphers Mine (mine tour, gold panning, blacksmithing, geology)",
        "Overnight at Clear Creek (Taos Trappers, muzzleloaders & tomahawk throwing)",
        "Beaubien Chuckwagon Dinner, campfire show & ranching",
        "Optional passthrough rock climbing at Cimarroncito (Day 8)",
        "Forest Stewardship @ Demonstration Forest (Day 9)"
      ],
      watchOuts: [
        "Highest minimum camp elevation of all C/R treks (7,739' to 10,580') — be prepared for cool mountain nights.",
        "Both Carson Meadows (Day 2) and Divide (Day 6) note dry-camp water carries in the daily table.",
        "No challenge/COPE course on this trek; rock climbing is an optional passthrough at Cimarroncito."
      ],
      featureTags: ["mt-phillips", "mining", "muzzleloader", "chuckwagon", "homestead", "climbing"],
      elevationPoints: [7739, 7850, 8250, 9343, 9850, 11736, 9550, 8450, 7750],
      elevationLabels: ["D1", "D2", "D3", "D4", "D5", "D6*", "D7", "D8", "D9"],
      days: [
        { day: 1, camp: "Camping HQ", isStaffed: false, isDry: false, hasShowers: false, miles: 0, gain: 0, loss: 0, foodPickup: "", programs: "Opening Campfire" },
        { day: 2, camp: "Carson Meadows", isStaffed: false, isDry: true, hasShowers: false, miles: 4.2, gain: 1640, loss: 830, foodPickup: "Camping HQ", programs: "Ranger Training; Passthrough Abreu Family Homestead Program @ Abreu; Dry Camp (water @ Abreu)" },
        { day: 3, camp: "Fish Camp", isStaffed: false, isDry: false, hasShowers: false, miles: 6.5, gain: 5950, loss: 4990, foodPickup: "", programs: "Passthrough the Notch; Trail Camp (no services)" },
        { day: 4, camp: "BEAUBIEN", isStaffed: true, isDry: false, hasShowers: true, miles: 5.7, milesOptional: true, gain: 3110, loss: 2470, foodPickup: "", programs: "Lookout Peak (optional); High Mountain Ranching Program; Chuckwagon Dinner; Campfire Show" },
        { day: 5, camp: "CLEAR CREEK", isStaffed: true, isDry: false, hasShowers: false, miles: 7.9, gain: 3560, loss: 2580, foodPickup: "Phillips Junction", programs: "Passthrough Commissary & Trading Post @ Phillips Junction; Taos Trappers Program (muzzleloader & tomahawk throwing); Mount Phillips Hike Prep" },
        { day: 6, camp: "Divide", isStaffed: false, isDry: true, hasShowers: false, miles: 7.2, gain: 3420, loss: 3160, foodPickup: "", programs: "Mount Phillips (11,736 ft); Comanche Peak (11,303 ft); Dry Camp (Water @ Red Hills)" },
        { day: 7, camp: "CYPHERS MINE", isStaffed: true, isDry: false, hasShowers: false, miles: 6.2, gain: 3940, loss: 5170, foodPickup: "", programs: "Trail Construction Project @ Divide; Big Red (11,020 ft); Comanche Pass; St. Louis & Cimarron Mining Company Program (mine tour, gold panning, blacksmithing); Campfire Show" },
        { day: 8, camp: "Hunting Lodge", isStaffed: false, isDry: false, hasShowers: false, miles: 4.1, milesOptional: true, gain: 2270, loss: 3830, foodPickup: "", programs: "Passthrough Climbing Program @ Cimarroncito (optional); Trail Camp" },
        { day: 9, camp: "Camping HQ", isStaffed: false, isDry: false, hasShowers: false, miles: 3.6, gain: 490, loss: 1200, foodPickup: "", programs: "Forest Stewardship @ Demonstration Forest; Hike to Webster Trailhead; Closing Campfire" }
      ]
    },
    {
      id: "9-7",
      title: "Trek 9-7 — Rock Climbing Trek",
      subtitle: "3× Rock Climbing, Shotgun & Tooth of Time",
      difficulty: "R",
      difficultyLabel: "Rugged",
      miles: 47,
      region: "Central & South Country",
      updatedFrom: "Updated from 2026 9-11",
      minElev: 7260,
      maxElev: 8412,
      highestPoint: "Tooth of Time (9,003 ft, optional)",
      highestPointFeet: 9003,
      campsSummary: {
        staffed: 5,
        trail: 2,
        dry: 1,
        layover: 0,
        dryNote: "Dean Skyline (Day 2)",
        showersCount: 3,
        showerCamps: ["Cimarroncito", "Clarks Fork", "Miners Park"]
      },
      flags: {
        burroMandatory: false,
        horseRide: false,
        mountainBiking: false,
        burnScar: true,
        valleVidal: false,
        fishing: false,
        hasChuckwagon: true,
        hasAbreuDinner: false
      },
      conservation: {
        day: 8,
        location: "Fowler Pass",
        time: "10:30 AM",
        project: "New Trail Construction"
      },
      trailheads: {
        start: "Ponil Trailhead",
        end: "Lovers Leap Trailhead",
        sectionalMaps: "North, South"
      },
      overview:
        "Philmont's flagship 9-day Rock Climbing Trek! Enjoy the MOST staffed camps (5) and MOST shower opportunities (3) of any C/R trek, climbing at Dean Cow, Cimarroncito, and Miners Park, plus shotgun & Cowboy Action shooting, spar pole climbing, a Chuckwagon Dinner, and an optional Tooth of Time hike.",
      highlights: [
        "Rock climbing at 3 camps (Dean Cow, Cimarroncito, Miners Park) + bouldering & crate stacking",
        "High Ropes / Climbing Tower at RMSC COPE Course (Day 9)",
        "Shotgun shooting/reloading (Harlan passthrough) & Cowboy Action Shooting (Clarks Fork)",
        "MOST staffed camps (5) and MOST potential shower camps (3)!",
        "Optional Tooth of Time (9,003 ft) & Shaefers Peak side hikes",
        "Clarks Fork Chuckwagon Dinner & Crater Lake spar pole climbing"
      ],
      watchOuts: [
        "Crosses the 2018 Ute Park Fire burn recovery area — expect sun exposure, weather hazards, and early morning starts.",
        "Shotgun shooting (Harlan) is a passthrough, and Tooth of Time / Shaefers Peak / Window Rock are optional side hikes.",
        "No mining, archaeology, or 11,000+ ft peaks (Baldy / Mt. Phillips)."
      ],
      featureTags: ["climbing", "range-sports", "tooth", "logging", "chuckwagon", "showers"],
      elevationPoints: [7260, 8150, 7750, 8050, 8250, 7700, 8200, 8412, 7400],
      elevationLabels: ["D1", "D2", "D3", "D4", "D5", "D6", "D7", "D8", "D9"],
      days: [
        { day: 1, camp: "Camping HQ", isStaffed: false, isDry: false, hasShowers: false, miles: 0, gain: 0, loss: 0, foodPickup: "", programs: "Opening Campfire" },
        { day: 2, camp: "Dean Skyline", isStaffed: false, isDry: true, hasShowers: false, miles: 3.7, gain: 2870, loss: 1460, foodPickup: "Camping HQ", programs: "Ranger Training; Passthrough Philturn Five Points Camp Program & Cantina @ Ponil; Dry Camp (Water @ Ponil)" },
        { day: 3, camp: "DEAN COW", isStaffed: true, isDry: false, hasShowers: false, miles: 4.9, gain: 1220, loss: 2370, foodPickup: "", programs: "Rock Climbing Program" },
        { day: 4, camp: "Vaca", isStaffed: false, isDry: false, hasShowers: false, miles: 8.6, milesOptional: true, gain: 3680, loss: 3520, foodPickup: "", programs: "Black Jack's Hideout (optional); Passthrough Shotgun Program @ Harlan; Trail Camp" },
        { day: 5, camp: "CIMARRONCITO", isStaffed: true, isDry: false, hasShowers: true, miles: 8.1, gain: 3950, loss: 3210, foodPickup: "Ute Gulch", programs: "Passthrough Commissary & Trading Post @ Ute Gulch; Rock Climbing Program & Bouldering Gym" },
        { day: 6, camp: "CLARKS FORK", isStaffed: true, isDry: false, hasShowers: true, miles: 3.1, milesOptional: true, gain: 620, loss: 1250, foodPickup: "", programs: "Window Rock (optional); Forest Stewardship Program @ Demonstration Forest; Western Lore & Cowboy Action Shooting; Chuckwagon Dinner; Campfire Show" },
        { day: 7, camp: "MINERS PARK", isStaffed: true, isDry: false, hasShowers: true, miles: 6.5, milesOptional: true, gain: 3970, loss: 3480, foodPickup: "Miners Park", programs: "Shaefers Peak (optional); Tooth of Time (optional, 9,003 ft); Rock Climbing Program, Crate Stacking & Climbing Tower" },
        { day: 8, camp: "CRATER LAKE", isStaffed: true, isDry: false, hasShowers: false, miles: 4.5, gain: 8790, loss: 8420, foodPickup: "", programs: "Trail Construction Project @ Fowler Pass; Continental Tie & Lumber Company Program (spar pole climbing); Campfire Show" },
        { day: 9, camp: "Camping HQ", isStaffed: false, isDry: false, hasShowers: false, miles: 7.2, gain: 2400, loss: 3670, foodPickup: "", programs: "Stone Wall Pass; Lovers Leap; High Ropes/Climbing Tower @ RMSC COPE Course; Hike to Lovers Leap Trailhead; Closing Campfire" }
      ]
    },
    {
      id: "9-8",
      title: "Trek 9-8",
      subtitle: "Baldy Summit, Chuckwagon & North Country Loop",
      difficulty: "R",
      difficultyLabel: "Rugged",
      miles: 46,
      region: "North Country",
      updatedFrom: "Updated from 2026 9-4",
      minElev: 7100,
      maxElev: 10534,
      highestPoint: "Baldy Mountain (12,441 ft)",
      highestPointFeet: 12441,
      campsSummary: {
        staffed: 3,
        trail: 3,
        dry: 1,
        layover: 1,
        dryNote: "Bogans Bench (Day 2)",
        showersCount: 1,
        showerCamps: ["Ponil"]
      },
      flags: {
        burroMandatory: false,
        horseRide: false,
        mountainBiking: false,
        burnScar: false,
        valleVidal: false,
        fishing: false,
        hasChuckwagon: true,
        hasAbreuDinner: false
      },
      conservation: {
        day: 4,
        location: "Elkhorn",
        time: "2:00 PM",
        project: "New Trail Construction"
      },
      trailheads: {
        start: "Six Mile Gate Trailhead",
        end: "Maxwell Trailhead",
        sectionalMaps: "North"
      },
      overview:
        "Summit Baldy Mountain (12,441 ft) without taking a burro! This Rugged North Country loop packs Ponil's Chuckwagon Dinner & campfire show, Hart Peak, Pueblano logging, a layover at Copper Park for Baldy, and Miranda's muzzleloaders & tomahawks into 46 miles.",
      highlights: [
        "Baldy Mountain (12,441 ft) with Copper Park layover day — NO burro!",
        "Ponil Chuckwagon Dinner, Western Lore, Cantina & Campfire Show",
        "Spar pole climbing & lumberjack campfire (Pueblano)",
        "Muzzleloader shooting & tomahawk throwing (Miranda)",
        "T-Rex Track, Hart Peak & passthroughs at Indian Writings, French Henry & Baldy Town",
        "Only 1 dry camp night (Bogans Bench)"
      ],
      watchOuts: [
        "Guidebook note: Many staffed camps on 9-8 (Indian Writings, Head of Dean, French Henry, Baldy Town) are passthroughs, so activity time at each may be limited.",
        "Day 7 (Baldy summit round-trip from Copper Park) is a big 10.8-mile day with +6,330' / -6,330' elevation change.",
        "No rock climbing or Valle Vidal on this itinerary."
      ],
      featureTags: ["baldy", "chuckwagon", "logging", "muzzleloader", "mining", "archaeology", "layover"],
      elevationPoints: [7100, 7250, 7400, 8150, 8400, 10534, 12441, 8800, 7400],
      elevationLabels: ["D1", "D2", "D3", "D4", "D5", "D6", "D7*", "D8", "D9"],
      days: [
        { day: 1, camp: "Camping HQ", isStaffed: false, isDry: false, hasShowers: false, miles: 0, gain: 0, loss: 0, foodPickup: "", programs: "Opening Campfire" },
        { day: 2, camp: "Bogans Bench", isStaffed: false, isDry: true, hasShowers: false, miles: 1.9, gain: 830, loss: 460, foodPickup: "Camping HQ", programs: "T-Rex Track; Ranger Training; Dry Camp (Water @ Base or North Ponil Creek)" },
        { day: 3, camp: "PONIL", isStaffed: true, isDry: false, hasShowers: true, miles: 7.0, gain: 3020, loss: 2930, foodPickup: "Ponil", programs: "Passthrough Ancestral Puebloan Archaeology Program @ Indian Writings; Hart Peak; Philturn Five Points Camp Program & Cantina; Chuckwagon Dinner; Campfire Show" },
        { day: 4, camp: "Elkhorn", isStaffed: false, isDry: false, hasShowers: false, miles: 7.7, gain: 10590, loss: 9200, foodPickup: "", programs: "Trail Construction Project; Trail Camp" },
        { day: 5, camp: "PUEBLANO", isStaffed: true, isDry: false, hasShowers: false, miles: 5.1, gain: 1900, loss: 2350, foodPickup: "", programs: "Passthrough Challenge Course Program @ Head of Dean; Continental Tie & Lumber Company Program (spar pole climbing); Campfire Show" },
        { day: 6, camp: "Copper Park", isStaffed: false, isDry: false, hasShowers: false, miles: 5.7, gain: 4270, loss: 1810, foodPickup: "", programs: "Passthrough Claude Mining & Milling Company Program @ French Henry; Baldy Hike Prep; Trail Camp" },
        { day: 7, camp: "Copper Park (Layover)", isStaffed: false, isDry: false, hasShowers: false, miles: 10.8, gain: 6330, loss: 6330, foodPickup: "Baldy Town", programs: "Baldy Mountain (12,441 ft); Passthrough Baldy Mining District Program @ Baldy Town; Passthrough Commissary & Trading Post; Trail Camp" },
        { day: 8, camp: "MIRANDA", isStaffed: true, isDry: false, hasShowers: false, miles: 5.4, gain: 1390, loss: 2980, foodPickup: "", programs: "Bent, St. Vrain & Company Fur Trading Program (muzzleloader shooting & tomahawk throwing)" },
        { day: 9, camp: "Camping HQ", isStaffed: false, isDry: false, hasShowers: false, miles: 1.7, gain: 70, loss: 630, foodPickup: "", programs: "Hike to Maxwell Trailhead; Closing Campfire" }
      ]
    }
  ];
})();
