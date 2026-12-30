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
   "control": "sprint",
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
   "control": "taunt",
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
   "control": "jump",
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
  "ramjaw": {
   "hp": 330,
   "speed": 3.0,
   "range": 0.0,
   "vision": 30.0,
   "cycle": 0.0,
   "damage": 0.0,
   "heat": 0.0,
   "turn": 0.0,
   "gun": "",
   "role": "Ramjaw",
   "beats": "-"
  },
  "speaker": {
   "hp": 125,
   "speed": 0.0,
   "range": 0.0,
   "vision": 8.0,
   "cycle": 0.0,
   "damage": 0.0,
   "heat": 0.0,
   "turn": 0.0,
   "gun": "",
   "role": "Speaker",
   "beats": "-"
  },
  "tram": {
   "hp": 330,
   "speed": 1.9,
   "range": 0.0,
   "vision": 9.0,
   "cycle": 0.0,
   "damage": 0.0,
   "heat": 0.0,
   "turn": 0.0,
   "gun": "",
   "role": "Car Six",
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
   "copy": "Adds 4 m of range and sight. The automatic skill recharges 25% faster.",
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
   "copy": "Allies within 10 m take 20% less damage, 40% while braced. Offline in service or shutdown.",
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
   "copy": "Missiles only. Automatic shots splash 35% damage within 11 m."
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
   "pilot": "kite",
   "id": "sawtooth",
   "name": "Sawtooth",
   "dps": 13.5714285714286,
   "heat": 12.1428571428571,
   "range": 18.0,
   "tons": 3,
   "text": "Saw blades · each bounces to a second enemy",
   "site": "",
   "limit": 0.0,
   "burst": 97,
   "cooled": 73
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
   "pilot": "bull",
   "id": "sawtooth",
   "name": "Sawtooth",
   "dps": 13.5714285714286,
   "heat": 12.1428571428571,
   "range": 18.0,
   "tons": 3,
   "text": "Saw blades · each bounces to a second enemy",
   "site": "",
   "limit": 0.0,
   "burst": 97,
   "cooled": 73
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
  },
  {
   "pilot": "pike",
   "id": "finale",
   "name": "Finale rack",
   "dps": 13.1428571428571,
   "heat": 9.71428571428571,
   "range": 27.0,
   "tons": 5,
   "text": "Fireworks · every hit splashes 35%",
   "site": "",
   "limit": 0.0,
   "burst": 89,
   "cooled": 65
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
     "maneuver": "",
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
     "maneuver": "",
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
     "maneuver": "",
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
     "brief": "Cools the hottest pilot by 30 heat once they reach 35.",
     "skill": "Coolant",
     "move": "rescue",
     "cooldown": 13.0,
     "maneuver": "Pull an ally to Heron’s spot as she backs up. Both repair 15% hull.",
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
     "brief": "Braces for 3s under fire and guards nearby allies within 9 m for 2s.",
     "skill": "Shelter",
     "move": "anchor",
     "cooldown": 15.0,
     "maneuver": "Winch to the first foe or rock. Brace and stun foes within 9 m.",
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
     "brief": "At 8 m or more, marks a target for 4s, delays its gun by 1.5s and fires a heavy shot.",
     "skill": "Jolt",
     "move": "rearm",
     "cooldown": 9.0,
     "maneuver": "Swap places with an ally across any terrain. Both guns reload.",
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
  },
  "wardens": {
   "name": "Wardens",
   "price": -1,
   "pitch": "Three dinosaur mechs. One drop per contract. Equipping a recovered gun activates the pilot’s unique trait.",
   "drops": 1,
   "mechs": [
    {
     "model": "mica",
     "name": "Mica",
     "kind": "scout",
     "role": "Scout",
     "color": "#a8e63d",
     "brief": "Marks the weakest enemy within 28 m for 7s and stalls its gun for 1s.",
     "skill": "Quarry",
     "move": "feint",
     "cooldown": 13.0,
     "maneuver": "Run out and back to bait beasts. Tap Return to break lock early.",
     "ability": {
      "name": "Pounce",
      "text": "Leaps onto the weakest enemy and stuns it, then springs back. After a kill, Mica leaps again.",
      "heat": 14.0,
      "cooldown": 18.0
     },
     "ultimate": {
      "name": "Pack hunt",
      "text": "Marks every enemy for 8 seconds. The first three gun hits on each land an extra claw strike.",
      "heat": 50.0,
      "cooldown": 110.0
     },
     "who": "Mica Solano",
     "bio": "Learned to sprint in a mascot suit. Still waves at every camera.",
     "quirk": "Quick study",
     "bonus": "extra damage on side and rear hits"
    },
    {
     "model": "bram",
     "name": "Bram",
     "kind": "heavy",
     "role": "Heavy",
     "color": "#ff9d45",
     "brief": "Braces for 4s and stalls guns within 10 m for 1s. Face a charge to stop it.",
     "skill": "Frill",
     "move": "roar",
     "cooldown": 15.0,
     "maneuver": "Shove a line of enemies up to 12 m. Mark everyone Bram hits.",
     "ability": {
      "name": "Gore",
      "text": "Shoves the first enemy away. Pin it against rock or the field edge for a second hit.",
      "heat": 16.0,
      "cooldown": 20.0
     },
     "ultimate": {
      "name": "Backlash",
      "text": "Braces and draws fire for 6 seconds. Shoots a barb back at each attacker up to once a second.",
      "heat": 50.0,
      "cooldown": 110.0
     },
     "who": "Bram Adeyemi",
     "bio": "Drove Car Six for nine years. Counts the passengers twice.",
     "quirk": "Gatekeeper",
     "bonus": "less frontal damage while holding ground"
    },
    {
     "model": "sol",
     "name": "Sol",
     "kind": "siege",
     "role": "Siege",
     "color": "#8f8bff",
     "brief": "Fires at two enemies at least 8 m away, or one heavier shot at a lone target.",
     "skill": "Fork",
     "move": "flare",
     "cooldown": 13.0,
     "maneuver": "Fire a lure and slide backward. Mark foes within 10 m for 6s.",
     "ability": {
      "name": "Heat beam",
      "text": "Burns every enemy in a wide arc. Rocks and shields don’t stop it.",
      "heat": 22.0,
      "cooldown": 24.0
     },
     "ultimate": {
      "name": "Meltdown",
      "text": "Targets the toughest enemy machine. The bomb follows it for 2 seconds, then blasts the area.",
      "heat": 50.0,
      "cooldown": 110.0
     },
     "who": "Sol Marchetti",
     "bio": "Built the park’s cooling system. Knows which shortcuts were signed off.",
     "quirk": "Heat engineer",
     "bonus": "less weapon heat"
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
   "move": "slam",
   "cooldown": 11.0,
   "maneuver": "Vault over a moving foe. Hit and stun enemies within 6 m for 1s.",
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
   "pitch": "Charge runs down enemies 5 to 20 m away, hits through armor and shoves them back. Her brace lasts 2.6s. Aim Slam at a foe to vault behind it and stun the group."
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
  },
  {
   "id": "hold",
   "name": "Hold",
   "icon": "guard",
   "go": "Waiting for your orders",
   "copy": "Stay put and shoot what comes in range. Nobody moves until you say so, except to repair."
  }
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
   "hull": 134,
   "damage": 116
  },
  {
   "hull": 151,
   "damage": 123
  },
  {
   "hull": 168,
   "damage": 130
  },
  {
   "hull": 185,
   "damage": 136
  }
 ],
 "planets": {
  "kestrel": {
   "name": "Kestrel",
   "map": "Kestrel Basin",
   "sites": [
    {
     "id": 0,
     "name": "Switchback",
     "x": 50.0,
     "y": 86.0,
     "effect": "Field drops cost 1 part less"
    },
    {
     "id": 1,
     "name": "Relay Ridge",
     "x": 24.0,
     "y": 63.0,
     "effect": "Enemies stay marked 3s longer"
    },
    {
     "id": 2,
     "name": "The Long Cut",
     "x": 76.0,
     "y": 63.0,
     "effect": "Sprint recharges in 7s instead of 11s"
    },
    {
     "id": 3,
     "name": "Salt Kilns",
     "x": 24.0,
     "y": 35.0,
     "effect": "Sprint costs 10 heat instead of 20"
    },
    {
     "id": 4,
     "name": "Red Divide",
     "x": 76.0,
     "y": 35.0,
     "effect": "Mule starts with 25% more hull"
    },
    {
     "id": 5,
     "name": "Iron Gate",
     "x": 50.0,
     "y": 12.0,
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
    "Gate artillery fires only every 11s",
    "One less scout in the Warlord’s escort"
   ],
   "patrols": [
    {
     "0": {
      "pay": 9,
      "bonus": 4,
      "condition": "Land three flank or rear shots",
      "gun": {
       "id": "e2",
       "gun": "needle",
       "limit": 12.0
      },
      "fields": [
       {
        "area": "Switchback",
        "type": "clear",
        "mark": "",
        "goal": "Break the blockade",
        "hint": "Double-tap the heavy: Kite flanks it.",
        "mortar": 0.0,
        "rings": 0,
        "either": false,
        "duration": 0.0,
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
        "crate": true,
        "picture": "kestrel-0-0"
       },
       {
        "area": "Dust trail",
        "type": "hunt",
        "mark": "scout",
        "goal": "Catch both scouts",
        "hint": "Target the scouts. Leave the heavy.",
        "mortar": 0.0,
        "rings": 0,
        "either": false,
        "duration": 0.0,
        "enemies": [
         [
          "scout",
          20.1,
          33.2
         ],
         [
          "heavy",
          47.0,
          42.2
         ]
        ],
        "waves": [
         {
          "at": 8.0,
          "foes": [
           [
            "scout",
            82.9,
            24.3
           ],
           [
            "heavy",
            71.0,
            19.8
           ]
          ]
         }
        ],
        "pushes": [],
        "crate": false,
        "picture": "kestrel-0-1"
       },
       {
        "area": "Cable lift",
        "type": "power",
        "mark": "",
        "goal": "Open the pass",
        "hint": "Keep the lift ring clear.",
        "mortar": 0.0,
        "rings": 1,
        "either": false,
        "duration": 13.0,
        "enemies": [
         [
          "heavy",
          65.0,
          33.2
         ],
         [
          "scout",
          23.1,
          40.7
         ]
        ],
        "waves": [
         {
          "at": 7.0,
          "foes": [
           [
            "scout",
            85.9,
            22.8
           ]
          ]
         }
        ],
        "pushes": [],
        "crate": false,
        "picture": "kestrel-0-2"
       }
      ]
     },
     "1": {
      "pay": 10,
      "bonus": 5,
      "condition": "Bring the ridge online in under 80s",
      "gun": {
       "id": "e1",
       "gun": "viper",
       "limit": 10.0
      },
      "fields": [
       {
        "area": "Relay Ridge",
        "type": "link",
        "mark": "",
        "goal": "Hold both relays",
        "hint": "Split right · Link both for 32s.",
        "mortar": 0.0,
        "rings": 2,
        "either": false,
        "duration": 32.0,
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
        "crate": false,
        "picture": "kestrel-1-0"
       },
       {
        "area": "Gun line",
        "type": "hunt",
        "mark": "turret",
        "goal": "Silence both guns",
        "hint": "Flank the dish to reach each gun.",
        "mortar": 0.0,
        "rings": 0,
        "either": false,
        "duration": 0.0,
        "enemies": [
         [
          "turret",
          23.1,
          28.8
         ],
         [
          "heavy",
          41.0,
          45.2
         ],
         [
          "turret",
          76.9,
          25.8
         ],
         [
          "scout",
          82.9,
          36.2
         ]
        ],
        "waves": [],
        "pushes": [],
        "crate": false,
        "picture": "kestrel-1-1"
       },
       {
        "area": "High mast",
        "type": "power",
        "mark": "",
        "goal": "Feed either mast",
        "hint": "Finish one ring to power the ridge.",
        "mortar": 0.0,
        "rings": 2,
        "either": true,
        "duration": 17.0,
        "enemies": [
         [
          "heavy",
          76.9,
          42.2
         ],
         [
          "turret",
          35.0,
          24.3
         ],
         [
          "scout",
          17.1,
          45.2
         ]
        ],
        "waves": [
         {
          "at": 9.0,
          "foes": [
           [
            "scout",
            14.1,
            25.8
           ]
          ]
         }
        ],
        "pushes": [],
        "crate": false,
        "picture": "kestrel-1-2"
       }
      ]
     },
     "2": {
      "pay": 13,
      "bonus": 6,
      "condition": "Keep Mule above 75% hull",
      "gun": {
       "id": "e4",
       "gun": "tempest",
       "limit": 25.0
      },
      "fields": [
       {
        "area": "The Long Cut",
        "type": "defend",
        "mark": "",
        "goal": "Protect Mule",
        "hint": "Protect Mule · Siege drops at 11s.",
        "mortar": 0.0,
        "rings": 0,
        "either": false,
        "duration": 0.0,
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
        "crate": true,
        "picture": "kestrel-2-0"
       },
       {
        "area": "Drawbridge",
        "type": "power",
        "mark": "",
        "goal": "Lower the bridge",
        "hint": "Hold the winch. Watch Mule’s flank.",
        "mortar": 0.0,
        "rings": 1,
        "either": false,
        "duration": 15.0,
        "enemies": [
         [
          "heavy",
          29.0,
          36.2
         ],
         [
          "scout",
          59.0,
          46.7
         ],
         [
          "turret",
          79.9,
          28.8
         ]
        ],
        "waves": [
         {
          "at": 8.0,
          "foes": [
           [
            "scout",
            85.9,
            58.6
           ],
           [
            "scout",
            14.1,
            22.8
           ]
          ]
         }
        ],
        "pushes": [],
        "crate": false,
        "picture": "kestrel-2-1"
       },
       {
        "area": "Back slope",
        "type": "hunt",
        "mark": "siege",
        "goal": "Hunt both siege rigs",
        "hint": "Sprint past the guards to the guns.",
        "mortar": 0.0,
        "rings": 0,
        "either": false,
        "duration": 0.0,
        "enemies": [
         [
          "siege",
          20.1,
          27.3
         ],
         [
          "heavy",
          50.0,
          49.6
         ],
         [
          "siege",
          79.9,
          31.7
         ],
         [
          "scout",
          62.0,
          25.8
         ]
        ],
        "waves": [],
        "pushes": [],
        "crate": false,
        "picture": "kestrel-2-2"
       }
      ]
     },
     "3": {
      "pay": 13,
      "bonus": 6,
      "condition": "Break the cordon in under 85s with no ejections",
      "gun": {
       "id": "e0",
       "gun": "arc",
       "limit": 17.0
      },
      "fields": [
       {
        "area": "Salt Kilns",
        "type": "jam",
        "mark": "",
        "goal": "Silence the jammers",
        "hint": "Split fire · Tap pilot, then jammer",
        "mortar": 8.0,
        "rings": 0,
        "either": false,
        "duration": 0.0,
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
        "crate": false,
        "picture": "kestrel-3-0"
       },
       {
        "area": "Brine wells",
        "type": "power",
        "mark": "",
        "goal": "Start both pumps",
        "hint": "Charge both rings in either order.",
        "mortar": 0.0,
        "rings": 2,
        "either": false,
        "duration": 10.0,
        "enemies": [
         [
          "scout",
          20.1,
          37.7
         ],
         [
          "heavy",
          74.0,
          33.2
         ],
         [
          "siege",
          50.0,
          24.3
         ]
        ],
        "waves": [
         {
          "at": 10.0,
          "foes": [
           [
            "scout",
            14.1,
            24.3
           ]
          ]
         }
        ],
        "pushes": [],
        "crate": false,
        "picture": "kestrel-3-1"
       },
       {
        "area": "Salt pan",
        "type": "hunt",
        "mark": "heavy",
        "goal": "Break the cordon",
        "hint": "Flank both heavies. Dodge the marks.",
        "mortar": 9.0,
        "rings": 0,
        "either": false,
        "duration": 0.0,
        "enemies": [
         [
          "heavy",
          32.0,
          31.7
         ],
         [
          "heavy",
          74.0,
          42.2
         ],
         [
          "scout",
          47.0,
          43.7
         ],
         [
          "turret",
          82.9,
          24.3
         ]
        ],
        "waves": [],
        "pushes": [],
        "crate": false,
        "picture": "kestrel-3-2"
       }
      ]
     },
     "4": {
      "pay": 14,
      "bonus": 7,
      "condition": "Drain the reserve in under 65s",
      "gun": {
       "id": "e1",
       "gun": "fang",
       "limit": 11.0
      },
      "fields": [
       {
        "area": "Red Divide",
        "type": "convoy",
        "mark": "",
        "goal": "Stop the convoy",
        "hint": "Flank the haulers before they exit.",
        "mortar": 12.0,
        "rings": 0,
        "either": false,
        "duration": 0.0,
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
        "crate": true,
        "picture": "kestrel-4-0"
       },
       {
        "area": "Tanker yard",
        "type": "hunt",
        "mark": "heavy",
        "goal": "Drop both escorts",
        "hint": "Hit the two heavies from behind.",
        "mortar": 0.0,
        "rings": 0,
        "either": false,
        "duration": 0.0,
        "enemies": [
         [
          "heavy",
          23.1,
          33.2
         ],
         [
          "heavy",
          74.0,
          39.2
         ],
         [
          "siege",
          38.0,
          24.3
         ],
         [
          "scout",
          50.0,
          45.2
         ]
        ],
        "waves": [
         {
          "at": 8.0,
          "foes": [
           [
            "scout",
            82.9,
            22.8
           ]
          ]
         }
        ],
        "pushes": [],
        "crate": false,
        "picture": "kestrel-4-1"
       },
       {
        "area": "Spillway",
        "type": "power",
        "mark": "",
        "goal": "Open either valve",
        "hint": "Commit the lance to one valve.",
        "mortar": 0.0,
        "rings": 2,
        "either": true,
        "duration": 18.0,
        "enemies": [
         [
          "heavy",
          26.0,
          40.7
         ],
         [
          "turret",
          76.9,
          24.3
         ],
         [
          "scout",
          65.0,
          45.2
         ],
         [
          "siege",
          50.0,
          22.8
         ]
        ],
        "waves": [
         {
          "at": 8.0,
          "foes": [
           [
            "scout",
            85.9,
            34.7
           ],
           [
            "scout",
            14.1,
            25.8
           ]
          ]
         }
        ],
        "pushes": [],
        "crate": false,
        "picture": "kestrel-4-2"
       }
      ]
     },
     "5": {
      "pay": 20,
      "bonus": 8,
      "condition": "No ejections · Retreats allowed",
      "gun": {
       "id": "e0",
       "gun": "crown",
       "limit": 0.0
      },
      "fields": [
       {
        "area": "Outer wall",
        "type": "hunt",
        "mark": "turret",
        "goal": "Break both sentries",
        "hint": "Focus the two turrets.",
        "mortar": 0.0,
        "rings": 0,
        "either": false,
        "duration": 0.0,
        "enemies": [
         [
          "turret",
          20.1,
          27.3
         ],
         [
          "heavy",
          29.0,
          45.2
         ],
         [
          "turret",
          79.9,
          30.3
         ],
         [
          "siege",
          65.0,
          22.8
         ]
        ],
        "waves": [
         {
          "at": 7.0,
          "foes": [
           [
            "scout",
            85.9,
            52.6
           ]
          ]
         }
        ],
        "pushes": [],
        "crate": false,
        "picture": "kestrel-5-0"
       },
       {
        "area": "Gate lock",
        "type": "power",
        "mark": "",
        "goal": "Lift the lock",
        "hint": "Hold the lock. Save your ultimates.",
        "mortar": 0.0,
        "rings": 1,
        "either": false,
        "duration": 15.0,
        "enemies": [
         [
          "heavy",
          50.0,
          37.7
         ],
         [
          "scout",
          17.1,
          43.7
         ],
         [
          "siege",
          79.9,
          27.3
         ]
        ],
        "waves": [
         {
          "at": 7.0,
          "foes": [
           [
            "scout",
            20.1,
            22.8
           ],
           [
            "heavy",
            82.9,
            46.7
           ]
          ]
         }
        ],
        "pushes": [],
        "crate": false,
        "picture": "kestrel-5-1"
       },
       {
        "area": "Iron Gate",
        "type": "boss",
        "mark": "",
        "goal": "Destroy the Warlord",
        "hint": "Get behind the Warlord’s armor.",
        "mortar": 9.0,
        "rings": 0,
        "either": false,
        "duration": 0.0,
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
        "crate": false,
        "picture": "kestrel-5-2"
       }
      ]
     }
    },
    {
     "0": {
      "pay": 9,
      "bonus": 4,
      "condition": "Land three flank or rear shots",
      "gun": {
       "id": "e2",
       "gun": "needle",
       "limit": 12.0
      },
      "fields": [
       {
        "area": "Switchback",
        "type": "clear",
        "mark": "",
        "goal": "Break the blockade",
        "hint": "Outflank the siege and its sentry.",
        "mortar": 0.0,
        "rings": 0,
        "either": false,
        "duration": 0.0,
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
        "crate": true,
        "picture": "kestrel-6-0"
       },
       {
        "area": "Dust trail",
        "type": "hunt",
        "mark": "scout",
        "goal": "Catch both scouts",
        "hint": "Target the scouts. Leave the heavy.",
        "mortar": 0.0,
        "rings": 0,
        "either": false,
        "duration": 0.0,
        "enemies": [
         [
          "scout",
          79.9,
          33.2
         ],
         [
          "heavy",
          53.0,
          42.2
         ]
        ],
        "waves": [
         {
          "at": 8.0,
          "foes": [
           [
            "scout",
            17.1,
            24.3
           ],
           [
            "heavy",
            29.0,
            19.8
           ]
          ]
         }
        ],
        "pushes": [],
        "crate": false,
        "picture": "kestrel-6-1"
       },
       {
        "area": "Cable lift",
        "type": "power",
        "mark": "",
        "goal": "Open the pass",
        "hint": "Keep the lift ring clear.",
        "mortar": 0.0,
        "rings": 1,
        "either": false,
        "duration": 13.0,
        "enemies": [
         [
          "heavy",
          35.0,
          33.2
         ],
         [
          "scout",
          76.9,
          40.7
         ]
        ],
        "waves": [
         {
          "at": 7.0,
          "foes": [
           [
            "scout",
            14.1,
            22.8
           ]
          ]
         }
        ],
        "pushes": [],
        "crate": false,
        "picture": "kestrel-6-2"
       }
      ]
     },
     "1": {
      "pay": 10,
      "bonus": 5,
      "condition": "Bring the ridge online in under 80s",
      "gun": {
       "id": "e1",
       "gun": "viper",
       "limit": 10.0
      },
      "fields": [
       {
        "area": "Relay Ridge",
        "type": "link",
        "mark": "",
        "goal": "Hold both relays",
        "hint": "Split right · Link both for 32s.",
        "mortar": 0.0,
        "rings": 2,
        "either": false,
        "duration": 32.0,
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
        "crate": false,
        "picture": "kestrel-7-0"
       },
       {
        "area": "Gun line",
        "type": "hunt",
        "mark": "turret",
        "goal": "Silence both guns",
        "hint": "Flank the dish to reach each gun.",
        "mortar": 0.0,
        "rings": 0,
        "either": false,
        "duration": 0.0,
        "enemies": [
         [
          "turret",
          76.9,
          28.8
         ],
         [
          "heavy",
          59.0,
          45.2
         ],
         [
          "turret",
          23.1,
          25.8
         ],
         [
          "scout",
          17.1,
          36.2
         ]
        ],
        "waves": [],
        "pushes": [],
        "crate": false,
        "picture": "kestrel-7-1"
       },
       {
        "area": "High mast",
        "type": "power",
        "mark": "",
        "goal": "Feed either mast",
        "hint": "Finish one ring to power the ridge.",
        "mortar": 0.0,
        "rings": 2,
        "either": true,
        "duration": 17.0,
        "enemies": [
         [
          "heavy",
          23.1,
          42.2
         ],
         [
          "turret",
          65.0,
          24.3
         ],
         [
          "scout",
          82.9,
          45.2
         ]
        ],
        "waves": [
         {
          "at": 9.0,
          "foes": [
           [
            "scout",
            85.9,
            25.8
           ]
          ]
         }
        ],
        "pushes": [],
        "crate": false,
        "picture": "kestrel-7-2"
       }
      ]
     },
     "2": {
      "pay": 13,
      "bonus": 6,
      "condition": "Keep Mule above 75% hull",
      "gun": {
       "id": "e4",
       "gun": "tempest",
       "limit": 25.0
      },
      "fields": [
       {
        "area": "The Long Cut",
        "type": "defend",
        "mark": "",
        "goal": "Protect Mule",
        "hint": "Protect Mule · Siege drops at 11s.",
        "mortar": 0.0,
        "rings": 0,
        "either": false,
        "duration": 0.0,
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
        "crate": true,
        "picture": "kestrel-8-0"
       },
       {
        "area": "Drawbridge",
        "type": "power",
        "mark": "",
        "goal": "Lower the bridge",
        "hint": "Hold the winch. Watch Mule’s flank.",
        "mortar": 0.0,
        "rings": 1,
        "either": false,
        "duration": 15.0,
        "enemies": [
         [
          "heavy",
          71.0,
          36.2
         ],
         [
          "scout",
          41.0,
          46.7
         ],
         [
          "turret",
          20.1,
          28.8
         ]
        ],
        "waves": [
         {
          "at": 8.0,
          "foes": [
           [
            "scout",
            14.1,
            58.6
           ],
           [
            "scout",
            85.9,
            22.8
           ]
          ]
         }
        ],
        "pushes": [],
        "crate": false,
        "picture": "kestrel-8-1"
       },
       {
        "area": "Back slope",
        "type": "hunt",
        "mark": "siege",
        "goal": "Hunt both siege rigs",
        "hint": "Sprint past the guards to the guns.",
        "mortar": 0.0,
        "rings": 0,
        "either": false,
        "duration": 0.0,
        "enemies": [
         [
          "siege",
          79.9,
          27.3
         ],
         [
          "heavy",
          50.0,
          49.6
         ],
         [
          "siege",
          20.1,
          31.7
         ],
         [
          "scout",
          38.0,
          25.8
         ]
        ],
        "waves": [],
        "pushes": [],
        "crate": false,
        "picture": "kestrel-8-2"
       }
      ]
     },
     "3": {
      "pay": 13,
      "bonus": 6,
      "condition": "Break the cordon in under 85s with no ejections",
      "gun": {
       "id": "e0",
       "gun": "arc",
       "limit": 17.0
      },
      "fields": [
       {
        "area": "Salt Kilns",
        "type": "jam",
        "mark": "",
        "goal": "Silence the jammers",
        "hint": "Split fire · Tap pilot, then jammer",
        "mortar": 8.0,
        "rings": 0,
        "either": false,
        "duration": 0.0,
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
        "crate": false,
        "picture": "kestrel-9-0"
       },
       {
        "area": "Brine wells",
        "type": "power",
        "mark": "",
        "goal": "Start both pumps",
        "hint": "Charge both rings in either order.",
        "mortar": 0.0,
        "rings": 2,
        "either": false,
        "duration": 10.0,
        "enemies": [
         [
          "scout",
          79.9,
          37.7
         ],
         [
          "heavy",
          26.0,
          33.2
         ],
         [
          "siege",
          50.0,
          24.3
         ]
        ],
        "waves": [
         {
          "at": 10.0,
          "foes": [
           [
            "scout",
            85.9,
            24.3
           ]
          ]
         }
        ],
        "pushes": [],
        "crate": false,
        "picture": "kestrel-9-1"
       },
       {
        "area": "Salt pan",
        "type": "hunt",
        "mark": "heavy",
        "goal": "Break the cordon",
        "hint": "Flank both heavies. Dodge the marks.",
        "mortar": 9.0,
        "rings": 0,
        "either": false,
        "duration": 0.0,
        "enemies": [
         [
          "heavy",
          68.0,
          31.7
         ],
         [
          "heavy",
          26.0,
          42.2
         ],
         [
          "scout",
          53.0,
          43.7
         ],
         [
          "turret",
          17.1,
          24.3
         ]
        ],
        "waves": [],
        "pushes": [],
        "crate": false,
        "picture": "kestrel-9-2"
       }
      ]
     },
     "4": {
      "pay": 14,
      "bonus": 7,
      "condition": "Drain the reserve in under 65s",
      "gun": {
       "id": "e1",
       "gun": "fang",
       "limit": 11.0
      },
      "fields": [
       {
        "area": "Red Divide",
        "type": "convoy",
        "mark": "",
        "goal": "Stop the convoy",
        "hint": "Flank the haulers before they exit.",
        "mortar": 12.0,
        "rings": 0,
        "either": false,
        "duration": 0.0,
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
        "crate": true,
        "picture": "kestrel-10-0"
       },
       {
        "area": "Tanker yard",
        "type": "hunt",
        "mark": "heavy",
        "goal": "Drop both escorts",
        "hint": "Hit the two heavies from behind.",
        "mortar": 0.0,
        "rings": 0,
        "either": false,
        "duration": 0.0,
        "enemies": [
         [
          "heavy",
          76.9,
          33.2
         ],
         [
          "heavy",
          26.0,
          39.2
         ],
         [
          "siege",
          62.0,
          24.3
         ],
         [
          "scout",
          50.0,
          45.2
         ]
        ],
        "waves": [
         {
          "at": 8.0,
          "foes": [
           [
            "scout",
            17.1,
            22.8
           ]
          ]
         }
        ],
        "pushes": [],
        "crate": false,
        "picture": "kestrel-10-1"
       },
       {
        "area": "Spillway",
        "type": "power",
        "mark": "",
        "goal": "Open either valve",
        "hint": "Commit the lance to one valve.",
        "mortar": 0.0,
        "rings": 2,
        "either": true,
        "duration": 18.0,
        "enemies": [
         [
          "heavy",
          74.0,
          40.7
         ],
         [
          "turret",
          23.1,
          24.3
         ],
         [
          "scout",
          35.0,
          45.2
         ],
         [
          "siege",
          50.0,
          22.8
         ]
        ],
        "waves": [
         {
          "at": 8.0,
          "foes": [
           [
            "scout",
            14.1,
            34.7
           ],
           [
            "scout",
            85.9,
            25.8
           ]
          ]
         }
        ],
        "pushes": [],
        "crate": false,
        "picture": "kestrel-10-2"
       }
      ]
     },
     "5": {
      "pay": 20,
      "bonus": 8,
      "condition": "No ejections · Retreats allowed",
      "gun": {
       "id": "e0",
       "gun": "crown",
       "limit": 0.0
      },
      "fields": [
       {
        "area": "Outer wall",
        "type": "hunt",
        "mark": "turret",
        "goal": "Break both sentries",
        "hint": "Focus the two turrets.",
        "mortar": 0.0,
        "rings": 0,
        "either": false,
        "duration": 0.0,
        "enemies": [
         [
          "turret",
          79.9,
          27.3
         ],
         [
          "heavy",
          71.0,
          45.2
         ],
         [
          "turret",
          20.1,
          30.3
         ],
         [
          "siege",
          35.0,
          22.8
         ]
        ],
        "waves": [
         {
          "at": 7.0,
          "foes": [
           [
            "scout",
            14.1,
            52.6
           ]
          ]
         }
        ],
        "pushes": [],
        "crate": false,
        "picture": "kestrel-11-0"
       },
       {
        "area": "Gate lock",
        "type": "power",
        "mark": "",
        "goal": "Lift the lock",
        "hint": "Hold the lock. Save your ultimates.",
        "mortar": 0.0,
        "rings": 1,
        "either": false,
        "duration": 15.0,
        "enemies": [
         [
          "heavy",
          50.0,
          37.7
         ],
         [
          "scout",
          82.9,
          43.7
         ],
         [
          "siege",
          20.1,
          27.3
         ]
        ],
        "waves": [
         {
          "at": 7.0,
          "foes": [
           [
            "scout",
            79.9,
            22.8
           ],
           [
            "heavy",
            17.1,
            46.7
           ]
          ]
         }
        ],
        "pushes": [],
        "crate": false,
        "picture": "kestrel-11-1"
       },
       {
        "area": "Iron Gate",
        "type": "boss",
        "mark": "",
        "goal": "Destroy the Warlord",
        "hint": "Get behind the Warlord’s armor.",
        "mortar": 9.0,
        "rings": 0,
        "either": false,
        "duration": 0.0,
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
        "crate": false,
        "picture": "kestrel-11-2"
       }
      ]
     }
    },
    {
     "0": {
      "pay": 9,
      "bonus": 4,
      "condition": "Land three flank or rear shots",
      "gun": {
       "id": "e2",
       "gun": "needle",
       "limit": 12.0
      },
      "fields": [
       {
        "area": "Switchback",
        "type": "clear",
        "mark": "",
        "goal": "Break the blockade",
        "hint": "Outflank the siege and its sentry.",
        "mortar": 0.0,
        "rings": 0,
        "either": false,
        "duration": 0.0,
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
        "crate": true,
        "picture": "kestrel-12-0"
       },
       {
        "area": "Dust trail",
        "type": "hunt",
        "mark": "scout",
        "goal": "Catch both scouts",
        "hint": "Target the scouts. Leave the heavy.",
        "mortar": 0.0,
        "rings": 0,
        "either": false,
        "duration": 0.0,
        "enemies": [
         [
          "scout",
          20.1,
          33.2
         ],
         [
          "heavy",
          47.0,
          42.2
         ]
        ],
        "waves": [
         {
          "at": 8.0,
          "foes": [
           [
            "scout",
            82.9,
            24.3
           ],
           [
            "heavy",
            71.0,
            19.8
           ]
          ]
         }
        ],
        "pushes": [],
        "crate": false,
        "picture": "kestrel-0-1"
       },
       {
        "area": "Cable lift",
        "type": "power",
        "mark": "",
        "goal": "Open the pass",
        "hint": "Keep the lift ring clear.",
        "mortar": 0.0,
        "rings": 1,
        "either": false,
        "duration": 13.0,
        "enemies": [
         [
          "heavy",
          65.0,
          33.2
         ],
         [
          "scout",
          23.1,
          40.7
         ]
        ],
        "waves": [
         {
          "at": 7.0,
          "foes": [
           [
            "scout",
            85.9,
            22.8
           ]
          ]
         }
        ],
        "pushes": [],
        "crate": false,
        "picture": "kestrel-0-2"
       }
      ]
     },
     "1": {
      "pay": 10,
      "bonus": 5,
      "condition": "Bring the ridge online in under 80s",
      "gun": {
       "id": "e1",
       "gun": "viper",
       "limit": 10.0
      },
      "fields": [
       {
        "area": "Relay Ridge",
        "type": "link",
        "mark": "",
        "goal": "Hold both relays",
        "hint": "Split right · Link both for 32s.",
        "mortar": 0.0,
        "rings": 2,
        "either": false,
        "duration": 32.0,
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
        "crate": false,
        "picture": "kestrel-13-0"
       },
       {
        "area": "Gun line",
        "type": "hunt",
        "mark": "turret",
        "goal": "Silence both guns",
        "hint": "Flank the dish to reach each gun.",
        "mortar": 0.0,
        "rings": 0,
        "either": false,
        "duration": 0.0,
        "enemies": [
         [
          "turret",
          23.1,
          28.8
         ],
         [
          "heavy",
          41.0,
          45.2
         ],
         [
          "turret",
          76.9,
          25.8
         ],
         [
          "scout",
          82.9,
          36.2
         ]
        ],
        "waves": [],
        "pushes": [],
        "crate": false,
        "picture": "kestrel-1-1"
       },
       {
        "area": "High mast",
        "type": "power",
        "mark": "",
        "goal": "Feed either mast",
        "hint": "Finish one ring to power the ridge.",
        "mortar": 0.0,
        "rings": 2,
        "either": true,
        "duration": 17.0,
        "enemies": [
         [
          "heavy",
          76.9,
          42.2
         ],
         [
          "turret",
          35.0,
          24.3
         ],
         [
          "scout",
          17.1,
          45.2
         ]
        ],
        "waves": [
         {
          "at": 9.0,
          "foes": [
           [
            "scout",
            14.1,
            25.8
           ]
          ]
         }
        ],
        "pushes": [],
        "crate": false,
        "picture": "kestrel-1-2"
       }
      ]
     },
     "2": {
      "pay": 13,
      "bonus": 6,
      "condition": "Keep Mule above 75% hull",
      "gun": {
       "id": "e4",
       "gun": "tempest",
       "limit": 25.0
      },
      "fields": [
       {
        "area": "The Long Cut",
        "type": "defend",
        "mark": "",
        "goal": "Protect Mule",
        "hint": "Protect Mule · Siege drops at 11s.",
        "mortar": 0.0,
        "rings": 0,
        "either": false,
        "duration": 0.0,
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
        "crate": true,
        "picture": "kestrel-14-0"
       },
       {
        "area": "Drawbridge",
        "type": "power",
        "mark": "",
        "goal": "Lower the bridge",
        "hint": "Hold the winch. Watch Mule’s flank.",
        "mortar": 0.0,
        "rings": 1,
        "either": false,
        "duration": 15.0,
        "enemies": [
         [
          "heavy",
          29.0,
          36.2
         ],
         [
          "scout",
          59.0,
          46.7
         ],
         [
          "turret",
          79.9,
          28.8
         ]
        ],
        "waves": [
         {
          "at": 8.0,
          "foes": [
           [
            "scout",
            85.9,
            58.6
           ],
           [
            "scout",
            14.1,
            22.8
           ]
          ]
         }
        ],
        "pushes": [],
        "crate": false,
        "picture": "kestrel-14-1"
       },
       {
        "area": "Back slope",
        "type": "hunt",
        "mark": "siege",
        "goal": "Hunt both siege rigs",
        "hint": "Sprint past the guards to the guns.",
        "mortar": 0.0,
        "rings": 0,
        "either": false,
        "duration": 0.0,
        "enemies": [
         [
          "siege",
          20.1,
          27.3
         ],
         [
          "heavy",
          50.0,
          49.6
         ],
         [
          "siege",
          79.9,
          31.7
         ],
         [
          "scout",
          62.0,
          25.8
         ]
        ],
        "waves": [],
        "pushes": [],
        "crate": false,
        "picture": "kestrel-14-2"
       }
      ]
     },
     "3": {
      "pay": 13,
      "bonus": 6,
      "condition": "Break the cordon in under 85s with no ejections",
      "gun": {
       "id": "e0",
       "gun": "arc",
       "limit": 17.0
      },
      "fields": [
       {
        "area": "Salt Kilns",
        "type": "jam",
        "mark": "",
        "goal": "Silence the jammers",
        "hint": "Split fire · Tap pilot, then jammer",
        "mortar": 8.0,
        "rings": 0,
        "either": false,
        "duration": 0.0,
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
        "crate": false,
        "picture": "kestrel-15-0"
       },
       {
        "area": "Brine wells",
        "type": "power",
        "mark": "",
        "goal": "Start both pumps",
        "hint": "Charge both rings in either order.",
        "mortar": 0.0,
        "rings": 2,
        "either": false,
        "duration": 10.0,
        "enemies": [
         [
          "scout",
          20.1,
          37.7
         ],
         [
          "heavy",
          74.0,
          33.2
         ],
         [
          "siege",
          50.0,
          24.3
         ]
        ],
        "waves": [
         {
          "at": 10.0,
          "foes": [
           [
            "scout",
            14.1,
            24.3
           ]
          ]
         }
        ],
        "pushes": [],
        "crate": false,
        "picture": "kestrel-15-1"
       },
       {
        "area": "Salt pan",
        "type": "hunt",
        "mark": "heavy",
        "goal": "Break the cordon",
        "hint": "Flank both heavies. Dodge the marks.",
        "mortar": 9.0,
        "rings": 0,
        "either": false,
        "duration": 0.0,
        "enemies": [
         [
          "heavy",
          32.0,
          31.7
         ],
         [
          "heavy",
          74.0,
          42.2
         ],
         [
          "scout",
          47.0,
          43.7
         ],
         [
          "turret",
          82.9,
          24.3
         ]
        ],
        "waves": [],
        "pushes": [],
        "crate": false,
        "picture": "kestrel-15-2"
       }
      ]
     },
     "4": {
      "pay": 14,
      "bonus": 7,
      "condition": "Drain the reserve in under 65s",
      "gun": {
       "id": "e1",
       "gun": "fang",
       "limit": 11.0
      },
      "fields": [
       {
        "area": "Red Divide",
        "type": "convoy",
        "mark": "",
        "goal": "Stop the convoy",
        "hint": "Flank the haulers before they exit.",
        "mortar": 12.0,
        "rings": 0,
        "either": false,
        "duration": 0.0,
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
        "crate": true,
        "picture": "kestrel-16-0"
       },
       {
        "area": "Tanker yard",
        "type": "hunt",
        "mark": "heavy",
        "goal": "Drop both escorts",
        "hint": "Hit the two heavies from behind.",
        "mortar": 0.0,
        "rings": 0,
        "either": false,
        "duration": 0.0,
        "enemies": [
         [
          "heavy",
          23.1,
          33.2
         ],
         [
          "heavy",
          74.0,
          39.2
         ],
         [
          "siege",
          38.0,
          24.3
         ],
         [
          "scout",
          50.0,
          45.2
         ]
        ],
        "waves": [
         {
          "at": 8.0,
          "foes": [
           [
            "scout",
            82.9,
            22.8
           ]
          ]
         }
        ],
        "pushes": [],
        "crate": false,
        "picture": "kestrel-16-1"
       },
       {
        "area": "Spillway",
        "type": "power",
        "mark": "",
        "goal": "Open either valve",
        "hint": "Commit the lance to one valve.",
        "mortar": 0.0,
        "rings": 2,
        "either": true,
        "duration": 18.0,
        "enemies": [
         [
          "heavy",
          26.0,
          40.7
         ],
         [
          "turret",
          76.9,
          24.3
         ],
         [
          "scout",
          65.0,
          45.2
         ],
         [
          "siege",
          50.0,
          22.8
         ]
        ],
        "waves": [
         {
          "at": 8.0,
          "foes": [
           [
            "scout",
            85.9,
            34.7
           ],
           [
            "scout",
            14.1,
            25.8
           ]
          ]
         }
        ],
        "pushes": [],
        "crate": false,
        "picture": "kestrel-16-2"
       }
      ]
     },
     "5": {
      "pay": 20,
      "bonus": 8,
      "condition": "No ejections · Retreats allowed",
      "gun": {
       "id": "e0",
       "gun": "crown",
       "limit": 0.0
      },
      "fields": [
       {
        "area": "Outer wall",
        "type": "hunt",
        "mark": "turret",
        "goal": "Break both sentries",
        "hint": "Focus the two turrets.",
        "mortar": 0.0,
        "rings": 0,
        "either": false,
        "duration": 0.0,
        "enemies": [
         [
          "turret",
          20.1,
          27.3
         ],
         [
          "heavy",
          29.0,
          45.2
         ],
         [
          "turret",
          79.9,
          30.3
         ],
         [
          "siege",
          65.0,
          22.8
         ]
        ],
        "waves": [
         {
          "at": 7.0,
          "foes": [
           [
            "scout",
            85.9,
            52.6
           ]
          ]
         }
        ],
        "pushes": [],
        "crate": false,
        "picture": "kestrel-17-0"
       },
       {
        "area": "Gate lock",
        "type": "power",
        "mark": "",
        "goal": "Lift the lock",
        "hint": "Hold the lock. Save your ultimates.",
        "mortar": 0.0,
        "rings": 1,
        "either": false,
        "duration": 15.0,
        "enemies": [
         [
          "heavy",
          50.0,
          37.7
         ],
         [
          "scout",
          17.1,
          43.7
         ],
         [
          "siege",
          79.9,
          27.3
         ]
        ],
        "waves": [
         {
          "at": 7.0,
          "foes": [
           [
            "scout",
            20.1,
            22.8
           ],
           [
            "heavy",
            82.9,
            46.7
           ]
          ]
         }
        ],
        "pushes": [],
        "crate": false,
        "picture": "kestrel-17-1"
       },
       {
        "area": "Iron Gate",
        "type": "boss",
        "mark": "",
        "goal": "Destroy the Warlord",
        "hint": "Get behind the Warlord’s armor.",
        "mortar": 9.0,
        "rings": 0,
        "either": false,
        "duration": 0.0,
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
        "crate": false,
        "picture": "kestrel-17-2"
       }
      ]
     }
    }
   ]
  },
  "lantern": {
   "name": "Lantern",
   "map": "Lantern",
   "sites": [
    {
     "id": 0,
     "name": "Landfall",
     "x": 60.0,
     "y": 86.0,
     "effect": "Field drops cost 1 part less"
    },
    {
     "id": 1,
     "name": "Long Shadow",
     "x": 76.0,
     "y": 51.0,
     "effect": "Heron’s Coolant cooldown is 25% shorter"
    },
    {
     "id": 3,
     "name": "Cold Kilns",
     "x": 24.0,
     "y": 42.0,
     "effect": "Rescue costs 10 heat instead of 20"
    },
    {
     "id": 5,
     "name": "The Lamp",
     "x": 43.0,
     "y": 12.0,
     "effect": "Break through to the next patrol"
    }
   ],
   "links": [
    [
     0,
     3
    ],
    [
     0,
     1
    ],
    [
     3,
     5
    ],
    [
     1,
     5
    ]
   ],
   "advantage": [
    "",
    "Generator power slows Big Bite’s saw",
    "No Manta backup at The Lamp"
   ],
   "patrols": [
    {
     "0": {
      "pay": 14,
      "bonus": 4,
      "condition": "Light the route in under 52s",
      "gun": {
       "id": "e2",
       "gun": "needle",
       "limit": 12.0
      },
      "fields": [
       {
        "area": "Landing strip",
        "type": "survey",
        "mark": "",
        "goal": "Down the Manta",
        "hint": "Down the Manta. Copy its survey at the wreck.",
        "mortar": 0.0,
        "rings": 0,
        "either": false,
        "duration": 5.0,
        "enemies": [
         [
          "scout",
          75.7,
          45.8
         ],
         [
          "heavy",
          37.7,
          32.0
         ],
         [
          "siege",
          59.3,
          24.4
         ]
        ],
        "waves": [
         {
          "at": 7.5,
          "foes": [
           [
            "scout",
            14.1,
            55.6
           ],
           [
            "heavy",
            85.9,
            19.8
           ]
          ]
         }
        ],
        "pushes": [],
        "crate": true,
        "picture": "lantern-0-0"
       },
       {
        "area": "Blue chute",
        "type": "hunt",
        "mark": "scout",
        "goal": "Catch both Skates",
        "hint": "Pin the two Skates. Their guards can wait.",
        "mortar": 0.0,
        "rings": 0,
        "either": false,
        "duration": 0.0,
        "enemies": [
         [
          "scout",
          76.0,
          36.2
         ],
         [
          "heavy",
          39.5,
          48.5
         ],
         [
          "scout",
          18.0,
          23.2
         ]
        ],
        "waves": [],
        "pushes": [],
        "crate": false,
        "picture": "lantern-0-1"
       },
       {
        "area": "Waylight",
        "type": "power",
        "mark": "",
        "goal": "Light the route",
        "hint": "Stand in the beacon ring. Keep it clear.",
        "mortar": 0.0,
        "rings": 1,
        "either": false,
        "duration": 13.0,
        "enemies": [
         [
          "heavy",
          31.4,
          36.2
         ],
         [
          "scout",
          84.7,
          48.6
         ],
         [
          "siege",
          73.4,
          25.2
         ]
        ],
        "waves": [
         {
          "at": 7.0,
          "foes": [
           [
            "scout",
            15.3,
            22.5
           ]
          ]
         }
        ],
        "pushes": [],
        "crate": false,
        "picture": "lantern-0-2"
       }
      ]
     },
     "1": {
      "pay": 18,
      "bonus": 5,
      "condition": "Close the circuit in under 75s",
      "gun": {
       "id": "e1",
       "gun": "viper",
       "limit": 10.0
      },
      "fields": [
       {
        "area": "Twin banks",
        "type": "power",
        "mark": "",
        "goal": "Wake the grid",
        "hint": "Charge either ring. Power stays on.",
        "mortar": 0.0,
        "rings": 2,
        "either": false,
        "duration": 15.0,
        "enemies": [
         [
          "heavy",
          24.9,
          39.9
         ],
         [
          "scout",
          57.5,
          45.5
         ],
         [
          "siege",
          69.2,
          24.3
         ]
        ],
        "waves": [
         {
          "at": 11.5,
          "foes": [
           [
            "heavy",
            87.1,
            22.8
           ],
           [
            "scout",
            13.5,
            49.2
           ]
          ]
         }
        ],
        "pushes": [
         {
          "at": 15.0,
          "lull": 3.5,
          "foes": [
           [
            "scout",
            46.1,
            21.9
           ],
           [
            "scout",
            85.9,
            60.4
           ]
          ]
         }
        ],
        "crate": false,
        "picture": "lantern-1-0"
       },
       {
        "area": "Ice dam",
        "type": "hunt",
        "mark": "heavy",
        "goal": "Break both Plows",
        "hint": "Draw the blades one way. Flank the Plows.",
        "mortar": 0.0,
        "rings": 0,
        "either": false,
        "duration": 0.0,
        "enemies": [
         [
          "heavy",
          69.8,
          42.9
         ],
         [
          "scout",
          50.0,
          26.4
         ],
         [
          "heavy",
          27.8,
          36.5
         ],
         [
          "siege",
          77.5,
          23.5
         ]
        ],
        "waves": [],
        "pushes": [],
        "crate": false,
        "picture": "lantern-1-1"
       },
       {
        "area": "Fork station",
        "type": "power",
        "mark": "",
        "goal": "Charge either end",
        "hint": "Pick a ring. One full charge closes the line.",
        "mortar": 0.0,
        "rings": 2,
        "either": true,
        "duration": 16.0,
        "enemies": [
         [
          "heavy",
          29.6,
          41.9
         ],
         [
          "scout",
          71.6,
          38.3
         ],
         [
          "siege",
          80.8,
          21.6
         ]
        ],
        "waves": [
         {
          "at": 7.0,
          "foes": [
           [
            "scout",
            86.5,
            29.8
           ],
           [
            "heavy",
            15.0,
            24.3
           ]
          ]
         }
        ],
        "pushes": [],
        "crate": false,
        "picture": "lantern-1-2"
       }
      ]
     },
     "3": {
      "pay": 18,
      "bonus": 6,
      "condition": "Save Wick radio in under 62s",
      "gun": {
       "id": "e0",
       "gun": "arc",
       "limit": 17.0
      },
      "fields": [
       {
        "area": "Steam works",
        "type": "blackout",
        "mark": "",
        "goal": "Cut the static",
        "hint": "Drop the dishes 13s apart or less.",
        "mortar": 0.0,
        "rings": 0,
        "either": false,
        "duration": 0.0,
        "enemies": [
         [
          "jammer",
          20.1,
          44.4
         ],
         [
          "jammer",
          74.0,
          24.9
         ],
         [
          "heavy",
          82.3,
          49.3
         ],
         [
          "scout",
          55.4,
          39.1
         ],
         [
          "siege",
          35.3,
          23.1
         ]
        ],
        "waves": [
         {
          "at": 12.0,
          "foes": [
           [
            "scout",
            86.8,
            24.4
           ],
           [
            "scout",
            13.2,
            33.2
           ]
          ]
         }
        ],
        "pushes": [],
        "crate": false,
        "picture": "lantern-3-0"
       },
       {
        "area": "Wick aerial",
        "type": "power",
        "mark": "",
        "goal": "Raise the aerial",
        "hint": "Hold the aerial ring clear of Tallow.",
        "mortar": 0.0,
        "rings": 1,
        "either": false,
        "duration": 12.0,
        "enemies": [
         [
          "heavy",
          78.7,
          32.0
         ],
         [
          "scout",
          46.7,
          41.4
         ],
         [
          "scout",
          17.1,
          49.3
         ]
        ],
        "waves": [
         {
          "at": 6.2,
          "foes": [
           [
            "siege",
            38.0,
            21.3
           ],
           [
            "scout",
            86.5,
            24.7
           ]
          ]
         }
        ],
        "pushes": [],
        "crate": false,
        "picture": "lantern-3-1"
       },
       {
        "area": "Listening post",
        "type": "hunt",
        "mark": "siege",
        "goal": "Hunt both Mantas",
        "hint": "Rush a pod. Stay off the other’s marks.",
        "mortar": 0.0,
        "rings": 0,
        "either": false,
        "duration": 0.0,
        "enemies": [
         [
          "siege",
          77.5,
          25.9
         ],
         [
          "heavy",
          52.1,
          42.3
         ],
         [
          "siege",
          22.5,
          24.9
         ],
         [
          "scout",
          26.0,
          38.3
         ]
        ],
        "waves": [
         {
          "at": 10.0,
          "foes": [
           [
            "scout",
            82.9,
            35.0
           ]
          ]
         }
        ],
        "pushes": [],
        "crate": false,
        "picture": "lantern-3-2"
       }
      ]
     },
     "5": {
      "pay": 20,
      "bonus": 8,
      "condition": "Lose no more than one support",
      "gun": {
       "id": "e0",
       "gun": "sawtooth",
       "limit": 0.0
      },
      "fields": [
       {
        "area": "Breakwater",
        "type": "prow",
        "mark": "",
        "goal": "Crack the prow",
        "hint": "Dodge the red line. Flank as the saw fires.",
        "mortar": 0.0,
        "rings": 0,
        "either": false,
        "duration": 0.0,
        "enemies": [
         [
          "warlord",
          48.2,
          32.3
         ],
         [
          "scout",
          83.2,
          41.1
         ]
        ],
        "waves": [],
        "pushes": [],
        "crate": false,
        "picture": "lantern-5-0"
       },
       {
        "area": "Floodgate",
        "type": "feeds",
        "mark": "",
        "goal": "Cut both feeds",
        "hint": "Hit the two shield feeds. Dodge the crossfire.",
        "mortar": 0.0,
        "rings": 0,
        "either": false,
        "duration": 0.0,
        "enemies": [
         [
          "warlord",
          48.5,
          27.0
         ],
         [
          "jammer",
          78.4,
          34.7
         ],
         [
          "jammer",
          20.4,
          35.8
         ],
         [
          "heavy",
          62.6,
          34.3
         ],
         [
          "scout",
          43.4,
          52.8
         ]
        ],
        "waves": [
         {
          "at": 9.0,
          "foes": [
           [
            "scout",
            13.2,
            23.1
           ]
          ]
         }
        ],
        "pushes": [],
        "crate": false,
        "picture": "lantern-5-1"
       },
       {
        "area": "The tower",
        "type": "tower",
        "mark": "",
        "goal": "Save the tower",
        "hint": "Flank Big Bite before the third cut.",
        "mortar": 0.0,
        "rings": 0,
        "either": false,
        "duration": 0.0,
        "enemies": [
         [
          "warlord",
          62.3,
          31.9
         ],
         [
          "heavy",
          35.3,
          42.2
         ],
         [
          "scout",
          16.8,
          30.3
         ]
        ],
        "waves": [
         {
          "at": 15.0,
          "foes": [
           [
            "siege",
            16.8,
            24.0
           ]
          ]
         }
        ],
        "pushes": [],
        "crate": false,
        "picture": "lantern-5-2"
       }
      ]
     }
    },
    {
     "0": {
      "pay": 14,
      "bonus": 4,
      "condition": "Guide the ship in under 52s",
      "gun": {
       "id": "e2",
       "gun": "needle",
       "limit": 12.0
      },
      "fields": [
       {
        "area": "Landing strip",
        "type": "survey",
        "mark": "",
        "goal": "Down the Manta",
        "hint": "Down the Manta. Copy its survey at the wreck.",
        "mortar": 0.0,
        "rings": 0,
        "either": false,
        "duration": 5.0,
        "enemies": [
         [
          "scout",
          24.3,
          45.8
         ],
         [
          "heavy",
          62.3,
          32.0
         ],
         [
          "siege",
          40.7,
          24.4
         ]
        ],
        "waves": [
         {
          "at": 7.5,
          "foes": [
           [
            "scout",
            85.9,
            55.6
           ],
           [
            "heavy",
            14.1,
            19.8
           ],
           [
            "scout",
            86.2,
            26.7
           ]
          ]
         }
        ],
        "pushes": [],
        "crate": true,
        "picture": "lantern-6-0"
       },
       {
        "area": "Blue chute",
        "type": "hunt",
        "mark": "scout",
        "goal": "Catch both Skates",
        "hint": "A surviving Plow will block the ship.",
        "mortar": 0.0,
        "rings": 0,
        "either": false,
        "duration": 0.0,
        "enemies": [
         [
          "scout",
          24.0,
          36.2
         ],
         [
          "heavy",
          60.5,
          48.5
         ],
         [
          "scout",
          82.0,
          23.2
         ]
        ],
        "waves": [],
        "pushes": [],
        "crate": false,
        "picture": "lantern-6-1"
       },
       {
        "area": "Waylight",
        "type": "power",
        "mark": "",
        "goal": "Guide the ship",
        "hint": "Tap the ship to follow. Clear its path.",
        "mortar": 0.0,
        "rings": 1,
        "either": false,
        "duration": 20.0,
        "enemies": [
         [
          "heavy",
          68.6,
          36.2
         ],
         [
          "scout",
          15.3,
          48.6
         ],
         [
          "siege",
          26.6,
          25.2
         ]
        ],
        "waves": [
         {
          "at": 7.0,
          "foes": [
           [
            "scout",
            84.7,
            22.5
           ]
          ]
         }
        ],
        "pushes": [],
        "crate": false,
        "picture": "lantern-6-2"
       }
      ]
     },
     "1": {
      "pay": 18,
      "bonus": 5,
      "condition": "Close the circuit in under 75s",
      "gun": {
       "id": "e1",
       "gun": "viper",
       "limit": 10.0
      },
      "fields": [
       {
        "area": "Twin banks",
        "type": "power",
        "mark": "",
        "goal": "Wake the grid",
        "hint": "Charge either ring. Power stays on.",
        "mortar": 0.0,
        "rings": 2,
        "either": false,
        "duration": 15.0,
        "enemies": [
         [
          "heavy",
          75.1,
          39.9
         ],
         [
          "scout",
          42.5,
          45.5
         ],
         [
          "siege",
          30.8,
          24.3
         ]
        ],
        "waves": [
         {
          "at": 11.5,
          "foes": [
           [
            "heavy",
            12.9,
            22.8
           ],
           [
            "scout",
            86.5,
            49.2
           ]
          ]
         }
        ],
        "pushes": [
         {
          "at": 15.0,
          "lull": 3.5,
          "foes": [
           [
            "heavy",
            53.9,
            21.9
           ],
           [
            "scout",
            14.1,
            60.4
           ]
          ]
         }
        ],
        "crate": false,
        "picture": "lantern-7-0"
       },
       {
        "area": "Ice dam",
        "type": "hunt",
        "mark": "heavy",
        "goal": "Break both Plows",
        "hint": "Draw the blades one way. Flank the Plows.",
        "mortar": 0.0,
        "rings": 0,
        "either": false,
        "duration": 0.0,
        "enemies": [
         [
          "heavy",
          30.2,
          42.9
         ],
         [
          "scout",
          50.0,
          26.4
         ],
         [
          "heavy",
          72.2,
          36.5
         ],
         [
          "siege",
          22.5,
          23.5
         ]
        ],
        "waves": [],
        "pushes": [],
        "crate": false,
        "picture": "lantern-7-1"
       },
       {
        "area": "Fork station",
        "type": "power",
        "mark": "",
        "goal": "Charge either end",
        "hint": "Pick a ring. One full charge closes the line.",
        "mortar": 0.0,
        "rings": 2,
        "either": true,
        "duration": 16.0,
        "enemies": [
         [
          "heavy",
          70.4,
          41.9
         ],
         [
          "scout",
          28.4,
          38.3
         ],
         [
          "siege",
          19.2,
          21.6
         ]
        ],
        "waves": [
         {
          "at": 7.0,
          "foes": [
           [
            "scout",
            13.5,
            29.8
           ],
           [
            "heavy",
            85.0,
            24.3
           ]
          ]
         }
        ],
        "pushes": [],
        "crate": false,
        "picture": "lantern-7-2"
       }
      ]
     },
     "3": {
      "pay": 18,
      "bonus": 6,
      "condition": "Save Wick radio in under 62s",
      "gun": {
       "id": "e0",
       "gun": "arc",
       "limit": 17.0
      },
      "fields": [
       {
        "area": "Steam works",
        "type": "blackout",
        "mark": "",
        "goal": "Cut the static",
        "hint": "Drop the dishes 13s apart or less.",
        "mortar": 0.0,
        "rings": 0,
        "either": false,
        "duration": 0.0,
        "enemies": [
         [
          "jammer",
          79.9,
          44.4
         ],
         [
          "jammer",
          26.0,
          24.9
         ],
         [
          "heavy",
          17.7,
          49.3
         ],
         [
          "scout",
          44.6,
          39.1
         ],
         [
          "siege",
          64.7,
          23.1
         ]
        ],
        "waves": [
         {
          "at": 12.0,
          "foes": [
           [
            "scout",
            13.2,
            24.4
           ],
           [
            "heavy",
            86.8,
            33.2
           ]
          ]
         }
        ],
        "pushes": [],
        "crate": false,
        "picture": "lantern-9-0"
       },
       {
        "area": "Wick aerial",
        "type": "power",
        "mark": "",
        "goal": "Raise the aerial",
        "hint": "Hold the aerial ring clear of Tallow.",
        "mortar": 0.0,
        "rings": 1,
        "either": false,
        "duration": 12.0,
        "enemies": [
         [
          "heavy",
          21.3,
          32.0
         ],
         [
          "scout",
          53.3,
          41.4
         ],
         [
          "scout",
          82.9,
          49.3
         ]
        ],
        "waves": [
         {
          "at": 6.2,
          "foes": [
           [
            "siege",
            62.0,
            21.3
           ],
           [
            "scout",
            13.5,
            24.7
           ]
          ]
         }
        ],
        "pushes": [],
        "crate": false,
        "picture": "lantern-9-1"
       },
       {
        "area": "Listening post",
        "type": "hunt",
        "mark": "siege",
        "goal": "Hunt both Mantas",
        "hint": "Rush a pod. Stay off the other’s marks.",
        "mortar": 0.0,
        "rings": 0,
        "either": false,
        "duration": 0.0,
        "enemies": [
         [
          "siege",
          22.5,
          25.9
         ],
         [
          "heavy",
          47.9,
          42.3
         ],
         [
          "siege",
          77.5,
          24.9
         ],
         [
          "scout",
          74.0,
          38.3
         ]
        ],
        "waves": [
         {
          "at": 10.0,
          "foes": [
           [
            "scout",
            17.1,
            35.0
           ]
          ]
         }
        ],
        "pushes": [],
        "crate": false,
        "picture": "lantern-9-2"
       }
      ]
     },
     "5": {
      "pay": 20,
      "bonus": 8,
      "condition": "Lose no more than one support",
      "gun": {
       "id": "e0",
       "gun": "sawtooth",
       "limit": 0.0
      },
      "fields": [
       {
        "area": "Breakwater",
        "type": "prow",
        "mark": "",
        "goal": "Crack the prow",
        "hint": "Dodge the red line. Flank as the saw fires.",
        "mortar": 0.0,
        "rings": 0,
        "either": false,
        "duration": 0.0,
        "enemies": [
         [
          "warlord",
          51.8,
          32.3
         ],
         [
          "scout",
          16.8,
          41.1
         ]
        ],
        "waves": [],
        "pushes": [],
        "crate": false,
        "picture": "lantern-11-0"
       },
       {
        "area": "Floodgate",
        "type": "feeds",
        "mark": "",
        "goal": "Cut both feeds",
        "hint": "Hit the two shield feeds. Dodge the crossfire.",
        "mortar": 0.0,
        "rings": 0,
        "either": false,
        "duration": 0.0,
        "enemies": [
         [
          "warlord",
          51.5,
          27.0
         ],
         [
          "jammer",
          21.6,
          34.7
         ],
         [
          "jammer",
          79.6,
          35.8
         ],
         [
          "heavy",
          37.4,
          34.3
         ],
         [
          "scout",
          56.6,
          52.8
         ]
        ],
        "waves": [
         {
          "at": 9.0,
          "foes": [
           [
            "scout",
            86.8,
            23.1
           ]
          ]
         }
        ],
        "pushes": [],
        "crate": false,
        "picture": "lantern-11-1"
       },
       {
        "area": "The tower",
        "type": "tower",
        "mark": "",
        "goal": "Save the tower",
        "hint": "Flank Big Bite at the marked leg.",
        "mortar": 0.0,
        "rings": 0,
        "either": false,
        "duration": 0.0,
        "enemies": [
         [
          "warlord",
          23.1,
          23.4
         ],
         [
          "heavy",
          64.7,
          42.2
         ],
         [
          "scout",
          83.2,
          30.3
         ]
        ],
        "waves": [
         {
          "at": 15.0,
          "foes": [
           [
            "siege",
            83.2,
            24.0
           ]
          ]
         }
        ],
        "pushes": [],
        "crate": false,
        "picture": "lantern-11-2"
       }
      ]
     }
    }
   ]
  },
  "thorn": {
   "name": "Thorn",
   "map": "Thorn Safari Park",
   "sites": [
    {
     "id": 0,
     "name": "Drumroot",
     "x": 50.0,
     "y": 87.0,
     "effect": "Field drops cost 1 part less"
    },
    {
     "id": 1,
     "name": "Spillway",
     "x": 23.0,
     "y": 63.0,
     "effect": "Enemies stay marked 3s longer"
    },
    {
     "id": 3,
     "name": "Glass Fen",
     "x": 52.0,
     "y": 40.0,
     "effect": "Feint costs 10 heat instead of 20"
    },
    {
     "id": 5,
     "name": "Front Gate",
     "x": 47.0,
     "y": 13.0,
     "effect": "Break through to the next patrol"
    }
   ],
   "links": [
    [
     0,
     1
    ],
    [
     1,
     3
    ],
    [
     3,
     5
    ]
   ],
   "advantage": [
    "",
    "",
    ""
   ],
   "patrols": [
    {
     "0": {
      "pay": 14,
      "bonus": 5,
      "condition": "Under 2 minutes with no ejections",
      "gun": {
       "id": "e2",
       "gun": "needle",
       "limit": 12.0
      },
      "fields": [
       {
        "area": "Ticket booths",
        "type": "clear",
        "mark": "",
        "goal": "Clear the booths",
        "hint": "Make a noise, then get out of the red lane.",
        "mortar": 0.0,
        "rings": 0,
        "either": false,
        "duration": 0.0,
        "enemies": [
         [
          "heavy",
          51.8,
          40.1
         ],
         [
          "scout",
          23.1,
          35.3
         ],
         [
          "ramjaw",
          53.0,
          24.6
         ]
        ],
        "waves": [
         {
          "at": 11.0,
          "foes": [
           [
            "scout",
            85.9,
            30.3
           ],
           [
            "siege",
            71.6,
            23.4
           ]
          ]
         }
        ],
        "pushes": [],
        "crate": false,
        "picture": "thorn-0-0"
       },
       {
        "area": "Wallow Road",
        "type": "clear",
        "mark": "",
        "goal": "Clear the road",
        "hint": "Hurt them first, then pounce.",
        "mortar": 0.0,
        "rings": 0,
        "either": false,
        "duration": 0.0,
        "enemies": [
         [
          "scout",
          30.2,
          34.1
         ],
         [
          "heavy",
          69.2,
          31.1
         ],
         [
          "scout",
          60.2,
          22.8
         ],
         [
          "ramjaw",
          14.7,
          25.2
         ]
        ],
        "waves": [
         {
          "at": 12.0,
          "foes": [
           [
            "heavy",
            38.0,
            21.9
           ],
           [
            "siege",
            84.1,
            21.9
           ]
          ]
         }
        ],
        "pushes": [],
        "crate": false,
        "picture": "thorn-0-1"
       },
       {
        "area": "Monorail stop",
        "type": "clear",
        "mark": "",
        "goal": "Clear the monorail stop",
        "hint": "A crowd falls faster when Mica marks it.",
        "mortar": 0.0,
        "rings": 0,
        "either": false,
        "duration": 0.0,
        "enemies": [
         [
          "heavy",
          51.2,
          35.3
         ],
         [
          "scout",
          24.3,
          38.3
         ],
         [
          "scout",
          76.9,
          36.8
         ],
         [
          "siege",
          36.8,
          23.7
         ],
         [
          "ramjaw",
          63.8,
          23.4
         ]
        ],
        "waves": [
         {
          "at": 11.0,
          "foes": [
           [
            "scout",
            17.1,
            24.3
           ],
           [
            "scout",
            84.1,
            25.8
           ]
          ]
         }
        ],
        "pushes": [],
        "crate": false,
        "picture": "thorn-0-2"
       }
      ]
     },
     "1": {
      "pay": 16,
      "bonus": 5,
      "condition": "No ejections",
      "gun": {
       "id": "e1",
       "gun": "viper",
       "limit": 10.0
      },
      "fields": [
       {
        "area": "The crest",
        "type": "clear",
        "mark": "",
        "goal": "Clear the dam",
        "hint": "Let the Ramjaw run through them.",
        "mortar": 0.0,
        "rings": 0,
        "either": false,
        "duration": 0.0,
        "enemies": [
         [
          "heavy",
          66.8,
          34.1
         ],
         [
          "scout",
          36.2,
          34.7
         ],
         [
          "ramjaw",
          76.3,
          22.2
         ]
        ],
        "waves": [
         {
          "at": 9.0,
          "foes": [
           [
            "scout",
            85.9,
            33.2
           ],
           [
            "siege",
            36.8,
            22.2
           ]
          ]
         }
        ],
        "pushes": [],
        "crate": false,
        "picture": "thorn-1-0"
       },
       {
        "area": "West bank",
        "type": "clear",
        "mark": "",
        "goal": "Clear the bank",
        "hint": "When a frill goes up, move.",
        "mortar": 0.0,
        "rings": 0,
        "either": false,
        "duration": 0.0,
        "enemies": [
         [
          "heavy",
          51.8,
          40.7
         ],
         [
          "scout",
          33.8,
          37.1
         ],
         [
          "siege",
          76.9,
          23.4
         ],
         [
          "ramjaw",
          21.3,
          23.4
         ]
        ],
        "waves": [
         {
          "at": 10.0,
          "foes": [
           [
            "scout",
            86.5,
            34.7
           ],
           [
            "scout",
            13.5,
            25.8
           ]
          ]
         }
        ],
        "pushes": [],
        "crate": false,
        "picture": "thorn-1-1"
       },
       {
        "area": "Announcements",
        "type": "crane",
        "mark": "",
        "goal": "Silence both speakers",
        "hint": "Shoot a speaker down. Stand on the box.",
        "mortar": 0.0,
        "rings": 0,
        "either": false,
        "duration": 3.0,
        "enemies": [
         [
          "heavy",
          57.2,
          33.5
         ],
         [
          "scout",
          21.3,
          36.8
         ],
         [
          "speaker",
          29.6,
          32.0
         ],
         [
          "speaker",
          72.2,
          30.3
         ],
         [
          "ramjaw",
          84.7,
          23.4
         ]
        ],
        "waves": [
         {
          "at": 9.0,
          "foes": [
           [
            "scout",
            13.5,
            28.8
           ],
           [
            "heavy",
            86.5,
            43.7
           ]
          ]
         }
        ],
        "pushes": [],
        "crate": false,
        "picture": "thorn-1-2"
       }
      ]
     },
     "3": {
      "pay": 18,
      "bonus": 6,
      "condition": "No ejections",
      "gun": {
       "id": "e0",
       "gun": "arc",
       "limit": 17.0
      },
      "fields": [
       {
        "area": "Car Six",
        "type": "crank",
        "mark": "",
        "goal": "Crank the tram down",
        "hint": "Hold the crank. Step out of the red lane.",
        "mortar": 0.0,
        "rings": 1,
        "either": false,
        "duration": 12.0,
        "enemies": [
         [
          "heavy",
          51.8,
          41.3
         ],
         [
          "scout",
          61.4,
          36.2
         ],
         [
          "ramjaw",
          78.1,
          23.7
         ]
        ],
        "waves": [
         {
          "at": 9.0,
          "foes": [
           [
            "siege",
            51.2,
            20.7
           ],
           [
            "scout",
            86.5,
            43.1
           ]
          ]
         }
        ],
        "pushes": [],
        "crate": false,
        "picture": "thorn-3-0"
       },
       {
        "area": "Boardwalk",
        "type": "clear",
        "mark": "",
        "goal": "Clear the boardwalk",
        "hint": "Pin them against the rocks.",
        "mortar": 0.0,
        "rings": 0,
        "either": false,
        "duration": 0.0,
        "enemies": [
         [
          "heavy",
          57.8,
          38.0
         ],
         [
          "scout",
          24.9,
          35.3
         ],
         [
          "siege",
          78.7,
          24.3
         ],
         [
          "ramjaw",
          15.9,
          23.7
         ]
        ],
        "waves": [
         {
          "at": 9.0,
          "foes": [
           [
            "scout",
            86.5,
            41.6
           ],
           [
            "heavy",
            32.6,
            21.9
           ]
          ]
         }
        ],
        "pushes": [],
        "crate": false,
        "picture": "thorn-3-1"
       },
       {
        "area": "Shelter road",
        "type": "escort",
        "mark": "",
        "goal": "Bring the car to shelter",
        "hint": "Clear the road. Stand by a stalled car.",
        "mortar": 0.0,
        "rings": 0,
        "either": false,
        "duration": 0.0,
        "enemies": [
         [
          "heavy",
          53.0,
          37.1
         ],
         [
          "scout",
          16.5,
          29.4
         ],
         [
          "scout",
          81.7,
          35.6
         ],
         [
          "ramjaw",
          14.7,
          22.8
         ]
        ],
        "waves": [
         {
          "at": 9.0,
          "foes": [
           [
            "siege",
            38.0,
            21.9
           ]
          ]
         },
         {
          "at": 17.0,
          "foes": [
           [
            "scout",
            86.5,
            48.2
           ]
          ]
         }
        ],
        "pushes": [],
        "crate": false,
        "picture": "thorn-3-2"
       }
      ]
     },
     "5": {
      "pay": 22,
      "bonus": 8,
      "condition": "No ejections",
      "gun": {
       "id": "e0",
       "gun": "finale",
       "limit": 0.0
      },
      "fields": [
       {
        "area": "Sightings Guaranteed",
        "type": "clear",
        "mark": "",
        "goal": "Break the gate guard",
        "hint": "Same trick. Two shields.",
        "mortar": 0.0,
        "rings": 0,
        "either": false,
        "duration": 0.0,
        "enemies": [
         [
          "heavy",
          32.0,
          37.1
         ],
         [
          "heavy",
          68.0,
          36.5
         ],
         [
          "ramjaw",
          31.4,
          23.7
         ],
         [
          "ramjaw",
          69.2,
          23.1
         ]
        ],
        "waves": [
         {
          "at": 9.0,
          "foes": [
           [
            "scout",
            86.5,
            43.7
           ],
           [
            "scout",
            13.5,
            43.7
           ],
           [
            "siege",
            50.0,
            22.8
           ]
          ]
         }
        ],
        "pushes": [],
        "crate": false,
        "picture": "thorn-5-0"
       },
       {
        "area": "The gate road",
        "type": "clear",
        "mark": "",
        "goal": "Clear the gate road",
        "hint": "Work from one side to the other.",
        "mortar": 0.0,
        "rings": 0,
        "either": false,
        "duration": 0.0,
        "enemies": [
         [
          "heavy",
          50.6,
          38.3
         ],
         [
          "scout",
          21.3,
          33.2
         ],
         [
          "scout",
          78.1,
          32.3
         ],
         [
          "siege",
          75.1,
          23.7
         ],
         [
          "ramjaw",
          23.7,
          22.2
         ]
        ],
        "waves": [
         {
          "at": 10.0,
          "foes": [
           [
            "heavy",
            24.3,
            30.3
           ],
           [
            "scout",
            75.7,
            40.4
           ]
          ]
         },
         {
          "at": 19.0,
          "foes": [
           [
            "siege",
            23.7,
            22.8
           ]
          ]
         }
        ],
        "pushes": [],
        "crate": false,
        "picture": "thorn-5-1"
       },
       {
        "area": "The grand finale",
        "type": "show",
        "mark": "",
        "goal": "Stop Pipkin",
        "hint": "Make him charge into a rock, then shoot.",
        "mortar": 0.0,
        "rings": 0,
        "either": false,
        "duration": 0.0,
        "enemies": [
         [
          "warlord",
          51.2,
          30.8
         ],
         [
          "ramjaw",
          15.3,
          35.6
         ],
         [
          "ramjaw",
          85.3,
          31.4
         ]
        ],
        "waves": [],
        "pushes": [],
        "crate": false,
        "picture": "thorn-5-2"
       }
      ]
     }
    },
    {
     "0": {
      "pay": 14,
      "bonus": 5,
      "condition": "Under 2 minutes with no ejections",
      "gun": {
       "id": "e2",
       "gun": "needle",
       "limit": 12.0
      },
      "fields": [
       {
        "area": "Ticket booths",
        "type": "clear",
        "mark": "",
        "goal": "Clear the booths",
        "hint": "Make a noise, then get out of the red lane.",
        "mortar": 0.0,
        "rings": 0,
        "either": false,
        "duration": 0.0,
        "enemies": [
         [
          "heavy",
          51.8,
          40.1
         ],
         [
          "scout",
          23.1,
          35.3
         ],
         [
          "ramjaw",
          53.0,
          24.6
         ]
        ],
        "waves": [
         {
          "at": 11.0,
          "foes": [
           [
            "scout",
            85.9,
            30.3
           ],
           [
            "siege",
            71.6,
            23.4
           ],
           [
            "scout",
            87.1,
            24.3
           ]
          ]
         }
        ],
        "pushes": [],
        "crate": false,
        "picture": "thorn-6-0"
       },
       {
        "area": "Wallow Road",
        "type": "clear",
        "mark": "",
        "goal": "Clear the road",
        "hint": "Hurt them first, then pounce.",
        "mortar": 0.0,
        "rings": 0,
        "either": false,
        "duration": 0.0,
        "enemies": [
         [
          "scout",
          30.2,
          34.1
         ],
         [
          "heavy",
          69.2,
          31.1
         ],
         [
          "scout",
          60.2,
          22.8
         ],
         [
          "ramjaw",
          14.7,
          25.2
         ]
        ],
        "waves": [
         {
          "at": 12.0,
          "foes": [
           [
            "heavy",
            38.0,
            21.9
           ],
           [
            "siege",
            84.1,
            21.9
           ],
           [
            "scout",
            87.1,
            24.3
           ]
          ]
         }
        ],
        "pushes": [],
        "crate": false,
        "picture": "thorn-6-1"
       },
       {
        "area": "Monorail stop",
        "type": "clear",
        "mark": "",
        "goal": "Clear the monorail stop",
        "hint": "A crowd falls faster when Mica marks it.",
        "mortar": 0.0,
        "rings": 0,
        "either": false,
        "duration": 0.0,
        "enemies": [
         [
          "heavy",
          51.2,
          35.3
         ],
         [
          "scout",
          24.3,
          38.3
         ],
         [
          "scout",
          76.9,
          36.8
         ],
         [
          "siege",
          36.8,
          23.7
         ],
         [
          "ramjaw",
          63.8,
          23.4
         ]
        ],
        "waves": [
         {
          "at": 11.0,
          "foes": [
           [
            "scout",
            17.1,
            24.3
           ],
           [
            "scout",
            84.1,
            25.8
           ],
           [
            "scout",
            87.1,
            24.3
           ]
          ]
         }
        ],
        "pushes": [],
        "crate": false,
        "picture": "thorn-6-2"
       }
      ]
     },
     "1": {
      "pay": 16,
      "bonus": 5,
      "condition": "No ejections",
      "gun": {
       "id": "e1",
       "gun": "viper",
       "limit": 10.0
      },
      "fields": [
       {
        "area": "The crest",
        "type": "clear",
        "mark": "",
        "goal": "Clear the dam",
        "hint": "Let the Ramjaw run through them.",
        "mortar": 0.0,
        "rings": 0,
        "either": false,
        "duration": 0.0,
        "enemies": [
         [
          "heavy",
          66.8,
          34.1
         ],
         [
          "scout",
          36.2,
          34.7
         ],
         [
          "ramjaw",
          76.3,
          22.2
         ]
        ],
        "waves": [
         {
          "at": 9.0,
          "foes": [
           [
            "scout",
            85.9,
            33.2
           ],
           [
            "siege",
            36.8,
            22.2
           ],
           [
            "scout",
            12.9,
            24.3
           ]
          ]
         }
        ],
        "pushes": [],
        "crate": false,
        "picture": "thorn-7-0"
       },
       {
        "area": "West bank",
        "type": "clear",
        "mark": "",
        "goal": "Clear the bank",
        "hint": "When a frill goes up, move.",
        "mortar": 0.0,
        "rings": 0,
        "either": false,
        "duration": 0.0,
        "enemies": [
         [
          "heavy",
          51.8,
          40.7
         ],
         [
          "scout",
          33.8,
          37.1
         ],
         [
          "siege",
          76.9,
          23.4
         ],
         [
          "ramjaw",
          21.3,
          23.4
         ]
        ],
        "waves": [
         {
          "at": 10.0,
          "foes": [
           [
            "scout",
            86.5,
            34.7
           ],
           [
            "scout",
            13.5,
            25.8
           ],
           [
            "scout",
            12.9,
            24.3
           ]
          ]
         }
        ],
        "pushes": [],
        "crate": false,
        "picture": "thorn-7-1"
       },
       {
        "area": "Announcements",
        "type": "crane",
        "mark": "",
        "goal": "Silence both speakers",
        "hint": "Shoot a speaker down. Stand on the box.",
        "mortar": 0.0,
        "rings": 0,
        "either": false,
        "duration": 3.0,
        "enemies": [
         [
          "heavy",
          57.2,
          33.5
         ],
         [
          "scout",
          21.3,
          36.8
         ],
         [
          "speaker",
          29.6,
          32.0
         ],
         [
          "speaker",
          72.2,
          30.3
         ],
         [
          "ramjaw",
          84.7,
          23.4
         ]
        ],
        "waves": [
         {
          "at": 9.0,
          "foes": [
           [
            "scout",
            13.5,
            28.8
           ],
           [
            "heavy",
            86.5,
            43.7
           ],
           [
            "scout",
            12.9,
            24.3
           ]
          ]
         }
        ],
        "pushes": [],
        "crate": false,
        "picture": "thorn-7-2"
       }
      ]
     },
     "3": {
      "pay": 18,
      "bonus": 6,
      "condition": "No ejections",
      "gun": {
       "id": "e0",
       "gun": "arc",
       "limit": 17.0
      },
      "fields": [
       {
        "area": "Car Six",
        "type": "crank",
        "mark": "",
        "goal": "Crank the tram down",
        "hint": "Hold the crank. Step out of the red lane.",
        "mortar": 0.0,
        "rings": 1,
        "either": false,
        "duration": 12.0,
        "enemies": [
         [
          "heavy",
          51.8,
          41.3
         ],
         [
          "scout",
          61.4,
          36.2
         ],
         [
          "ramjaw",
          78.1,
          23.7
         ]
        ],
        "waves": [
         {
          "at": 9.0,
          "foes": [
           [
            "siege",
            51.2,
            20.7
           ],
           [
            "scout",
            86.5,
            43.1
           ],
           [
            "scout",
            12.9,
            24.3
           ]
          ]
         }
        ],
        "pushes": [],
        "crate": false,
        "picture": "thorn-9-0"
       },
       {
        "area": "Boardwalk",
        "type": "clear",
        "mark": "",
        "goal": "Clear the boardwalk",
        "hint": "Pin them against the rocks.",
        "mortar": 0.0,
        "rings": 0,
        "either": false,
        "duration": 0.0,
        "enemies": [
         [
          "heavy",
          57.8,
          38.0
         ],
         [
          "scout",
          24.9,
          35.3
         ],
         [
          "siege",
          78.7,
          24.3
         ],
         [
          "ramjaw",
          15.9,
          23.7
         ]
        ],
        "waves": [
         {
          "at": 9.0,
          "foes": [
           [
            "scout",
            86.5,
            41.6
           ],
           [
            "heavy",
            32.6,
            21.9
           ],
           [
            "scout",
            12.9,
            24.3
           ]
          ]
         }
        ],
        "pushes": [],
        "crate": false,
        "picture": "thorn-9-1"
       },
       {
        "area": "Shelter road",
        "type": "escort",
        "mark": "",
        "goal": "Bring the car to shelter",
        "hint": "Clear the road. Stand by a stalled car.",
        "mortar": 0.0,
        "rings": 0,
        "either": false,
        "duration": 0.0,
        "enemies": [
         [
          "heavy",
          53.0,
          37.1
         ],
         [
          "scout",
          16.5,
          29.4
         ],
         [
          "scout",
          81.7,
          35.6
         ],
         [
          "ramjaw",
          14.7,
          22.8
         ]
        ],
        "waves": [
         {
          "at": 9.0,
          "foes": [
           [
            "siege",
            38.0,
            21.9
           ],
           [
            "scout",
            12.9,
            24.3
           ]
          ]
         },
         {
          "at": 17.0,
          "foes": [
           [
            "scout",
            86.5,
            48.2
           ]
          ]
         }
        ],
        "pushes": [],
        "crate": false,
        "picture": "thorn-9-2"
       }
      ]
     },
     "5": {
      "pay": 22,
      "bonus": 8,
      "condition": "No ejections",
      "gun": {
       "id": "e0",
       "gun": "finale",
       "limit": 0.0
      },
      "fields": [
       {
        "area": "Sightings Guaranteed",
        "type": "clear",
        "mark": "",
        "goal": "Break the gate guard",
        "hint": "Same trick. Two shields.",
        "mortar": 0.0,
        "rings": 0,
        "either": false,
        "duration": 0.0,
        "enemies": [
         [
          "heavy",
          32.0,
          37.1
         ],
         [
          "heavy",
          68.0,
          36.5
         ],
         [
          "ramjaw",
          31.4,
          23.7
         ],
         [
          "ramjaw",
          69.2,
          23.1
         ]
        ],
        "waves": [
         {
          "at": 9.0,
          "foes": [
           [
            "scout",
            86.5,
            43.7
           ],
           [
            "scout",
            13.5,
            43.7
           ],
           [
            "siege",
            50.0,
            22.8
           ],
           [
            "scout",
            12.9,
            24.3
           ]
          ]
         }
        ],
        "pushes": [],
        "crate": false,
        "picture": "thorn-11-0"
       },
       {
        "area": "The gate road",
        "type": "clear",
        "mark": "",
        "goal": "Clear the gate road",
        "hint": "Work from one side to the other.",
        "mortar": 0.0,
        "rings": 0,
        "either": false,
        "duration": 0.0,
        "enemies": [
         [
          "heavy",
          50.6,
          38.3
         ],
         [
          "scout",
          21.3,
          33.2
         ],
         [
          "scout",
          78.1,
          32.3
         ],
         [
          "siege",
          75.1,
          23.7
         ],
         [
          "ramjaw",
          23.7,
          22.2
         ]
        ],
        "waves": [
         {
          "at": 10.0,
          "foes": [
           [
            "heavy",
            24.3,
            30.3
           ],
           [
            "scout",
            75.7,
            40.4
           ],
           [
            "scout",
            12.9,
            24.3
           ]
          ]
         },
         {
          "at": 19.0,
          "foes": [
           [
            "siege",
            23.7,
            22.8
           ]
          ]
         }
        ],
        "pushes": [],
        "crate": false,
        "picture": "thorn-11-1"
       },
       {
        "area": "The grand finale",
        "type": "show",
        "mark": "",
        "goal": "Stop Pipkin",
        "hint": "Make him charge into a rock, then shoot.",
        "mortar": 0.0,
        "rings": 0,
        "either": false,
        "duration": 0.0,
        "enemies": [
         [
          "warlord",
          51.2,
          30.8
         ],
         [
          "ramjaw",
          15.3,
          35.6
         ],
         [
          "ramjaw",
          85.3,
          31.4
         ]
        ],
        "waves": [],
        "pushes": [],
        "crate": false,
        "picture": "thorn-11-2"
       }
      ]
     }
    }
   ]
  }
 },
 "tallow": {
  "scout": {
   "hp": 132,
   "range": 13.0
  },
  "heavy": {
   "hp": 208,
   "range": 15.0
  },
  "siege": {
   "hp": 176,
   "range": 31.0
  },
  "warlord": {
   "hp": 620,
   "range": 20.0
  }
 },
 "dinosaurs": {
  "scout": {
   "hp": 132,
   "range": 13.0
  },
  "heavy": {
   "hp": 236,
   "range": 15.0
  },
  "siege": {
   "hp": 147,
   "range": 28.0
  },
  "warlord": {
   "hp": 4340,
   "range": 20.0
  }
 }
};
