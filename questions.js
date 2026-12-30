(function () {
  window.PhilmontApp = window.PhilmontApp || {};

  window.PhilmontApp.SCALE_LEVELS = [
    { value: "must", label: "Must Have!", hint: "Huge priority for me" },
    { value: "like", label: "Sounds Cool", hint: "Definitely a bonus" },
    { value: "neutral", label: "Take It or Leave It", hint: "Doesn't sway me" },
    { value: "avoid", label: "Not for Me", hint: "Prefer to skip this" }
  ];

  window.PhilmontApp.QUESTIONS = [
    {
      id: "climbing",
      type: "scale",
      category: "High Adventure",
      scoringBucket: "activities",
      shortLabel: "Rock Climbing & High Ropes",
      prompt: "How excited are you about rock climbing, bouldering, and high ropes?",
      description: "Think real outdoor rock climbing walls, crate stacking, bouldering gyms, and high ropes towers.",
      weight: 3.6,
      affinities: {
        "9-7": { score: 1.0, note: "Rock climbing at 3 camps (Dean Cow, Cimarroncito, Miners Park) + bouldering, crate stacking & high ropes" },
        "9-3": { score: 0.85, note: "Rock climbing, bouldering & crate stacking at Miners Park + high ropes tower at RMSC" },
        "9-4": { score: 0.45, note: "Rock climbing session at Dean Cow (Day 2)" },
        "9-2": { score: 0.35, note: "High ropes & climbing wall at RMSC COPE Course (Day 2)" },
        "9-6": { score: 0.25, note: "Optional passthrough climbing at Cimarroncito (Day 8)" },
        "9-1": { score: 0.0, note: "No rock climbing or high ropes tower on this trek" },
        "9-5": { score: 0.0, note: "No rock climbing or high ropes tower on this trek" },
        "9-8": { score: 0.0, note: "No rock climbing or high ropes tower on this trek" }
      }
    },
    {
      id: "range_sports",
      type: "multi",
      category: "Range Sports",
      scoringBucket: "activities",
      shortLabel: "Range & Target Sports",
      prompt: "Which shooting or frontier target sports would you love to try?",
      description: "Pick as many as you want—each one boosts treks that actually include it.",
      options: [
        {
          id: "shotgun_cowboy",
          label: "Shotgun Shooting, Reloading & Cowboy Action",
          hint: "Trap shooting at Harlan + western Cowboy Action Shooting at Clarks Fork",
          weight: 2.8,
          affinities: {
            "9-7": { score: 1.0, note: "Shotgun shooting/reloading (Harlan passthrough) & Cowboy Action Shooting at Clarks Fork" }
          }
        },
        {
          id: "muzzleloader_tomahawk",
          label: "Black-Powder Muzzleloaders & Tomahawk Throwing",
          hint: "Frontier rifles and throwing axes at Miranda, Clear Creek, or Black Mountain",
          weight: 2.5,
          affinities: {
            "9-6": { score: 1.0, note: "Overnight muzzleloaders & tomahawk throwing at Clear Creek" },
            "9-1": { score: 0.9, note: "Overnight muzzleloaders & tomahawk throwing at Miranda" },
            "9-3": { score: 0.9, note: "Muzzleloaders at Black Mountain & Clear Creek passthrough" },
            "9-8": { score: 0.9, note: "Overnight muzzleloaders & tomahawk throwing at Miranda" }
          }
        },
        {
          id: "atlatl",
          label: "Ancient Atlatl Spear-Throwing",
          hint: "Prehistoric spear-throwers at Indian Writings",
          weight: 2.0,
          affinities: {
            "9-1": { score: 1.0, note: "Overnight atlatl throwing at Indian Writings" },
            "9-5": { score: 1.0, note: "Overnight atlatl throwing at Indian Writings" },
            "9-8": { score: 0.7, note: "Passthrough atlatl opportunity at Indian Writings" }
          }
        },
        {
          id: "none",
          label: "Not really into range sports",
          hint: "Skip target-sport weighting",
          exclusive: true,
          weight: 0,
          affinities: {}
        }
      ]
    },
    {
      id: "peaks",
      type: "single",
      category: "Peaks & Landmarks",
      scoringBucket: "terrainAndPeaks",
      shortLabel: "Mountain Summit Goal",
      prompt: "Which mountain summit goal fires you up most?",
      description: "Big summits shape the whole feel of a Philmont trek—especially where you hike and camp.",
      weight: 3.4,
      options: [
        {
          id: "baldy",
          label: "Conquer Baldy Mountain (12,441 ft)",
          hint: "The highest peak on Philmont Scout Ranch—epic 360° views!",
          affinities: {
            "9-1": { score: 1.0, note: "Summits Baldy Mountain (12,441 ft) from Black Horse Mine layover" },
            "9-8": { score: 1.0, note: "Summits Baldy Mountain (12,441 ft) from Copper Park layover" },
            "9-3": { score: 0.35, note: "Big high-country summits (Mt. Phillips 11,736'), though not Baldy" },
            "9-6": { score: 0.35, note: "Triple 11,000' summits (Mt. Phillips, Comanche, Big Red), though not Baldy" },
            "9-7": { score: 0.0, note: "No Baldy Mountain climb (Tooth of Time optional instead)" },
            "9-2": { score: 0.0, note: "No Baldy Mountain climb" },
            "9-4": { score: 0.0, note: "No Baldy Mountain climb" },
            "9-5": { score: 0.0, note: "No Baldy Mountain climb" }
          }
        },
        {
          id: "high_country",
          label: "Bag Multiple 11,000+ ft Peaks",
          hint: "Mount Phillips (11,736'), Comanche Peak (11,303') & Big Red (11,020')",
          affinities: {
            "9-3": { score: 1.0, note: "Camp overnight atop Mount Phillips + climb Big Red & Comanche Peak" },
            "9-6": { score: 1.0, note: "Summit Mount Phillips, Comanche Peak & Big Red" },
            "9-1": { score: 0.45, note: "Summits Baldy (12,441'), though just one 11,000'+ peak" },
            "9-8": { score: 0.45, note: "Summits Baldy (12,441'), though just one 11,000'+ peak" },
            "9-7": { score: 0.0, note: "Lower peaks only (Tooth of Time / Shaefers Peak)" },
            "9-2": { score: 0.0, note: "No 11,000+ ft peaks" },
            "9-4": { score: 0.0, note: "No 11,000+ ft peaks" },
            "9-5": { score: 0.0, note: "No 11,000+ ft peaks" }
          }
        },
        {
          id: "tooth",
          label: "Climb the Iconic Tooth of Time (9,003 ft)",
          hint: "Philmont's famous jagged granite ridge overlooking Base Camp",
          affinities: {
            "9-7": { score: 1.0, note: "Optional side hike to Tooth of Time (9,003 ft) & Shaefers Peak" },
            "9-2": { score: 0.25, note: "No Tooth of Time, but offers scenic Trail Peak & Lookout Peak" },
            "9-3": { score: 0.25, note: "No Tooth of Time, but visits Lovers Leap Overlook & Mt. Phillips" },
            "9-1": { score: 0.0, note: "North Country loop does not pass Tooth of Time" },
            "9-4": { score: 0.0, note: "North Country/Valle Vidal loop does not pass Tooth of Time" },
            "9-5": { score: 0.0, note: "North Country/Valle Vidal loop does not pass Tooth of Time" },
            "9-6": { score: 0.0, note: "Ends at Webster Trailhead, skipping Tooth of Time" },
            "9-8": { score: 0.0, note: "North Country loop does not pass Tooth of Time" }
          }
        },
        {
          id: "milder",
          label: "Scenic Canyons & Meadows Over Extreme Peaks",
          hint: "Skip giant summit pushes and enjoy valleys, streams, and open meadows",
          affinities: {
            "9-2": { score: 1.0, note: "Gentle South Country valleys & meadows (optional peaks only)" },
            "9-4": { score: 0.9, note: "Wide-open Valle Vidal meadows & canyons (no extreme summit days)" },
            "9-5": { score: 0.9, note: "Valle Vidal meadows & Hart Peak without huge 11,000'+ climbs" },
            "9-7": { score: 0.65, note: "Mostly mid-elevation camps; Tooth of Time is optional" },
            "9-1": { score: 0.15, note: "Includes a big Baldy Mountain (12,441') summit day" },
            "9-8": { score: 0.15, note: "Includes a 10.8-mile Baldy Mountain (12,441') summit day" },
            "9-3": { score: 0.1, note: "High-altitude Mount Phillips overnight (11,706') & Big Red" },
            "9-6": { score: 0.1, note: "Three 11,000'+ summits across rugged high country" }
          }
        }
      ]
    },
    {
      id: "trail_rides_animals",
      type: "multi",
      category: "Unique Trail Experiences",
      scoringBucket: "activities",
      shortLabel: "Animals, Horses, Bikes & Burros",
      prompt: "Which one-of-a-kind trail experiences sound awesome (or worth avoiding)?",
      description: "Some programs—like burro packing, horseback riding, and mountain biking—only happen on one single trek!",
      options: [
        {
          id: "burro",
          label: "Burro Packing (3 Days)",
          hint: "Lead and pack a real burro on the trail! (Mandatory if you pick 9-1)",
          weight: 3.4,
          excludes: ["avoid_burro"],
          affinities: {
            "9-1": { score: 1.0, note: "Mandatory 3-day burro packing from Ponil to Miranda" }
          }
        },
        {
          id: "horses",
          label: "Western Trail Horseback Ride",
          hint: "Ride Philmont's horses at Ponil (height/weight limits apply)",
          weight: 3.1,
          affinities: {
            "9-4": { score: 1.0, note: "Only 9-day C/R trek with a horse ride (Ponil; limits apply)" }
          }
        },
        {
          id: "bikes",
          label: "Backcountry Mountain Biking",
          hint: "Hit alpine trails on two wheels in the Valle Vidal",
          weight: 3.0,
          affinities: {
            "9-4": { score: 1.0, note: "Only 9-day trek with mountain biking (Whiteman Vega passthrough)" }
          }
        },
        {
          id: "homestead_animals",
          label: "Homestead & Ranch Animals",
          hint: "Goats, chickens, and ranch livestock at Abreu or Black Mountain",
          weight: 2.0,
          affinities: {
            "9-2": { score: 1.0, note: "Overnight Abreu Homestead (goats, chickens, livestock)" },
            "9-3": { score: 1.0, note: "Overnights at Abreu & Black Mountain with ranch animals" },
            "9-6": { score: 0.7, note: "Passthrough Abreu Homestead livestock area" }
          }
        },
        {
          id: "avoid_burro",
          label: "I'd rather NOT hike with a burro",
          hint: "Strongly ranks down 9-1 (where taking a burro is mandatory)",
          penalty: true,
          excludes: ["burro"],
          weight: 4.5,
          affinities: {
            "9-1": { score: -1.0, note: "Burro packing is MANDATORY on Trek 9-1 (Days 4–6)" }
          }
        },
        {
          id: "none",
          label: "None of these matter to me",
          hint: "Skip animal & trail-ride weighting",
          exclusive: true,
          weight: 0,
          affinities: {}
        }
      ]
    },
    {
      id: "mining_frontier",
      type: "scale",
      category: "Living History",
      scoringBucket: "activities",
      shortLabel: "Gold Mining & Fur Trappers",
      prompt: "How cool do gold mines, blacksmithing, and mountain-man fur trappers sound?",
      description: "Think going underground in a mine, panning for gold, working a blacksmith forge, and meeting 1800s trappers.",
      weight: 2.7,
      affinities: {
        "9-6": { score: 1.0, note: "Overnight at Cyphers Mine (mine tour, gold panning, blacksmithing) + Clear Creek Taos Trappers" },
        "9-8": { score: 0.85, note: "French Henry mine tour & Baldy Town gold panning passthroughs + Miranda fur trading" },
        "9-1": { score: 0.75, note: "Black Horse Mine, French Henry/Baldy Town passthroughs & Miranda fur trading" },
        "9-3": { score: 0.75, note: "Black Mountain Colfax County War, blacksmithing, gold panning & Clear Creek passthrough" },
        "9-2": { score: 0.25, note: "Kit Carson Museum & blacksmithing only (no mine tour)" },
        "9-4": { score: 0.2, note: "Blacksmithing at Metcalf Station only (no mine tour)" },
        "9-5": { score: 0.2, note: "Blacksmithing at Metcalf Station only (no mine tour)" },
        "9-7": { score: 0.0, note: "No mining or fur-trapper camps on this trek" }
      }
    },
    {
      id: "stem_history",
      type: "multi",
      category: "STEM & Deep History",
      scoringBucket: "activities",
      shortLabel: "Stars, Dinos, Trains & Geology",
      prompt: "Which science or deep-history programs catch your eye?",
      description: "Select all that sound awesome—many of these happen at just 1–3 special camps.",
      options: [
        {
          id: "astronomy",
          label: "Dark-Sky Astronomy & Space Science",
          hint: "Stargazing & telescopes in the wide-open Valle Vidal (Ring Place)",
          weight: 2.7,
          affinities: {
            "9-4": { score: 1.0, note: "Overnight Astronomy & Space Science at Ring Place" },
            "9-5": { score: 1.0, note: "Overnight Astronomy & Space Science at Ring Place (Day 5)" }
          }
        },
        {
          id: "archaeology",
          label: "T-Rex Track, Petroglyphs & Puebloan Archaeology",
          hint: "Real dinosaur footprints, ancient rock art & dig site (Indian Writings)",
          weight: 2.6,
          affinities: {
            "9-1": { score: 1.0, note: "Overnight T-Rex track, petroglyphs & dig site at Indian Writings" },
            "9-5": { score: 1.0, note: "Overnight T-Rex track, petroglyphs & dig site at Indian Writings" },
            "9-8": { score: 0.7, note: "T-Rex track + Indian Writings passthrough" },
            "9-4": { score: 0.55, note: "T-Rex track + Indian Writings passthrough on Day 9" }
          }
        },
        {
          id: "railroad",
          label: "Historic Railroads & Pump Car Ride",
          hint: "Cimarron & Northwestern Railway hands-on program (Metcalf Station)",
          weight: 2.6,
          affinities: {
            "9-4": { score: 1.0, note: "Overnight Metcalf Station railroad & pump car ride" },
            "9-5": { score: 1.0, note: "Overnight Metcalf Station railroad & pump car ride" }
          }
        },
        {
          id: "geology_forestry",
          label: "Mountain Geology & Forest Stewardship",
          hint: "Volcanic geology talks and working forest ecology (Demo Forest)",
          weight: 2.0,
          affinities: {
            "9-6": { score: 1.0, note: "Cyphers Mine geology + Demonstration Forest stewardship" },
            "9-7": { score: 0.65, note: "Forest Stewardship at Demonstration Forest" },
            "9-1": { score: 0.5, note: "Baldy Mining District geology" },
            "9-8": { score: 0.5, note: "Baldy / French Henry geology" }
          }
        },
        {
          id: "none",
          label: "None of these stand out",
          hint: "Skip STEM & deep-history weighting",
          exclusive: true,
          weight: 0,
          affinities: {}
        }
      ]
    },
    {
      id: "logging",
      type: "scale",
      category: "Living History",
      scoringBucket: "activities",
      shortLabel: "Logging & Spar Pole Climbing",
      prompt: "How fun does lumberjack logging and spar pole climbing sound?",
      description: "Climb tall wooden spar poles with spikes and safety lines, use two-person crosscut saws, and catch a loud logging campfire show!",
      weight: 2.5,
      affinities: {
        "9-1": { score: 1.0, note: "Overnight at Pueblano (spar pole climbing, crosscut, campfire show)" },
        "9-7": { score: 1.0, note: "Overnight at Crater Lake (spar pole climbing, crosscut, campfire show)" },
        "9-8": { score: 1.0, note: "Overnight at Pueblano (spar pole climbing, crosscut, campfire show)" },
        "9-2": { score: 0.6, note: "Passes Crater Lake for campfire show & crosscut/spar pole area (Day 4)" },
        "9-3": { score: 0.0, note: "No logging / spar pole climbing camp" },
        "9-4": { score: 0.0, note: "No logging / spar pole climbing camp" },
        "9-5": { score: 0.0, note: "No logging / spar pole climbing camp" },
        "9-6": { score: 0.0, note: "No logging / spar pole climbing camp" }
      }
    },
    {
      id: "ranch_feasts",
      type: "scale",
      category: "Food & Western Culture",
      scoringBucket: "activities",
      shortLabel: "Chuckwagon Feasts & Homesteads",
      prompt: "How important are classic cowboy feasts and New Mexico homesteads?",
      description: "Fresh-cooked Chuckwagon Dinner, Abreu Family Dinner, root beer cantinas, adobe brick-making, and campfire shows!",
      weight: 2.6,
      affinities: {
        "9-2": { score: 1.0, note: "BOTH Abreu Family Dinner & Beaubien Chuckwagon Dinner + full Abreu Homestead" },
        "9-3": { score: 0.9, note: "Beaubien Chuckwagon Dinner + full Abreu Homestead & cantina" },
        "9-6": { score: 0.75, note: "Beaubien Chuckwagon Dinner + Abreu Homestead passthrough" },
        "9-7": { score: 0.55, note: "Clarks Fork Chuckwagon Dinner & campfire show" },
        "9-8": { score: 0.55, note: "Ponil Chuckwagon Dinner, cantina & campfire show" },
        "9-1": { score: 0.1, note: "Cantina/Western Lore passthrough at Ponil only — no Chuckwagon Dinner" },
        "9-4": { score: 0.1, note: "Cantina/Western Lore passthrough at Ponil only — no Chuckwagon Dinner" },
        "9-5": { score: 0.1, note: "Cantina/Western Lore passthrough at Ponil only — no Chuckwagon Dinner" }
      }
    },
    {
      id: "challenge_course",
      type: "scale",
      category: "Teamwork",
      scoringBucket: "activities",
      shortLabel: "Team Challenge Courses (COPE)",
      prompt: "How much do you enjoy team challenge courses and initiative games?",
      description: "Low-element problem-solving obstacles and teamwork games with your troop crew at Head of Dean, Urraca, Dan Beard, or RMSC.",
      weight: 2.2,
      affinities: {
        "9-1": { score: 1.0, note: "Overnight challenge course at Head of Dean" },
        "9-2": { score: 1.0, note: "Overnight challenge course at Urraca + RMSC COPE Course" },
        "9-4": { score: 1.0, note: "Overnight challenge course at Dan Beard" },
        "9-5": { score: 1.0, note: "Overnight challenge course at Dan Beard" },
        "9-3": { score: 0.65, note: "High Challenge Course at RMSC COPE (Day 9)" },
        "9-7": { score: 0.65, note: "High Challenge Course at RMSC COPE (Day 9)" },
        "9-8": { score: 0.55, note: "Passthrough challenge course at Head of Dean" },
        "9-6": { score: 0.0, note: "No challenge/COPE course on this trek" }
      }
    },
    {
      id: "wilderness_style",
      type: "single",
      category: "Backcountry Style",
      scoringBucket: "terrainAndPeaks",
      shortLabel: "Backcountry Vibe",
      prompt: "What overall backcountry vibe appeals to you most?",
      description: "Think about how your crew spends time between hikes—quiet wild meadows, staffed camp action, or mountain streams.",
      weight: 2.5,
      options: [
        {
          id: "valle_vidal",
          label: "Wild Off-Trail Exploration (Valle Vidal)",
          hint: "Map-and-compass meadow walking, elk herds, and quiet low-impact camps",
          affinities: {
            "9-4": { score: 1.0, note: "Crosses the wild Valle Vidal with low-impact camping & meadow walking" },
            "9-5": { score: 1.0, note: "Deep Valle Vidal immersion with low-impact camping & meadow walking" },
            "9-6": { score: 0.25, note: "Quiet trail camps, though stays inside Philmont boundaries" },
            "9-1": { score: 0.0, note: "Does not enter the Valle Vidal" },
            "9-2": { score: 0.0, note: "Does not enter the Valle Vidal" },
            "9-3": { score: 0.0, note: "Does not enter the Valle Vidal" },
            "9-7": { score: 0.0, note: "Does not enter the Valle Vidal" },
            "9-8": { score: 0.0, note: "Does not enter the Valle Vidal" }
          }
        },
        {
          id: "staffed_focus",
          label: "Maximum Time at Staffed Camps",
          hint: "Overnight at more staffed camps for full programs (fewer rushed passthroughs)",
          affinities: {
            "9-7": { score: 1.0, note: "5 staffed camps — the MOST of any 9-day C/R trek!" },
            "9-1": { score: 0.9, note: "4 staffed camps + Challenging pace for extra program time" },
            "9-3": { score: 0.85, note: "4 staffed camps with strong overnight activities" },
            "9-2": { score: 0.8, note: "Challenging pace designed for maximum program time" },
            "9-4": { score: 0.65, note: "4 staffed camps, though 52 miles means fuller hike days" },
            "9-5": { score: 0.65, note: "4 staffed camps, though 52 miles means fuller hike days" },
            "9-6": { score: 0.5, note: "3 staffed camps and 4 quieter trail camps" },
            "9-8": { score: 0.25, note: "Many staffed camps are quick passthroughs on this loop" }
          }
        },
        {
          id: "fishing_streams",
          label: "South Country Streams, Meadows & Trout Fishing",
          hint: "Self-guided trout fishing along Rayado Creek & Abreu (NM license required)",
          affinities: {
            "9-2": { score: 1.0, note: "Self-guided fishing along Rayado Creek / Abreu" },
            "9-3": { score: 1.0, note: "Self-guided fishing at Abreu & Phillips Junction area" },
            "9-6": { score: 0.5, note: "Visits Fish Camp & scenic Rayado Valley streams" },
            "9-1": { score: 0.0, note: "No designated self-guided fishing focus" },
            "9-4": { score: 0.0, note: "No designated self-guided fishing focus" },
            "9-5": { score: 0.0, note: "No designated self-guided fishing focus" },
            "9-7": { score: 0.0, note: "No designated self-guided fishing focus" },
            "9-8": { score: 0.0, note: "No designated self-guided fishing focus" }
          }
        },
        {
          id: "balanced",
          label: "A Classic Mix of Staffed & Trail Camps",
          hint: "Best of both worlds—fun programs plus quiet campfires under the stars",
          affinities: {
            "9-3": { score: 0.9, note: "Balanced 4 staffed / 3 trail camp South Country mix" },
            "9-6": { score: 0.9, note: "Balanced 3 staffed / 4 trail high-country mix" },
            "9-1": { score: 0.8, note: "4 staffed / 2 trail camps + Copper-style Baldy layover" },
            "9-8": { score: 0.8, note: "3 staffed / 3 trail camps + Copper Park layover" },
            "9-2": { score: 0.75, note: "3 staffed / 4 trail camps with extra program time" },
            "9-4": { score: 0.7, note: "4 staffed / 3 trail camps across Philmont & Valle Vidal" },
            "9-5": { score: 0.7, note: "4 staffed / 3 trail camps across Philmont & Valle Vidal" },
            "9-7": { score: 0.7, note: "5 staffed / 2 trail camps (heavier on staffed programs)" }
          }
        }
      ]
    },
    {
      id: "pace",
      type: "single",
      category: "Hiking & Pace",
      scoringBucket: "paceAndComfort",
      shortLabel: "Difficulty & Mileage",
      prompt: "What hiking difficulty and total mileage feels right for you?",
      description: "This tool focuses on Challenging (9-1, 9-2) and Rugged (9-3 to 9-8) itineraries. Remember: Philmont mileage doesn't count side hikes or water runs!",
      weight: 2.8,
      options: [
        {
          id: "challenging",
          label: "Challenging (37–41 mi) — Shorter Hikes, More Program Time",
          hint: "Great pace for soaking up every camp activity (Treks 9-1 & 9-2)",
          affinities: {
            "9-1": { score: 1.0, note: "Challenging — shortest trek at 37 miles" },
            "9-2": { score: 1.0, note: "Challenging — relaxed 41-mile pace" },
            "9-6": { score: 0.45, note: "Rugged (46 mi) — slightly longer than Challenging" },
            "9-8": { score: 0.45, note: "Rugged (46 mi) — slightly longer than Challenging" },
            "9-3": { score: 0.4, note: "Rugged (47 mi) — moderately harder than Challenging" },
            "9-7": { score: 0.4, note: "Rugged (47 mi) — moderately harder than Challenging" },
            "9-4": { score: 0.15, note: "Rugged (52 mi) — longest C/R distance" },
            "9-5": { score: 0.15, note: "Rugged (52 mi) — longest C/R distance" }
          }
        },
        {
          id: "rugged_mid",
          label: "Rugged Mid-Range (46–47 mi) — Balanced Hiking & Activities",
          hint: "Solid mountain challenge without the 52-mile push (Treks 9-3, 9-6, 9-7, 9-8)",
          affinities: {
            "9-3": { score: 1.0, note: "Rugged sweet spot at 47 miles" },
            "9-6": { score: 1.0, note: "Rugged sweet spot at 46 miles" },
            "9-7": { score: 1.0, note: "Rugged sweet spot at 47 miles" },
            "9-8": { score: 1.0, note: "Rugged sweet spot at 46 miles" },
            "9-4": { score: 0.6, note: "Rugged, though longer at 52 miles" },
            "9-5": { score: 0.6, note: "Rugged, though longer at 52 miles" },
            "9-2": { score: 0.55, note: "Challenging (41 mi) — shorter than Rugged mid-range" },
            "9-1": { score: 0.45, note: "Challenging (37 mi) — shorter than Rugged mid-range" }
          }
        },
        {
          id: "rugged_long",
          label: "High-Mileage Rugged (52 mi) — Big Miles (50-Miler Distance!)",
          hint: "Go the distance for a 50+ mile trek (Treks 9-4 & 9-5)",
          affinities: {
            "9-4": { score: 1.0, note: "52 miles — meets the 50-Miler hiking distance!" },
            "9-5": { score: 1.0, note: "52 miles — meets the 50-Miler hiking distance!" },
            "9-3": { score: 0.6, note: "47 miles (with side hikes, may exceed 50 actual miles)" },
            "9-7": { score: 0.6, note: "47 miles (with side hikes, may exceed 50 actual miles)" },
            "9-6": { score: 0.55, note: "46 miles — shorter than 50+ mi on paper" },
            "9-8": { score: 0.55, note: "46 miles — shorter than 50+ mi on paper" },
            "9-2": { score: 0.25, note: "41 miles — much shorter than 52 mi" },
            "9-1": { score: 0.15, note: "37 miles — shortest C/R trek" }
          }
        },
        {
          id: "either",
          label: "Either C or R Is Fine — Let Activities Decide!",
          hint: "Don't factor mileage into the ranking",
          weight: 0,
          affinities: {}
        }
      ]
    },
    {
      id: "comfort_tradeoffs",
      type: "multi",
      category: "Trail Comfort",
      scoringBucket: "paceAndComfort",
      shortLabel: "Comfort & Practical Prefs",
      prompt: "Any practical trail preferences or dealbreakers? (Optional)",
      description: "Check anything that matters to you—like showers, layover days, or avoiding wildfire burn recovery zones.",
      options: [
        {
          id: "avoid_burn_scar",
          label: "Avoid Exposed Wildfire Burn Recovery Zones",
          hint: "2018 Ute Park Fire areas have less shade and require earlier starts (9-4 & 9-7)",
          penalty: true,
          weight: 2.2,
          affinities: {
            "9-4": { score: -0.95, note: "Crosses the 2018 Ute Park Fire burn recovery zone (extra sun exposure & early starts)" },
            "9-7": { score: -0.95, note: "Crosses the 2018 Ute Park Fire burn recovery zone (extra sun exposure & early starts)" },
            "9-1": { score: 0.18, note: "No Ute Park burn recovery warning" },
            "9-2": { score: 0.18, note: "No Ute Park burn recovery warning" },
            "9-3": { score: 0.18, note: "No Ute Park burn recovery warning" },
            "9-5": { score: 0.18, note: "No Ute Park burn recovery warning" },
            "9-6": { score: 0.18, note: "No Ute Park burn recovery warning" },
            "9-8": { score: 0.18, note: "No Ute Park burn recovery warning" }
          }
        },
        {
          id: "showers",
          label: "Backcountry Showers Are a Huge Plus",
          hint: "Some staffed camps offer showers when water permits",
          weight: 1.8,
          affinities: {
            "9-7": { score: 1.0, note: "3 camps with potential showers (Cimarroncito, Clarks Fork, Miners Park)!" },
            "9-3": { score: 0.75, note: "2 camps with potential showers (Beaubien, Miners Park)" },
            "9-1": { score: 0.4, note: "1 shower camp (Indian Writings)" },
            "9-2": { score: 0.4, note: "1 shower camp (Beaubien)" },
            "9-5": { score: 0.4, note: "1 shower camp (Indian Writings)" },
            "9-6": { score: 0.4, note: "1 shower camp (Beaubien)" },
            "9-8": { score: 0.4, note: "1 shower camp (Ponil)" },
            "9-4": { score: 0.0, note: "No shower camps listed on this itinerary" }
          }
        },
        {
          id: "layover",
          label: "Love a Layover Day (2 Nights in One Camp)",
          hint: "Keep camp pitched for a second night while tackling Baldy Mountain",
          weight: 2.0,
          affinities: {
            "9-1": { score: 1.0, note: "Includes a layover night at Black Horse Mine for Baldy" },
            "9-8": { score: 1.0, note: "Includes a layover night at Copper Park for Baldy" }
          }
        },
        {
          id: "milder_camps",
          label: "Prefer Lower Camp Elevations & Fewer Dry Nights",
          hint: "Easier sleeping temps and less altitude than 10,500'+ high camps",
          weight: 1.9,
          affinities: {
            "9-2": { score: 0.9, note: "Moderate camp elevations (6,729'–9,343') & 1 dry night" },
            "9-7": { score: 0.85, note: "Moderate camp elevations (7,260'–8,412') & 1 dry night" },
            "9-4": { score: 0.8, note: "Lower camp elevations (7,221'–8,126') & 1 dry night" },
            "9-5": { score: 0.8, note: "Lower camp elevations (6,968'–8,280') & 1 dry night" },
            "9-8": { score: 0.45, note: "High Baldy base camp at Copper Park (10,534'), only 1 dry night" },
            "9-6": { score: 0.35, note: "High camps (7,739'–10,580') & dry nights at Carson Meadows/Divide" },
            "9-1": { score: 0.25, note: "2 dry nights at Black Horse Mine (10,820')" },
            "9-3": { score: 0.2, note: "Highest camp elevation of C/R treks: Mount Phillips dry camp (11,706')" }
          }
        },
        {
          id: "none",
          label: "No special comfort preferences — I'm ready for anything!",
          hint: "Keep all comfort trade-offs neutral",
          exclusive: true,
          weight: 0,
          affinities: {}
        }
      ]
    }
  ];
})();
