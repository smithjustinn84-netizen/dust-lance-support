// Made by dust-lance-godot/guide/guide.gd from the game's own tables. Don't edit it by hand.
const GAME = {
 "pilots": [
  {
   "id": "kite",
   "kind": "scout",
   "name": "Kite",
   "role": "Scout",
   "style": 0,
   "color": "#66f1db",
   "x": -8.2,
   "y": 32.0,
   "move": "sprint",
   "ability": "ripsaw",
   "ultimate": "ghost",
   "skill": "Scan",
   "icon": "scan",
   "cooldown": 13.0,
   "brief": "Marks enemies through rock for Pike. Fast enough to get behind the line."
  },
  {
   "id": "bull",
   "kind": "heavy",
   "name": "Bull",
   "role": "Heavy",
   "style": 1,
   "color": "#ffc15c",
   "x": 0.0,
   "y": 28.5,
   "move": "taunt",
   "ability": "harpoon",
   "ultimate": "quake",
   "skill": "Guard",
   "icon": "guard",
   "cooldown": 15.0,
   "brief": "Draws fire and blocks 69% of damage. The Shield array extends protection to nearby allies."
  },
  {
   "id": "pike",
   "kind": "siege",
   "name": "Pike",
   "role": "Siege",
   "style": 2,
   "color": "#c6b1ff",
   "x": 8.2,
   "y": 33.2,
   "move": "jump",
   "ability": "longshot",
   "ultimate": "starfall",
   "skill": "Salvo",
   "icon": "salvo",
   "cooldown": 13.0,
   "brief": "Fires over ridges at spotted targets. Keep at least 8 m away."
  }
 ],
 "units": {
  "scout": {
   "hp": 132,
   "speed": 7.5,
   "range": 13.0,
   "vision": 21.0,
   "cycle": 1.05,
   "damage": 10.0,
   "heat": 12.0,
   "turn": 4.8,
   "gun": "burst",
   "role": "Scout",
   "beats": "siege"
  },
  "heavy": {
   "hp": 236,
   "speed": 4.8,
   "range": 15.0,
   "vision": 18.0,
   "cycle": 2.1,
   "damage": 24.0,
   "heat": 22.0,
   "turn": 2.3,
   "gun": "cannon",
   "role": "Heavy",
   "beats": "scout"
  },
  "siege": {
   "hp": 147,
   "speed": 4.3,
   "range": 28.0,
   "vision": 12.0,
   "cycle": 3.6,
   "damage": 37.0,
   "heat": 33.0,
   "turn": 1.9,
   "gun": "rocket",
   "role": "Siege",
   "beats": "heavy"
  },
  "warlord": {
   "hp": 620,
   "speed": 2.3,
   "range": 20.0,
   "vision": 27.0,
   "cycle": 2.9,
   "damage": 42.0,
   "heat": 0.0,
   "turn": 0.91,
   "gun": "cannon",
   "role": "Warlord",
   "beats": "-"
  },
  "turret": {
   "hp": 135,
   "speed": 0.0,
   "range": 17.0,
   "vision": 21.0,
   "cycle": 1.55,
   "damage": 16.0,
   "heat": 0.0,
   "turn": 3.5,
   "gun": "burst",
   "role": "Turret",
   "beats": "-"
  },
  "sensor": {
   "hp": 92,
   "speed": 0.0,
   "range": 0.0,
   "vision": 32.0,
   "cycle": 0.0,
   "damage": 0.0,
   "heat": 0.0,
   "turn": 0.0,
   "gun": "",
   "role": "Sensor",
   "beats": "-"
  },
  "beacon": {
   "hp": 115,
   "speed": 0.0,
   "range": 0.0,
   "vision": 12.0,
   "cycle": 0.0,
   "damage": 0.0,
   "heat": 0.0,
   "turn": 0.0,
   "gun": "",
   "role": "Coolant",
   "beats": "-"
  },
  "scrambler": {
   "hp": 115,
   "speed": 0.0,
   "range": 0.0,
   "vision": 18.0,
   "cycle": 0.0,
   "damage": 0.0,
   "heat": 0.0,
   "turn": 0.0,
   "gun": "",
   "role": "Jammer",
   "beats": "-"
  },
  "barricade": {
   "hp": 320,
   "speed": 0.0,
   "range": 0.0,
   "vision": 7.0,
   "cycle": 0.0,
   "damage": 0.0,
   "heat": 0.0,
   "turn": 0.0,
   "gun": "",
   "role": "Barricade",
   "beats": "-"
  },
  "jammer": {
   "hp": 188,
   "speed": 0.0,
   "range": 0.0,
   "vision": 16.0,
   "cycle": 0.0,
   "damage": 0.0,
   "heat": 0.0,
   "turn": 0.0,
   "gun": "",
   "role": "Jammer",
   "beats": "-"
  },
  "hauler": {
   "hp": 210,
   "speed": 1.24,
   "range": 0.0,
   "vision": 12.0,
   "cycle": 0.0,
   "damage": 0.0,
   "heat": 0.0,
   "turn": 0.0,
   "gun": "",
   "role": "Hauler",
   "beats": "-"
  },
  "crawler": {
   "hp": 450,
   "speed": 4.7,
   "range": 10.0,
   "vision": 17.0,
   "cycle": 2.4,
   "damage": 13.0,
   "heat": 0.0,
   "turn": 3.5,
   "gun": "cannon",
   "role": "Mule",
   "beats": "-"
  },
  "ship": {
   "hp": 1000,
   "speed": 0.0,
   "range": 14.0,
   "vision": 19.0,
   "cycle": 1.55,
   "damage": 22.0,
   "heat": 0.0,
   "turn": 4.0,
   "gun": "cannon",
   "role": "Rook",
   "beats": "-"
  }
 },
 "frames": {
  "scout": {
   "capacity": 8,
   "stock": 2,
   "stock_mount": "Rapid",
   "mounts": [
    "Rapid",
    "Precision"
   ]
  },
  "heavy": {
   "capacity": 12,
   "stock": 4,
   "stock_mount": "Cannon",
   "mounts": [
    "Rapid",
    "Cannon"
   ]
  },
  "siege": {
   "capacity": 10,
   "stock": 4,
   "stock_mount": "Missile",
   "mounts": [
    "Missile",
    "Precision"
   ]
  }
 },
 "mounts": {
  "scout": {
   "id": "needle",
   "name": "Rail cradle",
   "saving": 1,
   "cost": 36
  },
  "heavy": {
   "id": "crown",
   "name": "Recoil frame",
   "saving": 2,
   "cost": 48
  },
  "siege": {
   "id": "tempest",
   "name": "Split magazine",
   "saving": 2,
   "cost": 42
  }
 },
 "mods": [
  {
   "id": "armor",
   "tons": 4,
   "frames": [
    "heavy"
   ],
   "icon": "guard",
   "name": "Ablative plate",
   "short": "Armor",
   "cost": 14,
   "copy": "Adds 45 hull and reduces incoming damage by 12%.",
   "requires": ""
  },
  {
   "id": "coil",
   "tons": 3,
   "icon": "surge",
   "name": "Hot coils",
   "short": "Power",
   "cost": 17,
   "copy": "Raises weapon damage by 30%. Shots add 12% more heat.",
   "frames": [],
   "requires": ""
  },
  {
   "id": "sink",
   "tons": 2,
   "icon": "vent",
   "name": "Radiator",
   "short": "Cooling",
   "cost": 13,
   "copy": "Cools 65% faster. Burst generates half the extra heat.",
   "frames": [],
   "requires": ""
  },
  {
   "id": "link",
   "tons": 2,
   "frames": [
    "scout",
    "siege"
   ],
   "icon": "scan",
   "name": "Firelink",
   "short": "Range",
   "cost": 16,
   "copy": "Adds 4 m of range and sight. Scan and Salvo recharge 25% faster.",
   "requires": ""
  },
  {
   "id": "jets",
   "frames": [
    "scout"
   ],
   "tons": 2,
   "icon": "advance",
   "name": "Vector jets",
   "short": "Evade",
   "cost": 26,
   "copy": "Take 45% less damage while sprinting. Protection ends when you stop.",
   "requires": ""
  },
  {
   "id": "aegis",
   "frames": [
    "heavy"
   ],
   "tons": 3,
   "icon": "shield",
   "name": "Shield array",
   "short": "Shield",
   "cost": 32,
   "copy": "Allies within 10 m take 20% less damage, 40% during Guard. Offline in service or shutdown.",
   "requires": ""
  },
  {
   "id": "cluster",
   "frames": [
    "siege"
   ],
   "requires": "Missile",
   "tons": 3,
   "icon": "salvo",
   "name": "Cluster shells",
   "short": "Splash",
   "cost": 30,
   "copy": "Missiles only. Both Salvo rounds splash 35% damage within 11 m."
  }
 ],
 "stock": {
  "scout": "Twin SMGs",
  "heavy": "Siege cannon",
  "siege": "Mortar pods"
 },
 "guns": [
  {
   "pilot": "kite",
   "id": "",
   "name": "Twin SMGs",
   "dps": 9.52380952380952,
   "heat": 11.4285714285714,
   "range": 13.0,
   "tons": 2,
   "text": "",
   "site": "",
   "limit": 0.0,
   "burst": 89,
   "cooled": 65
  },
  {
   "pilot": "kite",
   "id": "wasp",
   "name": "Wasp rotary",
   "dps": 13.2352941176471,
   "heat": 11.7647058823529,
   "range": 12.0,
   "tons": 2,
   "text": "Close-range shredder",
   "site": "",
   "limit": 0.0,
   "burst": 83,
   "cooled": 59
  },
  {
   "pilot": "kite",
   "id": "needle",
   "name": "Needle rail",
   "dps": 15.0877192982456,
   "heat": 13.6842105263158,
   "range": 25.0,
   "tons": 5,
   "text": "Weak inside 8 m",
   "site": "Switchback",
   "limit": 12.0,
   "burst": 100,
   "cooled": 95
  },
  {
   "pilot": "kite",
   "id": "viper",
   "name": "Viper chain gun",
   "dps": 16.6666666666667,
   "heat": 16.6666666666667,
   "range": 16.0,
   "tons": 4,
   "text": "Rapid fire · high heat",
   "site": "Relay Ridge",
   "limit": 10.0,
   "burst": 100,
   "cooled": 100
  },
  {
   "pilot": "kite",
   "id": "arc",
   "name": "Static lance",
   "dps": 10.952380952381,
   "heat": 10.0,
   "range": 20.0,
   "tons": 4,
   "text": "Delays enemy fire by 0.55s",
   "site": "Salt Kilns",
   "limit": 17.0,
   "burst": 82,
   "cooled": 60
  },
  {
   "pilot": "kite",
   "id": "fang",
   "name": "Fang repeater",
   "dps": 13.5416666666667,
   "heat": 11.4583333333333,
   "range": 14.0,
   "tons": 3,
   "text": "+40% damage from behind",
   "site": "Red Divide",
   "limit": 11.0,
   "burst": 83,
   "cooled": 59
  },
  {
   "pilot": "bull",
   "id": "",
   "name": "Siege cannon",
   "dps": 11.4285714285714,
   "heat": 10.4761904761905,
   "range": 15.0,
   "tons": 4,
   "text": "",
   "site": "",
   "limit": 0.0,
   "burst": 86,
   "cooled": 64
  },
  {
   "pilot": "bull",
   "id": "wasp",
   "name": "Wasp rotary",
   "dps": 13.2352941176471,
   "heat": 11.7647058823529,
   "range": 12.0,
   "tons": 2,
   "text": "Close-range shredder",
   "site": "",
   "limit": 0.0,
   "burst": 83,
   "cooled": 59
  },
  {
   "pilot": "bull",
   "id": "hammer",
   "name": "Hammer 90",
   "dps": 14.0425531914894,
   "heat": 10.2127659574468,
   "range": 18.0,
   "tons": 5,
   "text": "Heavy direct fire",
   "site": "",
   "limit": 0.0,
   "burst": 91,
   "cooled": 67
  },
  {
   "pilot": "bull",
   "id": "viper",
   "name": "Viper chain gun",
   "dps": 16.6666666666667,
   "heat": 16.6666666666667,
   "range": 16.0,
   "tons": 4,
   "text": "Rapid fire · high heat",
   "site": "Relay Ridge",
   "limit": 10.0,
   "burst": 100,
   "cooled": 100
  },
  {
   "pilot": "bull",
   "id": "fang",
   "name": "Fang repeater",
   "dps": 13.5416666666667,
   "heat": 11.4583333333333,
   "range": 14.0,
   "tons": 3,
   "text": "+40% damage from behind",
   "site": "Red Divide",
   "limit": 11.0,
   "burst": 83,
   "cooled": 59
  },
  {
   "pilot": "bull",
   "id": "crown",
   "name": "Crown breaker",
   "dps": 17.0588235294118,
   "heat": 13.5294117647059,
   "range": 21.0,
   "tons": 8,
   "text": "Pierces front armor · high heat",
   "site": "Iron Gate",
   "limit": 0.0,
   "burst": 100,
   "cooled": 100
  },
  {
   "pilot": "pike",
   "id": "",
   "name": "Mortar pods",
   "dps": 10.2777777777778,
   "heat": 9.16666666666667,
   "range": 28.0,
   "tons": 4,
   "text": "",
   "site": "",
   "limit": 0.0,
   "burst": 94,
   "cooled": 70
  },
  {
   "pilot": "pike",
   "id": "comet",
   "name": "Comet rack",
   "dps": 12.5714285714286,
   "heat": 8.85714285714286,
   "range": 27.0,
   "tons": 4,
   "text": "Arcs over cover",
   "site": "",
   "limit": 0.0,
   "burst": 81,
   "cooled": 57
  },
  {
   "pilot": "pike",
   "id": "needle",
   "name": "Needle rail",
   "dps": 15.0877192982456,
   "heat": 13.6842105263158,
   "range": 25.0,
   "tons": 5,
   "text": "Weak inside 8 m",
   "site": "Switchback",
   "limit": 12.0,
   "burst": 100,
   "cooled": 86
  },
  {
   "pilot": "pike",
   "id": "tempest",
   "name": "Tempest rack",
   "dps": 15.2941176470588,
   "heat": 12.9411764705882,
   "range": 32.0,
   "tons": 6,
   "text": "Arcs over cover · high heat",
   "site": "The Long Cut",
   "limit": 25.0,
   "burst": 100,
   "cooled": 94
  },
  {
   "pilot": "pike",
   "id": "arc",
   "name": "Static lance",
   "dps": 10.952380952381,
   "heat": 10.0,
   "range": 20.0,
   "tons": 4,
   "text": "Delays enemy fire by 0.55s",
   "site": "Salt Kilns",
   "limit": 17.0,
   "burst": 75,
   "cooled": 53
  }
 ],
 "crews": {
  "kestrel": {
   "name": "Rangers",
   "price": 0,
   "pitch": "One drop per contract. Equipping a recovered gun activates the pilot’s unique trait.",
   "drops": 1,
   "mechs": [
    {
     "model": "kite",
     "name": "Kite",
     "kind": "scout",
     "role": "Scout",
     "color": "#66f1db",
     "brief": "Marks enemies through rock for Pike. Fast enough to get behind the line.",
     "skill": "Scan",
     "move": "sprint",
     "cooldown": 13.0,
     "ability": {
      "name": "Ripsaw",
      "text": "Flies out and back. Every enemy in its way is hit twice, the second time from behind.",
      "heat": 14.0,
      "cooldown": 18.0
     },
     "ultimate": {
      "name": "Ghost run",
      "text": "Cuts from enemy to enemy. Nothing can hit a ghost.",
      "heat": 50.0,
      "cooldown": 110.0
     },
     "who": "Juno Reyes",
     "bio": "Used to race survey skiffs through this pass. Still owes Bull a windshield.",
     "quirk": "Daredevil",
     "bonus": "extra damage on side and rear hits"
    },
    {
     "model": "bull",
     "name": "Bull",
     "kind": "heavy",
     "role": "Heavy",
     "color": "#ffc15c",
     "brief": "Draws fire and blocks 69% of damage. The Shield array extends protection to nearby allies.",
     "skill": "Guard",
     "move": "taunt",
     "cooldown": 15.0,
     "ability": {
      "name": "Harpoon",
      "text": "Drags the first mech it meets to Bull and holds it. Stops a hauler.",
      "heat": 16.0,
      "cooldown": 22.0
     },
     "ultimate": {
      "name": "Quake",
      "text": "One stomp shakes the ground and stuns everyone near.",
      "heat": 50.0,
      "cooldown": 110.0
     },
     "who": "Idris Okafor",
     "bio": "Ran the night shift at a rescue yard. Counts every pilot back in before he eats.",
     "quirk": "Guardian",
     "bonus": "less frontal damage while holding ground"
    },
    {
     "model": "pike",
     "name": "Pike",
     "kind": "siege",
     "role": "Siege",
     "color": "#c6b1ff",
     "brief": "Fires over ridges at spotted targets. Keep at least 8 m away.",
     "skill": "Salvo",
     "move": "jump",
     "cooldown": 13.0,
     "ability": {
      "name": "Longshot",
      "text": "Goes through every enemy in the line. The farther away, the harder it hits.",
      "heat": 26.0,
      "cooldown": 26.0
     },
     "ultimate": {
      "name": "Starfall",
      "text": "Four volleys of rockets on every enemy at once.",
      "heat": 50.0,
      "cooldown": 110.0
     },
     "who": "Mei Sato",
     "bio": "Builds radios from enemy rangefinders. Keeps a notebook of every shot she’s missed.",
     "quirk": "Gunsmith",
     "bonus": "less weapon heat"
    }
   ]
  },
  "engineers": {
   "name": "Engineers",
   "price": 60,
   "pitch": "Two drops per contract. Pilots have no traits. They fire 20% faster within 11 m of a landed drop, up to 35% at Ace.",
   "drops": 2,
   "mechs": [
    {
     "model": "heron",
     "name": "Heron",
     "kind": "scout",
     "role": "Scout",
     "color": "#b6e34a",
     "brief": "Marks enemies through rock for Marlin. Fast enough to get behind the line.",
     "skill": "Scan",
     "move": "sprint",
     "cooldown": 13.0,
     "ability": {
      "name": "Lifeline",
      "text": "A cable repairs the most damaged pilot, wherever they are.",
      "heat": 16.0,
      "cooldown": 24.0
     },
     "ultimate": {
      "name": "Double shift",
      "text": "Repairs and cools everyone, and doubles their rate of fire.",
      "heat": 50.0,
      "cooldown": 110.0
     },
     "who": "Tess Varga",
     "bio": "Drove tower cranes until the towers stopped going up. Still hums while she lifts.",
     "quirk": "",
     "bonus": ""
    },
    {
     "model": "crab",
     "name": "Crab",
     "kind": "heavy",
     "role": "Heavy",
     "color": "#7aa5ff",
     "brief": "Draws fire and blocks 69% of damage. The Shield array extends protection to nearby allies.",
     "skill": "Guard",
     "move": "taunt",
     "cooldown": 15.0,
     "ability": {
      "name": "Magnet",
      "text": "Drags every enemy around in and holds them there.",
      "heat": 18.0,
      "cooldown": 24.0
     },
     "ultimate": {
      "name": "Floodgate",
      "text": "A wave rolls up the field and carries every enemy back.",
      "heat": 50.0,
      "cooldown": 110.0
     },
     "who": "Anton Bell",
     "bio": "Built flood barriers on the coast. Says enemy fire is only weather.",
     "quirk": "",
     "bonus": ""
    },
    {
     "model": "marlin",
     "name": "Marlin",
     "kind": "siege",
     "role": "Siege",
     "color": "#ff8ec4",
     "brief": "Fires over ridges at spotted targets. Keep at least 8 m away.",
     "skill": "Salvo",
     "move": "jump",
     "cooldown": 13.0,
     "ability": {
      "name": "Chain lightning",
      "text": "Jumps from enemy to enemy and delays their fire.",
      "heat": 22.0,
      "cooldown": 22.0
     },
     "ultimate": {
      "name": "Thunderhead",
      "text": "A storm strikes every enemy, again and again.",
      "heat": 50.0,
      "cooldown": 110.0
     },
     "who": "Noor Haddad",
     "bio": "Surveyed this basin for the railway. Knows every ridge to the nearest meter.",
     "quirk": "",
     "bonus": ""
    }
   ]
  }
 },
 "mercs": [
  {
   "model": "ram",
   "name": "Ram",
   "kind": "heavy",
   "role": "Heavy",
   "color": "#f2f5ff",
   "brief": "Slams into her target for heavy damage through any armor, shoves it back and holds its fire. She has no Guard, and stays put while she holds a position.",
   "skill": "Charge",
   "move": "jump",
   "cooldown": 11.0,
   "ability": {
    "name": "Whirlwind",
    "text": "Spins into the nearest enemies and cuts everyone around her. She is braced until it ends.",
    "heat": 18.0,
    "cooldown": 20.0
   },
   "ultimate": {
    "name": "Last stand",
    "text": "Draws all fire and can’t be knocked out. She fires twice as fast, and every hit repairs her.",
    "heat": 50.0,
    "cooldown": 110.0
   },
   "who": "Renata Duarte",
   "bio": "The fourth Ranger. Held Iron Gate alone for two years. Cal rebuilt her a frame that points the right way.",
   "quirk": "Headstrong",
   "bonus": "extra Charge damage",
   "price": 100,
   "pitch": "Trades Guard for Charge, and Taunt for jump jets. She runs down enemies 5 to 20 m away, hits through front armor, shoves them back and holds their fire. Her armor braces for 2.6 s, less than Bull’s Guard."
  }
 ],
 "drops": [
  {
   "kind": "turret",
   "name": "Sentry",
   "icon": "turret",
   "price": 6,
   "copy": "Automatic fire within 17 m."
  },
  {
   "kind": "sensor",
   "name": "Relay",
   "icon": "scan",
   "price": 4,
   "copy": "Enemies within 32 m take 15% more damage. Spots them through rock."
  },
  {
   "kind": "beacon",
   "name": "Cooler",
   "icon": "vent",
   "price": 4,
   "copy": "Doubles cooling within 11 m."
  },
  {
   "kind": "scrambler",
   "name": "Jammer",
   "icon": "scan",
   "price": 5,
   "unlock": 20,
   "from": 3,
   "copy": "Enemies within 18 m take 35% longer to reload."
  },
  {
   "kind": "barricade",
   "name": "Barricade",
   "icon": "guard",
   "price": 4,
   "unlock": 20,
   "from": 4,
   "copy": "Pilots within 7 m behind it take 48% less direct fire from uphill."
  }
 ],
 "calls": [
  {
   "id": "burst",
   "role": "",
   "name": "Burst",
   "short": "BURST",
   "copy": "All three fire twice as fast. It builds heat, and a pilot at 100% shuts down.",
   "aim": "",
   "go": "",
   "need": 0,
   "unit": "",
   "feat": ""
  },
  {
   "id": "strike",
   "role": "crowd",
   "name": "Airstrike",
   "short": "STRIKE",
   "copy": "Four bombs in a lane. The more enemies it catches, the harder they hit.",
   "aim": "Tap where the bombs should land.",
   "go": "Release to bomb · %d in the lane",
   "need": 1,
   "unit": "win",
   "feat": "Win your first contract"
  },
  {
   "id": "smoke",
   "role": "crowd",
   "name": "Smoke screen",
   "short": "SMOKE",
   "copy": "A cloud that hides pilots and blinds enemies inside it. Artillery still hurts.",
   "aim": "Tap where the smoke should rise.",
   "go": "Release for smoke · Machines inside: %d",
   "need": 3,
   "unit": "clean wins",
   "feat": "Win 3 contracts in a row with nobody ejected"
  },
  {
   "id": "emp",
   "role": "crowd",
   "name": "EMP",
   "short": "EMP",
   "copy": "Freezes a wide area. Enemies can’t turn, walk or fire. Get behind them.",
   "aim": "Tap where the EMP should hit.",
   "go": "Release to freeze · Enemies inside: %d",
   "need": 40,
   "unit": "flank hits",
   "feat": "Land 40 side or rear hits"
  },
  {
   "id": "supply",
   "role": "",
   "name": "Supply drop",
   "short": "SUPPLY",
   "copy": "A crate with parts, and room for one more field drop. Pip fetches it.",
   "aim": "Tap where the crate should land.",
   "go": "",
   "need": 120,
   "unit": "parts salvaged",
   "feat": "Salvage 120 parts"
  },
  {
   "id": "swarm",
   "role": "boss",
   "name": "Nano swarm",
   "short": "SWARM",
   "copy": "Tiny drones cling to your pilots and mend their hull while they fight on.",
   "aim": "Tap the pilots to mend.",
   "go": "Release the swarm · Pilots inside: %d",
   "need": 6,
   "unit": "rejoins",
   "feat": "Bring pilots back from repairs 6 times"
  },
  {
   "id": "ward",
   "role": "boss",
   "name": "Energy shield",
   "short": "SHIELD",
   "copy": "A bubble that stops shots from outside until it has soaked up its limit. Artillery and big targets hardly wear it down.",
   "aim": "Tap where the shield should stand.",
   "go": "Release to raise it · Pilots inside: %d",
   "need": 1,
   "unit": "clean Iron Gate",
   "feat": "Win Iron Gate with nobody ejected"
  },
  {
   "id": "orbital",
   "role": "boss",
   "name": "Orbital strike",
   "short": "ORBITAL",
   "copy": "A beam that burns one spot and melts big targets. Whoever stays in it overheats and shuts down.",
   "aim": "Tap where the beam should burn.",
   "go": "Release to fire · Enemies inside: %d",
   "need": 2,
   "unit": "Iron Gates",
   "feat": "Win Iron Gate twice"
  }
 ],
 "roles": {
  "crowd": "Best against crowds",
  "boss": "Best against bosses",
  "": "Good in any fight"
 },
 "doctrines": [
  {
   "id": "objective",
   "name": "Objective",
   "icon": "flag",
   "go": "Going for the objective",
   "copy": "Go straight for what the contract is about."
  },
  {
   "id": "blitz",
   "name": "Blitz",
   "icon": "advance",
   "go": "Charging in",
   "copy": "Charge in close and circle to the side and rear armor."
  },
  {
   "id": "overwatch",
   "name": "Overwatch",
   "icon": "radar",
   "go": "Letting them come",
   "copy": "Hold back, take cover and let them come."
  },
  {
   "id": "focus",
   "name": "Focus Fire",
   "icon": "target",
   "go": "One target at a time",
   "copy": "All three hunt the same enemy until it falls."
  },
  {
   "id": "cull",
   "name": "Cull",
   "icon": "salvo",
   "go": "Picking off the weak",
   "copy": "Each pilot finishes off the weakest enemy in range."
  }
 ],
 "sites": [
  {
   "x": 50.0,
   "y": 86.0,
   "facility": "Rook depot",
   "effect": "Field drops cost 1 part less"
  },
  {
   "x": 24.0,
   "y": 63.0,
   "facility": "Signal tower",
   "effect": "Kite scans for 8s instead of 5s"
  },
  {
   "x": 76.0,
   "y": 63.0,
   "facility": "Fuel station",
   "effect": "Sprint recharges in 7s instead of 11s"
  },
  {
   "x": 24.0,
   "y": 35.0,
   "facility": "Heat exchanger",
   "effect": "Sprint costs 10 heat instead of 20"
  },
  {
   "x": 76.0,
   "y": 35.0,
   "facility": "Motor pool",
   "effect": "Mule starts with 25% more hull"
  },
  {
   "x": 50.0,
   "y": 12.0,
   "facility": "Iron Gate",
   "effect": "Break through to the next patrol"
  }
 ],
 "links": [
  [
   0,
   1
  ],
  [
   0,
   2
  ],
  [
   1,
   3
  ],
  [
   2,
   4
  ],
  [
   3,
   5
  ],
  [
   4,
   5
  ]
 ],
 "advantage": [
  "",
  "Gate artillery fires every 11s instead of 7s",
  "One less scout in the Warlord’s escort"
 ],
 "growth": [
  {
   "hull": 100,
   "damage": 100
  },
  {
   "hull": 117,
   "damage": 108
  },
  {
   "hull": 135,
   "damage": 116
  },
  {
   "hull": 152,
   "damage": 123
  },
  {
   "hull": 170,
   "damage": 130
  },
  {
   "hull": 187,
   "damage": 137
  }
 ],
 "contracts": [
  {
   "name": "Switchback",
   "goal": "Break the blockade",
   "type": "clear",
   "pay": 9,
   "bonus": 4,
   "condition": "Land three flank or rear shots",
   "accent": "#ffb544",
   "mortar": 0.0,
   "enemies": [
    [
     "scout",
     23.7,
     30.3
    ],
    [
     "heavy",
     50.0,
     33.1
    ],
    [
     "siege",
     75.7,
     24.3
    ]
   ],
   "gun": [
    "e2",
    "needle",
    12.0
   ],
   "waves": [
    {
     "at": 10.0,
     "foes": [
      [
       "scout",
       20.7,
       19.8
      ],
      [
       "heavy",
       71.0,
       22.8
      ]
     ]
    }
   ],
   "pushes": [],
   "cover": [
    [
     17.4,
     52.6
    ],
    [
     67.7,
     36.2
    ]
   ],
   "relays": [],
   "cache": [
    17.1,
    37.7
   ]
  },
  {
   "name": "Relay Ridge",
   "goal": "Hold both relays",
   "type": "link",
   "pay": 10,
   "bonus": 5,
   "condition": "Link both in under 45s",
   "accent": "#69dacb",
   "mortar": 0.0,
   "enemies": [
    [
     "turret",
     50.0,
     27.3
    ],
    [
     "scout",
     74.0,
     43.7
    ],
    [
     "heavy",
     35.0,
     36.2
    ]
   ],
   "gun": [
    "e1",
    "viper",
    10.0
   ],
   "waves": [
    {
     "at": 8.0,
     "foes": [
      [
       "scout",
       14.1,
       21.3
      ],
      [
       "scout",
       85.9,
       22.8
      ]
     ]
    }
   ],
   "pushes": [
    {
     "at": 7.0,
     "lull": 3.0,
     "foes": [
      [
       "heavy",
       26.0,
       19.8
      ],
      [
       "scout",
       82.9,
       19.8
      ]
     ]
    },
    {
     "at": 18.0,
     "lull": 3.0,
     "foes": [
      [
       "heavy",
       76.9,
       19.8
      ],
      [
       "scout",
       17.1,
       19.8
      ]
     ]
    }
   ],
   "cover": [
    [
     32.0,
     48.2
    ],
    [
     82.3,
     43.7
    ]
   ],
   "relays": [
    [
     18.6,
     36.4
    ],
    [
     79.9,
     33.5
    ]
   ],
   "cache": []
  },
  {
   "name": "The Long Cut",
   "goal": "Protect the crawler",
   "type": "defend",
   "pay": 13,
   "bonus": 6,
   "condition": "Keep Mule above 75% hull",
   "accent": "#fca452",
   "mortar": 0.0,
   "enemies": [
    [
     "scout",
     20.1,
     34.7
    ],
    [
     "scout",
     79.9,
     31.7
    ],
    [
     "heavy",
     56.0,
     28.8
    ]
   ],
   "gun": [
    "e4",
    "tempest",
    25.0
   ],
   "waves": [
    {
     "at": 11.0,
     "foes": [
      [
       "scout",
       41.0,
       24.3
      ],
      [
       "siege",
       14.1,
       19.1
      ],
      [
       "heavy",
       79.9,
       18.3
      ]
     ]
    },
    {
     "at": 26.0,
     "foes": [
      [
       "scout",
       87.4,
       57.1
      ],
      [
       "heavy",
       50.0,
       27.3
      ],
      [
       "scout",
       12.6,
       58.6
      ]
     ]
    }
   ],
   "pushes": [],
   "cover": [
    [
     18.6,
     60.1
    ],
    [
     59.9,
     52.6
    ]
   ],
   "relays": [],
   "cache": [
    74.0,
    45.9
   ]
  },
  {
   "name": "Salt Kilns",
   "goal": "Silence the jammers",
   "type": "jam",
   "pay": 13,
   "bonus": 6,
   "condition": "Field clear in under 45s with no ejections",
   "accent": "#9be8e1",
   "mortar": 8.0,
   "enemies": [
    [
     "jammer",
     20.1,
     26.5
    ],
    [
     "jammer",
     79.6,
     27.3
    ],
    [
     "heavy",
     57.5,
     38.5
    ],
    [
     "scout",
     23.1,
     40.7
    ],
    [
     "siege",
     56.0,
     19.8
    ]
   ],
   "gun": [
    "e0",
    "arc",
    17.0
   ],
   "waves": [],
   "pushes": [
    {
     "at": 2.0,
     "lull": 9.0,
     "foes": [
      [
       "scout",
       82.9,
       22.8
      ],
      [
       "scout",
       17.1,
       24.3
      ]
     ]
    }
   ],
   "cover": [
    [
     56.0,
     49.6
    ],
    [
     14.1,
     40.7
    ]
   ],
   "relays": [],
   "cache": []
  },
  {
   "name": "Red Divide",
   "goal": "Stop the convoy",
   "type": "convoy",
   "pay": 14,
   "bonus": 7,
   "condition": "Stop both haulers in under 30s",
   "accent": "#ef8458",
   "mortar": 12.0,
   "enemies": [
    [
     "heavy",
     50.0,
     39.2
    ],
    [
     "scout",
     20.1,
     40.7
    ],
    [
     "turret",
     74.0,
     24.3
    ],
    [
     "scout",
     32.0,
     27.3
    ],
    [
     "hauler",
     16.2,
     19.1
    ]
   ],
   "gun": [
    "e1",
    "fang",
    11.0
   ],
   "waves": [
    {
     "at": 12.0,
     "foes": [
      [
       "heavy",
       76.9,
       31.7
      ],
      [
       "scout",
       17.1,
       21.3
      ],
      [
       "hauler",
       83.8,
       19.1
      ]
     ]
    }
   ],
   "pushes": [],
   "cover": [
    [
     30.8,
     31.7
    ],
    [
     69.2,
     31.7
    ],
    [
     50.0,
     52.3
    ]
   ],
   "relays": [],
   "cache": [
    20.1,
    52.6
   ]
  },
  {
   "name": "Iron Gate",
   "goal": "Destroy the Warlord",
   "type": "boss",
   "pay": 20,
   "bonus": 8,
   "condition": "No ejections · Retreats allowed",
   "accent": "#f37b54",
   "mortar": 7.0,
   "enemies": [
    [
     "warlord",
     50.0,
     30.3
    ],
    [
     "turret",
     18.0,
     27.3
    ],
    [
     "turret",
     82.0,
     27.3
    ]
   ],
   "gun": [
    "e0",
    "crown",
    0.0
   ],
   "waves": [],
   "pushes": [
    {
     "at": 1.0,
     "lull": 8.0,
     "foes": [
      [
       "scout",
       23.1,
       21.3
      ],
      [
       "scout",
       76.9,
       21.3
      ]
     ]
    }
   ],
   "cover": [
    [
     20.1,
     55.6
    ],
    [
     65.0,
     34.7
    ]
   ],
   "relays": [],
   "cache": []
  },
  {
   "name": "Switchback",
   "goal": "Break the blockade",
   "type": "clear",
   "pay": 9,
   "bonus": 4,
   "condition": "Land three flank or rear shots",
   "accent": "#ffb544",
   "mortar": 0.0,
   "enemies": [
    [
     "scout",
     76.3,
     30.3
    ],
    [
     "heavy",
     50.0,
     33.1
    ],
    [
     "siege",
     24.3,
     24.3
    ],
    [
     "turret",
     79.9,
     21.3
    ]
   ],
   "gun": [
    "e2",
    "needle",
    12.0
   ],
   "waves": [
    {
     "at": 10.0,
     "foes": [
      [
       "scout",
       79.3,
       19.8
      ],
      [
       "heavy",
       29.0,
       22.8
      ]
     ]
    }
   ],
   "pushes": [],
   "cover": [
    [
     80.2,
     59.2
    ],
    [
     32.3,
     36.2
    ]
   ],
   "relays": [],
   "cache": [
    82.9,
    37.7
   ]
  },
  {
   "name": "Relay Ridge",
   "goal": "Hold both relays",
   "type": "link",
   "pay": 10,
   "bonus": 5,
   "condition": "Link both in under 45s",
   "accent": "#69dacb",
   "mortar": 0.0,
   "enemies": [
    [
     "turret",
     50.0,
     27.3
    ],
    [
     "scout",
     26.0,
     43.7
    ],
    [
     "heavy",
     65.0,
     36.2
    ]
   ],
   "gun": [
    "e1",
    "viper",
    10.0
   ],
   "waves": [
    {
     "at": 8.0,
     "foes": [
      [
       "heavy",
       85.9,
       21.3
      ],
      [
       "scout",
       14.1,
       22.8
      ]
     ]
    }
   ],
   "pushes": [
    {
     "at": 7.0,
     "lull": 3.0,
     "foes": [
      [
       "heavy",
       74.0,
       19.8
      ],
      [
       "scout",
       17.1,
       19.8
      ]
     ]
    },
    {
     "at": 18.0,
     "lull": 3.0,
     "foes": [
      [
       "heavy",
       23.1,
       19.8
      ],
      [
       "scout",
       82.9,
       19.8
      ]
     ]
    }
   ],
   "cover": [
    [
     68.0,
     48.2
    ],
    [
     17.7,
     43.7
    ]
   ],
   "relays": [
    [
     20.1,
     33.5
    ],
    [
     81.4,
     36.4
    ]
   ],
   "cache": []
  },
  {
   "name": "The Long Cut",
   "goal": "Protect the crawler",
   "type": "defend",
   "pay": 13,
   "bonus": 6,
   "condition": "Keep Mule above 75% hull",
   "accent": "#fca452",
   "mortar": 0.0,
   "enemies": [
    [
     "scout",
     79.9,
     34.7
    ],
    [
     "scout",
     20.1,
     31.7
    ],
    [
     "heavy",
     44.0,
     28.8
    ]
   ],
   "gun": [
    "e4",
    "tempest",
    25.0
   ],
   "waves": [
    {
     "at": 11.0,
     "foes": [
      [
       "scout",
       59.0,
       24.3
      ],
      [
       "siege",
       85.9,
       19.1
      ],
      [
       "heavy",
       20.1,
       18.3
      ]
     ]
    },
    {
     "at": 26.0,
     "foes": [
      [
       "scout",
       12.6,
       57.1
      ],
      [
       "siege",
       50.0,
       24.3
      ],
      [
       "scout",
       87.4,
       58.6
      ]
     ]
    }
   ],
   "pushes": [],
   "cover": [
    [
     81.4,
     60.1
    ],
    [
     40.1,
     52.6
    ]
   ],
   "relays": [],
   "cache": [
    26.0,
    45.9
   ]
  },
  {
   "name": "Salt Kilns",
   "goal": "Silence the jammers",
   "type": "jam",
   "pay": 13,
   "bonus": 6,
   "condition": "Field clear in under 45s with no ejections",
   "accent": "#9be8e1",
   "mortar": 8.0,
   "enemies": [
    [
     "jammer",
     79.9,
     26.5
    ],
    [
     "jammer",
     20.4,
     27.3
    ],
    [
     "heavy",
     42.5,
     38.5
    ],
    [
     "scout",
     76.9,
     40.7
    ],
    [
     "siege",
     44.0,
     19.8
    ]
   ],
   "gun": [
    "e0",
    "arc",
    17.0
   ],
   "waves": [],
   "pushes": [
    {
     "at": 2.0,
     "lull": 9.0,
     "foes": [
      [
       "heavy",
       68.0,
       21.3
      ],
      [
       "scout",
       82.9,
       24.3
      ]
     ]
    }
   ],
   "cover": [
    [
     44.0,
     49.6
    ],
    [
     85.9,
     40.7
    ]
   ],
   "relays": [],
   "cache": []
  },
  {
   "name": "Red Divide",
   "goal": "Stop the convoy",
   "type": "convoy",
   "pay": 14,
   "bonus": 7,
   "condition": "Stop both haulers in under 30s",
   "accent": "#ef8458",
   "mortar": 12.0,
   "enemies": [
    [
     "heavy",
     50.0,
     39.2
    ],
    [
     "scout",
     79.9,
     40.7
    ],
    [
     "turret",
     26.0,
     24.3
    ],
    [
     "scout",
     68.0,
     27.3
    ],
    [
     "hauler",
     83.8,
     19.1
    ]
   ],
   "gun": [
    "e1",
    "fang",
    11.0
   ],
   "waves": [
    {
     "at": 12.0,
     "foes": [
      [
       "heavy",
       23.1,
       31.7
      ],
      [
       "heavy",
       82.9,
       21.3
      ],
      [
       "hauler",
       16.2,
       19.1
      ]
     ]
    }
   ],
   "pushes": [],
   "cover": [
    [
     69.2,
     31.7
    ],
    [
     30.8,
     31.7
    ],
    [
     50.0,
     52.3
    ]
   ],
   "relays": [],
   "cache": [
    79.9,
    52.6
   ]
  },
  {
   "name": "Iron Gate",
   "goal": "Destroy the Warlord",
   "type": "boss",
   "pay": 20,
   "bonus": 8,
   "condition": "No ejections · Retreats allowed",
   "accent": "#f37b54",
   "mortar": 7.0,
   "enemies": [
    [
     "warlord",
     50.0,
     30.3
    ],
    [
     "turret",
     82.0,
     27.3
    ],
    [
     "turret",
     18.0,
     27.3
    ]
   ],
   "gun": [
    "e0",
    "crown",
    0.0
   ],
   "waves": [],
   "pushes": [
    {
     "at": 1.0,
     "lull": 8.0,
     "foes": [
      [
       "heavy",
       74.0,
       21.3
      ],
      [
       "scout",
       23.1,
       21.3
      ]
     ]
    }
   ],
   "cover": [
    [
     79.9,
     55.6
    ],
    [
     35.0,
     34.7
    ]
   ],
   "relays": [],
   "cache": []
  },
  {
   "name": "Switchback",
   "goal": "Break the blockade",
   "type": "clear",
   "pay": 9,
   "bonus": 4,
   "condition": "Land three flank or rear shots",
   "accent": "#ffb544",
   "mortar": 0.0,
   "enemies": [
    [
     "scout",
     23.7,
     30.3
    ],
    [
     "heavy",
     50.0,
     33.1
    ],
    [
     "siege",
     75.7,
     24.3
    ],
    [
     "turret",
     20.1,
     21.3
    ]
   ],
   "gun": [
    "e2",
    "needle",
    12.0
   ],
   "waves": [
    {
     "at": 10.0,
     "foes": [
      [
       "scout",
       20.7,
       19.8
      ],
      [
       "heavy",
       71.0,
       22.8
      ]
     ]
    }
   ],
   "pushes": [],
   "cover": [
    [
     17.4,
     52.6
    ],
    [
     67.7,
     36.2
    ]
   ],
   "relays": [],
   "cache": [
    17.1,
    37.7
   ]
  },
  {
   "name": "Relay Ridge",
   "goal": "Hold both relays",
   "type": "link",
   "pay": 10,
   "bonus": 5,
   "condition": "Link both in under 45s",
   "accent": "#69dacb",
   "mortar": 0.0,
   "enemies": [
    [
     "turret",
     50.0,
     27.3
    ],
    [
     "scout",
     74.0,
     43.7
    ],
    [
     "heavy",
     35.0,
     36.2
    ]
   ],
   "gun": [
    "e1",
    "viper",
    10.0
   ],
   "waves": [
    {
     "at": 8.0,
     "foes": [
      [
       "heavy",
       14.1,
       21.3
      ],
      [
       "scout",
       85.9,
       22.8
      ]
     ]
    }
   ],
   "pushes": [
    {
     "at": 7.0,
     "lull": 3.0,
     "foes": [
      [
       "heavy",
       26.0,
       19.8
      ],
      [
       "scout",
       82.9,
       19.8
      ]
     ]
    },
    {
     "at": 18.0,
     "lull": 3.0,
     "foes": [
      [
       "heavy",
       76.9,
       19.8
      ],
      [
       "scout",
       17.1,
       19.8
      ]
     ]
    }
   ],
   "cover": [
    [
     32.0,
     48.2
    ],
    [
     82.3,
     43.7
    ]
   ],
   "relays": [
    [
     18.6,
     36.4
    ],
    [
     79.9,
     33.5
    ]
   ],
   "cache": []
  },
  {
   "name": "The Long Cut",
   "goal": "Protect the crawler",
   "type": "defend",
   "pay": 13,
   "bonus": 6,
   "condition": "Keep Mule above 75% hull",
   "accent": "#fca452",
   "mortar": 0.0,
   "enemies": [
    [
     "scout",
     20.1,
     34.7
    ],
    [
     "scout",
     79.9,
     31.7
    ],
    [
     "heavy",
     56.0,
     28.8
    ]
   ],
   "gun": [
    "e4",
    "tempest",
    25.0
   ],
   "waves": [
    {
     "at": 11.0,
     "foes": [
      [
       "scout",
       41.0,
       24.3
      ],
      [
       "siege",
       14.1,
       19.1
      ],
      [
       "heavy",
       79.9,
       18.3
      ]
     ]
    },
    {
     "at": 26.0,
     "foes": [
      [
       "scout",
       87.4,
       57.1
      ],
      [
       "siege",
       50.0,
       24.3
      ],
      [
       "scout",
       12.6,
       58.6
      ]
     ]
    }
   ],
   "pushes": [],
   "cover": [
    [
     18.6,
     60.1
    ],
    [
     59.9,
     52.6
    ]
   ],
   "relays": [],
   "cache": [
    74.0,
    45.9
   ]
  },
  {
   "name": "Salt Kilns",
   "goal": "Silence the jammers",
   "type": "jam",
   "pay": 13,
   "bonus": 6,
   "condition": "Field clear in under 45s with no ejections",
   "accent": "#9be8e1",
   "mortar": 8.0,
   "enemies": [
    [
     "jammer",
     20.1,
     26.5
    ],
    [
     "jammer",
     79.6,
     27.3
    ],
    [
     "heavy",
     57.5,
     38.5
    ],
    [
     "scout",
     23.1,
     40.7
    ],
    [
     "siege",
     56.0,
     19.8
    ]
   ],
   "gun": [
    "e0",
    "arc",
    17.0
   ],
   "waves": [],
   "pushes": [
    {
     "at": 2.0,
     "lull": 9.0,
     "foes": [
      [
       "heavy",
       32.0,
       21.3
      ],
      [
       "scout",
       17.1,
       24.3
      ]
     ]
    }
   ],
   "cover": [
    [
     56.0,
     49.6
    ],
    [
     14.1,
     40.7
    ]
   ],
   "relays": [],
   "cache": []
  },
  {
   "name": "Red Divide",
   "goal": "Stop the convoy",
   "type": "convoy",
   "pay": 14,
   "bonus": 7,
   "condition": "Stop both haulers in under 30s",
   "accent": "#ef8458",
   "mortar": 12.0,
   "enemies": [
    [
     "heavy",
     50.0,
     39.2
    ],
    [
     "scout",
     20.1,
     40.7
    ],
    [
     "turret",
     74.0,
     24.3
    ],
    [
     "scout",
     32.0,
     27.3
    ],
    [
     "hauler",
     16.2,
     19.1
    ]
   ],
   "gun": [
    "e1",
    "fang",
    11.0
   ],
   "waves": [
    {
     "at": 12.0,
     "foes": [
      [
       "heavy",
       76.9,
       31.7
      ],
      [
       "heavy",
       17.1,
       21.3
      ],
      [
       "hauler",
       83.8,
       19.1
      ]
     ]
    }
   ],
   "pushes": [],
   "cover": [
    [
     30.8,
     31.7
    ],
    [
     69.2,
     31.7
    ],
    [
     50.0,
     52.3
    ]
   ],
   "relays": [],
   "cache": [
    20.1,
    52.6
   ]
  },
  {
   "name": "Iron Gate",
   "goal": "Destroy the Warlord",
   "type": "boss",
   "pay": 20,
   "bonus": 8,
   "condition": "No ejections · Retreats allowed",
   "accent": "#f37b54",
   "mortar": 7.0,
   "enemies": [
    [
     "warlord",
     50.0,
     30.3
    ],
    [
     "turret",
     18.0,
     27.3
    ],
    [
     "turret",
     82.0,
     27.3
    ]
   ],
   "gun": [
    "e0",
    "crown",
    0.0
   ],
   "waves": [],
   "pushes": [
    {
     "at": 1.0,
     "lull": 8.0,
     "foes": [
      [
       "heavy",
       26.0,
       21.3
      ],
      [
       "scout",
       76.9,
       21.3
      ]
     ]
    }
   ],
   "cover": [
    [
     20.1,
     55.6
    ],
    [
     65.0,
     34.7
    ]
   ],
   "relays": [],
   "cache": []
  }
 ]
};
