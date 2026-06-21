// AGCT question bank — 140 scored items (original AGCT items 11–150).
// Answer key & item content reproduce the original Army General Classification Test
// as digitized by the public-domain PsychScale/CognitiveMetrics AGCT reproduction.
// `answer` is the 1-based index of the correct option.
const AGCT_QUESTIONS = [
 {
  "n": 1,
  "orig": 11,
  "type": "verbal",
  "text": "The organization of teams FOSTERS interest in games",
  "image": null,
  "options": [
   "spoils",
   "changes",
   "develops",
   "stops"
  ],
  "answer": 3
 },
 {
  "n": 2,
  "orig": 12,
  "type": "verbal",
  "text": "The captain gave a VIVID description of the camp.",
  "image": null,
  "options": [
   "true",
   "clear",
   "long",
   "short"
  ],
  "answer": 2
 },
 {
  "n": 3,
  "orig": 13,
  "type": "verbal",
  "text": "The new bomb sight is very EFFECTIVE",
  "image": null,
  "options": [
   "important",
   "desirable",
   "successful",
   "simple"
  ],
  "answer": 3
 },
 {
  "n": 4,
  "orig": 14,
  "type": "verbal",
  "text": "The men were ASSEMBLED in the mess hall",
  "image": null,
  "options": [
   "eating",
   "billeted",
   "playing",
   "gathered"
  ],
  "answer": 4
 },
 {
  "n": 5,
  "orig": 15,
  "type": "verbal",
  "text": "The smaller gun was PREFERABLE",
  "image": null,
  "options": [
   "lighter",
   "more desirable",
   "older",
   "more accurate"
  ],
  "answer": 2
 },
 {
  "n": 6,
  "orig": 16,
  "type": "verbal",
  "text": "The ADMINISTRATION of the camp is handled by officers",
  "image": null,
  "options": [
   "construction",
   "action",
   "service",
   "management"
  ],
  "answer": 4
 },
 {
  "n": 7,
  "orig": 17,
  "type": "verbal",
  "text": "The company WITHSTOOD the rifle fire",
  "image": null,
  "options": [
   "retreated from",
   "opposed successfully",
   "advanced toward",
   "was defeated by"
  ],
  "answer": 2
 },
 {
  "n": 8,
  "orig": 18,
  "type": "verbal",
  "text": "Big guns were UTILIZED in the attack.",
  "image": null,
  "options": [
   "abandoned",
   "useless",
   "used",
   "moved"
  ],
  "answer": 3
 },
 {
  "n": 9,
  "orig": 19,
  "type": "arithmetic",
  "text": "With which can Sergeant Jones buy the most? (A penny is 1 cent, a nickel is 5 cents, a dime is 10 cents, and a quarter is 25 cents)",
  "image": null,
  "options": [
   "3 dimes and 2 nickels",
   "5 dimes",
   "1 quarter, 1 dime, and 4 nickels",
   "3 dimes, 3 nickels, and 4 pennies"
  ],
  "answer": 3
 },
 {
  "n": 10,
  "orig": 20,
  "type": "arithmetic",
  "text": "How many cartridges does a private have if he has 41 cartridges and uses 2 dozen of them?",
  "image": null,
  "options": [
   "21",
   "17",
   "65",
   "39"
  ],
  "answer": 2
 },
 {
  "n": 11,
  "orig": 21,
  "type": "arithmetic",
  "text": "Private Black had 26 cartridges, Private Green had 3 times as many as Black, and Private Brown had 19 less than Green. How many did Brown have?",
  "image": null,
  "options": [
   "49",
   "51",
   "59",
   "69"
  ],
  "answer": 3
 },
 {
  "n": 12,
  "orig": 22,
  "type": "arithmetic",
  "text": "The cost to the Army of installing a new windowpane is 75 cents. if the glass costs 23 cents and the putty 2 cents, how much does the time and labor of the glazier cost?",
  "image": null,
  "options": [
   "35 cents",
   "50 cents",
   "40 cents",
   "25 cents"
  ],
  "answer": 2
 },
 {
  "n": 13,
  "orig": 23,
  "type": "arithmetic",
  "text": "Private Billings bought some books for $9. He sold them to his bunkmates for $10, making $0.25 on each book. How many books were there?",
  "image": null,
  "options": [
   "4",
   "6",
   "8",
   "10"
  ],
  "answer": 1
 },
 {
  "n": 14,
  "orig": 24,
  "type": "arithmetic",
  "text": "Company A has 54 trucks in active service. Company B has only 1/6 as many, and one of these is broken down. How many trucks in active service does Company B have?",
  "image": null,
  "options": [
   "5",
   "6",
   "8",
   "9"
  ],
  "answer": 3
 },
 {
  "n": 15,
  "orig": 25,
  "type": "arithmetic",
  "text": "If there are 20 cans of beans in a case, and a case costs $1.50, what is the price per can?",
  "image": null,
  "options": [
   "5¼ cents",
   "6½ cents",
   "7½ cents",
   "8¼ cents"
  ],
  "answer": 3
 },
 {
  "n": 16,
  "orig": 26,
  "type": "arithmetic",
  "text": "What is the average number of rounds of ammunition fired per day if a machine gunner fires 231 rounds in 7 days?",
  "image": null,
  "options": [
   "37",
   "66",
   "33",
   "1617"
  ],
  "answer": 3
 },
 {
  "n": 17,
  "orig": 27,
  "type": "spatial",
  "text": "How many boxes? Note: ALL boxes are the same size within a question.",
  "image": "q163.jpg",
  "options": [
   "5",
   "4",
   "3",
   "6"
  ],
  "answer": 1
 },
 {
  "n": 18,
  "orig": 28,
  "type": "spatial",
  "text": "How many boxes?",
  "image": "q164.jpg",
  "options": [
   "4",
   "5",
   "8",
   "6"
  ],
  "answer": 2
 },
 {
  "n": 19,
  "orig": 29,
  "type": "spatial",
  "text": "How many boxes?",
  "image": "q165.jpg",
  "options": [
   "5",
   "6",
   "8",
   "10"
  ],
  "answer": 2
 },
 {
  "n": 20,
  "orig": 30,
  "type": "spatial",
  "text": "How many boxes?",
  "image": "q166.jpg",
  "options": [
   "6",
   "3",
   "4",
   "5"
  ],
  "answer": 4
 },
 {
  "n": 21,
  "orig": 31,
  "type": "spatial",
  "text": "How many boxes?",
  "image": "q167.jpg",
  "options": [
   "15",
   "17",
   "20",
   "18"
  ],
  "answer": 4
 },
 {
  "n": 22,
  "orig": 32,
  "type": "spatial",
  "text": "How many boxes?",
  "image": "q168.jpg",
  "options": [
   "9",
   "27",
   "18",
   "36"
  ],
  "answer": 2
 },
 {
  "n": 23,
  "orig": 33,
  "type": "spatial",
  "text": "How many boxes?",
  "image": "q169.jpg",
  "options": [
   "5",
   "7",
   "6",
   "8"
  ],
  "answer": 2
 },
 {
  "n": 24,
  "orig": 34,
  "type": "spatial",
  "text": "How many boxes?",
  "image": "q170.jpg",
  "options": [
   "5",
   "7",
   "9",
   "11"
  ],
  "answer": 2
 },
 {
  "n": 25,
  "orig": 35,
  "type": "verbal",
  "text": "One man can IMPAIR the work of a whole squad",
  "image": null,
  "options": [
   "spoil",
   "replace",
   "repair",
   "improve"
  ],
  "answer": 1
 },
 {
  "n": 26,
  "orig": 36,
  "type": "verbal",
  "text": "EMPLACEMENTS for the guns were provided",
  "image": null,
  "options": [
   "foundations",
   "wheels",
   "extra parts",
   "trucks"
  ],
  "answer": 1
 },
 {
  "n": 27,
  "orig": 37,
  "type": "verbal",
  "text": "The trucks VEERED to the south.",
  "image": null,
  "options": [
   "drove",
   "turned",
   "climbed",
   "faced"
  ],
  "answer": 2
 },
 {
  "n": 28,
  "orig": 38,
  "type": "verbal",
  "text": "The soldier's HABILIMENTS were in good order.",
  "image": null,
  "options": [
   "papers",
   "letters",
   "books",
   "clothes"
  ],
  "answer": 4
 },
 {
  "n": 29,
  "orig": 39,
  "type": "verbal",
  "text": "The TERRAIN was flat.",
  "image": null,
  "options": [
   "ground",
   "river bed",
   "terrace",
   "base"
  ],
  "answer": 1
 },
 {
  "n": 30,
  "orig": 40,
  "type": "arithmetic",
  "text": "The tank's speed EXCEEDED 30 miles an hour",
  "image": null,
  "options": [
   "was more than",
   "equalled",
   "almost reached",
   "was less than"
  ],
  "answer": 1
 },
 {
  "n": 31,
  "orig": 41,
  "type": "arithmetic",
  "text": "If there are 24 cans of peaches to a case, and a case costs $2.64, what is the price per can?",
  "image": null,
  "options": [
   "10 cents",
   "11 cents",
   "12 cents",
   "13 cents"
  ],
  "answer": 2
 },
 {
  "n": 32,
  "orig": 42,
  "type": "arithmetic",
  "text": "How many cartridges does a rifleman have in each pile if he sorts 228 cartridges into 3 equal piles?",
  "image": null,
  "options": [
   "76",
   "57",
   "684",
   "77"
  ],
  "answer": 1
 },
 {
  "n": 33,
  "orig": 43,
  "type": "arithmetic",
  "text": "Private A spends 45 cents a day at the canteen. Private B spends 38 cents a day at the canteen. How much more does A spend than B in a 7-day week?",
  "image": null,
  "options": [
   "35 cents",
   "42 cents",
   "49 cents",
   "56 cents"
  ],
  "answer": 3
 },
 {
  "n": 34,
  "orig": 44,
  "type": "arithmetic",
  "text": "An airplane was assessed at $4,800. The rate of taxation was $3 per $800. How much were the taxes on the airplane?",
  "image": null,
  "options": [
   "$18",
   "$17",
   "$16",
   "$20"
  ],
  "answer": 1
 },
 {
  "n": 35,
  "orig": 45,
  "type": "arithmetic",
  "text": "The perimeter of the square barracks is 140 feet. What is the length of each side?",
  "image": null,
  "options": [
   "25 feet",
   "45 feet",
   "15 feet",
   "35 feet"
  ],
  "answer": 4
 },
 {
  "n": 36,
  "orig": 46,
  "type": "arithmetic",
  "text": "How many cubic feet of gunpowder will fill a bin 11 feet long, 7 feet wide, and 6 feet high?",
  "image": null,
  "options": [
   "231",
   "83",
   "462",
   "662"
  ],
  "answer": 3
 },
 {
  "n": 37,
  "orig": 47,
  "type": "spatial",
  "text": "How many boxes?",
  "image": "q183.jpg",
  "options": [
   "4",
   "5",
   "6",
   "7"
  ],
  "answer": 2
 },
 {
  "n": 38,
  "orig": 48,
  "type": "spatial",
  "text": "How many boxes?",
  "image": "q184.jpg",
  "options": [
   "4",
   "10",
   "6",
   "8"
  ],
  "answer": 4
 },
 {
  "n": 39,
  "orig": 49,
  "type": "spatial",
  "text": "How many boxes?",
  "image": "q185.jpg",
  "options": [
   "7",
   "10",
   "14",
   "12"
  ],
  "answer": 4
 },
 {
  "n": 40,
  "orig": 50,
  "type": "spatial",
  "text": "How many boxes?",
  "image": "q186.jpg",
  "options": [
   "4",
   "3",
   "6",
   "5"
  ],
  "answer": 4
 },
 {
  "n": 41,
  "orig": 51,
  "type": "spatial",
  "text": "How many boxes?",
  "image": "q187.jpg",
  "options": [
   "8",
   "9",
   "10",
   "11"
  ],
  "answer": 1
 },
 {
  "n": 42,
  "orig": 52,
  "type": "spatial",
  "text": "How many boxes?",
  "image": "q188.jpg",
  "options": [
   "7",
   "6",
   "8",
   "9"
  ],
  "answer": 3
 },
 {
  "n": 43,
  "orig": 53,
  "type": "verbal",
  "text": "The fortress was ACCESSIBLE",
  "image": null,
  "options": [
   "formidable",
   "approachable",
   "defensible",
   "blockaded"
  ],
  "answer": 2
 },
 {
  "n": 44,
  "orig": 54,
  "type": "verbal",
  "text": "A good soldier is one without excessive EGOTISM",
  "image": null,
  "options": [
   "weight",
   "stature",
   "stupidity",
   "conceit"
  ],
  "answer": 4
 },
 {
  "n": 45,
  "orig": 55,
  "type": "verbal",
  "text": "A DETONATION was heard.",
  "image": null,
  "options": [
   "crash",
   "voice",
   "explosion",
   "wail"
  ],
  "answer": 3
 },
 {
  "n": 46,
  "orig": 56,
  "type": "verbal",
  "text": "The man was MANACLED and taken to the guardhouse",
  "image": null,
  "options": [
   "captured",
   "questioned",
   "handcuffed",
   "rebuked"
  ],
  "answer": 3
 },
 {
  "n": 47,
  "orig": 57,
  "type": "verbal",
  "text": "He was UNWAVERING in his loyalty",
  "image": null,
  "options": [
   "fickle",
   "mistaken",
   "steadfast",
   "correct"
  ],
  "answer": 3
 },
 {
  "n": 48,
  "orig": 58,
  "type": "verbal",
  "text": "It was the officer's PREROGATIVE to give orders.",
  "image": null,
  "options": [
   "right",
   "task",
   "characteristic",
   "habit"
  ],
  "answer": 1
 },
 {
  "n": 49,
  "orig": 59,
  "type": "arithmetic",
  "text": "The first regiment of Cavalry had 120 horses. The second regiment had only 70 percent as many. How many horses did the second regiment have?",
  "image": null,
  "options": [
   "96",
   "84",
   "75",
   "115"
  ],
  "answer": 2
 },
 {
  "n": 50,
  "orig": 60,
  "type": "arithmetic",
  "text": "Private Jones spent 1/2 of his allowance on stationery, 1/8 on tobacco, and 1/4 on recreation. He still had $6 left. How much did he have originally?",
  "image": null,
  "options": [
   "$48",
   "$54",
   "$64",
   "$72"
  ],
  "answer": 1
 },
 {
  "n": 51,
  "orig": 61,
  "type": "arithmetic",
  "text": "If 60 automatic rifles cost the same as 2 machine guns, how many automatic rifles can be bought for the price of 5 machine guns?",
  "image": null,
  "options": [
   "300",
   "180",
   "150",
   "120"
  ],
  "answer": 3
 },
 {
  "n": 52,
  "orig": 62,
  "type": "arithmetic",
  "text": "How many cubic feet of earth must be removed to form a trench 6 feet deep, 5 feet wide, and 200 feet long?",
  "image": null,
  "options": [
   "3,000",
   "6,000",
   "9,000",
   "12,000"
  ],
  "answer": 2
 },
 {
  "n": 53,
  "orig": 63,
  "type": "arithmetic",
  "text": "If a tank goes 150 feet in 10 seconds, how many feet does it go in 1/5 of a second?",
  "image": null,
  "options": [
   "3",
   "5",
   "6",
   "10"
  ],
  "answer": 1
 },
 {
  "n": 54,
  "orig": 64,
  "type": "arithmetic",
  "text": "If the concrete curbing and gutter on a street cost $0.65 per running foot, what is the cost for the curbing and gutter on both sides of a road 500 feet long through a camp?",
  "image": null,
  "options": [
   "$775",
   "$325",
   "$650",
   "$690"
  ],
  "answer": 3
 },
 {
  "n": 55,
  "orig": 65,
  "type": "spatial",
  "text": "How many boxes?",
  "image": "q201.jpg",
  "options": [
   "7",
   "6",
   "5",
   "4"
  ],
  "answer": 1
 },
 {
  "n": 56,
  "orig": 66,
  "type": "spatial",
  "text": "How many boxes?",
  "image": "q202.jpg",
  "options": [
   "12",
   "7",
   "9",
   "10"
  ],
  "answer": 4
 },
 {
  "n": 57,
  "orig": 67,
  "type": "spatial",
  "text": "How many boxes?",
  "image": "q203.jpg",
  "options": [
   "11",
   "9",
   "15",
   "14"
  ],
  "answer": 4
 },
 {
  "n": 58,
  "orig": 68,
  "type": "spatial",
  "text": "How many boxes?",
  "image": "q204.jpg",
  "options": [
   "5",
   "8",
   "6",
   "7"
  ],
  "answer": 3
 },
 {
  "n": 59,
  "orig": 69,
  "type": "spatial",
  "text": "How many boxes?",
  "image": "q205.jpg",
  "options": [
   "4",
   "5",
   "6",
   "7"
  ],
  "answer": 4
 },
 {
  "n": 60,
  "orig": 70,
  "type": "spatial",
  "text": "How many boxes?",
  "image": "q206.jpg",
  "options": [
   "8",
   "10",
   "9",
   "11"
  ],
  "answer": 3
 },
 {
  "n": 61,
  "orig": 71,
  "type": "verbal",
  "text": "The scout CACHED some food before he left",
  "image": null,
  "options": [
   "ate",
   "took",
   "cooked",
   "hid"
  ],
  "answer": 4
 },
 {
  "n": 62,
  "orig": 72,
  "type": "verbal",
  "text": "VISUAL defects are not common among soldiers",
  "image": null,
  "options": [
   "hearing",
   "observable",
   "seeing",
   "speech"
  ],
  "answer": 3
 },
 {
  "n": 63,
  "orig": 73,
  "type": "verbal",
  "text": "His high IDEALS made his friends like him.",
  "image": null,
  "options": [
   "standards",
   "skills",
   "hopes",
   "thoughts"
  ],
  "answer": 1
 },
 {
  "n": 64,
  "orig": 74,
  "type": "verbal",
  "text": "The bravery of every soldier was MANIFEST",
  "image": null,
  "options": [
   "wise",
   "evident",
   "rewarded",
   "fierce"
  ],
  "answer": 2
 },
 {
  "n": 65,
  "orig": 75,
  "type": "verbal",
  "text": "Smith received a COMMENDATION for his marksmanship",
  "image": null,
  "options": [
   "compliment",
   "reproof",
   "punishment",
   "grade"
  ],
  "answer": 1
 },
 {
  "n": 66,
  "orig": 76,
  "type": "verbal",
  "text": "The walls of the barracks were CALCIMINED",
  "image": null,
  "options": [
   "whitewashed",
   "painted",
   "weather stripped",
   "strengthened"
  ],
  "answer": 1
 },
 {
  "n": 67,
  "orig": 77,
  "type": "arithmetic",
  "text": "A commission house which had already supplied 2,000 barrels of apples to a cantonment delivered the remainder of its stock to 30 mess halls. Of this remainder each mess hall received 50 barrels. What was the total number of barrels supplied?",
  "image": null,
  "options": [
   "1,500",
   "3,500",
   "6,500",
   "10,000"
  ],
  "answer": 2
 },
 {
  "n": 68,
  "orig": 78,
  "type": "arithmetic",
  "text": "If a circle has 360 degrees, how many degrees of a circle graph would you shade to show that 20 percent of the men in the Army are officers.",
  "image": null,
  "options": [
   "20",
   "30",
   "36",
   "72"
  ],
  "answer": 4
 },
 {
  "n": 69,
  "orig": 79,
  "type": "arithmetic",
  "text": "A car which two officers bought cost $350. Officer A paid 3/7 of the amount. How much did Officer B pay?",
  "image": null,
  "options": [
   "$150",
   "$200",
   "$300",
   "$250"
  ],
  "answer": 2
 },
 {
  "n": 70,
  "orig": 80,
  "type": "arithmetic",
  "text": "A scout car goes 40 miles per hour on paved roads, and 25 miles per hour cross-country. How long will it take to cover 200 miles if 1/4 of the way is cross-country?",
  "image": null,
  "options": [
   "2 hours",
   "3¾ hours",
   "5¾ hours",
   "9 hours"
  ],
  "answer": 3
 },
 {
  "n": 71,
  "orig": 81,
  "type": "arithmetic",
  "text": "If a strip of cloth 30 inches long will shrink to 28 inches when washed, how many inches long will a 75-inch strip be after shrinking?",
  "image": null,
  "options": [
   "70",
   "71",
   "72",
   "73"
  ],
  "answer": 1
 },
 {
  "n": 72,
  "orig": 82,
  "type": "arithmetic",
  "text": "From four gun squads of 16 men each, 5/8 of the men in one squad are released, as are 1/2 of a second squad, 3/4 of a third squad, and 1/8 of the remaining squad. What fraction of the total number of men have been released?",
  "image": null,
  "options": [
   "1/2",
   "47/64",
   "17/32",
   "3/8"
  ],
  "answer": 1
 },
 {
  "n": 73,
  "orig": 83,
  "type": "spatial",
  "text": "How many boxes?",
  "image": "q219.jpg",
  "options": [
   "9",
   "6",
   "7",
   "8"
  ],
  "answer": 4
 },
 {
  "n": 74,
  "orig": 84,
  "type": "spatial",
  "text": "How many boxes?",
  "image": "q220.jpg",
  "options": [
   "5",
   "4",
   "6",
   "7"
  ],
  "answer": 3
 },
 {
  "n": 75,
  "orig": 85,
  "type": "spatial",
  "text": "How many boxes?",
  "image": "q221.jpg",
  "options": [
   "7",
   "8",
   "9",
   "10"
  ],
  "answer": 3
 },
 {
  "n": 76,
  "orig": 86,
  "type": "spatial",
  "text": "How many boxes?",
  "image": "q222.jpg",
  "options": [
   "8",
   "10",
   "12",
   "6"
  ],
  "answer": 2
 },
 {
  "n": 77,
  "orig": 87,
  "type": "spatial",
  "text": "How many boxes?",
  "image": "q223.jpg",
  "options": [
   "20",
   "15",
   "25",
   "10"
  ],
  "answer": 1
 },
 {
  "n": 78,
  "orig": 88,
  "type": "spatial",
  "text": "How many boxes?",
  "image": "q224.jpg",
  "options": [
   "50",
   "42",
   "48",
   "54"
  ],
  "answer": 1
 },
 {
  "n": 79,
  "orig": 89,
  "type": "verbal",
  "text": "The soldier was INHERENTLY suited to his duties.",
  "image": null,
  "options": [
   "naturally",
   "certainly",
   "completely",
   "externally"
  ],
  "answer": 1
 },
 {
  "n": 80,
  "orig": 90,
  "type": "verbal",
  "text": "The IMPACT of the bomb broke many windows.",
  "image": null,
  "options": [
   "fragments",
   "noise",
   "striking",
   "weight"
  ],
  "answer": 3
 },
 {
  "n": 81,
  "orig": 91,
  "type": "verbal",
  "text": "The duty was PRIMARILY a military one.",
  "image": null,
  "options": [
   "chiefly",
   "only",
   "definitely",
   "usually"
  ],
  "answer": 1
 },
 {
  "n": 82,
  "orig": 92,
  "type": "verbal",
  "text": "His ATTAINMENTS as a gunner were well known.",
  "image": null,
  "options": [
   "duties",
   "accomplishments",
   "experiences",
   "lessons"
  ],
  "answer": 2
 },
 {
  "n": 83,
  "orig": 93,
  "type": "verbal",
  "text": "His job was to SYNCRHONIZE the firing of the guns.",
  "image": null,
  "options": [
   "count",
   "coordinate",
   "order",
   "simplify"
  ],
  "answer": 2
 },
 {
  "n": 84,
  "orig": 94,
  "type": "verbal",
  "text": "The camp ABUTS ON the highway.",
  "image": null,
  "options": [
   "opens up",
   "borders on",
   "ends on",
   "is seen from"
  ],
  "answer": 2
 },
 {
  "n": 85,
  "orig": 95,
  "type": "arithmetic",
  "text": "At a certain Army post there are 2,160 men. Of these people 1/2 are in the Engineer school, 1/3 in the Chemical Warfare School, 1/9 in the Quartermaster School, and the rest in the Infantry School. How many men are there in the Infantry School?",
  "image": null,
  "options": [
   "160",
   "180",
   "120",
   "240"
  ],
  "answer": 3
 },
 {
  "n": 86,
  "orig": 96,
  "type": "arithmetic",
  "text": "If a scout car goes 300 feet in 15 seconds, how many feet does it go in 1/5 of a second?",
  "image": null,
  "options": [
   "4",
   "5",
   "6",
   "10"
  ],
  "answer": 1
 },
 {
  "n": 87,
  "orig": 97,
  "type": "arithmetic",
  "text": "In a certain Army post there are 10,000 men, 8 percent of whom are commissioned officers. Of the commissioned officers, 60 percent are regular officers, the rest reserve officers. How many reserve officers are there in the post?",
  "image": null,
  "options": [
   "600",
   "480",
   "320",
   "400"
  ],
  "answer": 3
 },
 {
  "n": 88,
  "orig": 98,
  "type": "arithmetic",
  "text": "How much would you have left if from 11 yards 2 feet 9 inches away you took away 7 yards 2 feet 11 inches?",
  "image": null,
  "options": [
   "3 yards 2 inches",
   "4 yards 2 inches",
   "3 yards 2 feet 10 inches",
   "4 yards 4 feet 2 inches"
  ],
  "answer": 3
 },
 {
  "n": 89,
  "orig": 99,
  "type": "arithmetic",
  "text": "If a replacement center is 20 percent full and is accommodating 2,500 men, how many men can be accommodated when it is filled to capacity?",
  "image": null,
  "options": [
   "125,500",
   "12,500",
   "50,000",
   "10,000"
  ],
  "answer": 2
 },
 {
  "n": 90,
  "orig": 100,
  "type": "arithmetic",
  "text": "At a certain Army post there are 1,500 men. Of these 400 are in the Engineer School, 400 in the Chemical Warfare School, and 250 in the Quartermaster School. The rest of the men are in the Infantry School. What fraction of the men is in the Infantry School?",
  "image": null,
  "options": [
   "1/6",
   "2/9",
   "3/10",
   "1/3"
  ],
  "answer": 3
 },
 {
  "n": 91,
  "orig": 101,
  "type": "spatial",
  "text": "How many boxes?",
  "image": "q237.jpg",
  "options": [
   "9",
   "7",
   "8",
   "6"
  ],
  "answer": 1
 },
 {
  "n": 92,
  "orig": 102,
  "type": "spatial",
  "text": "How many boxes?",
  "image": "q238.jpg",
  "options": [
   "9",
   "5",
   "10",
   "7"
  ],
  "answer": 1
 },
 {
  "n": 93,
  "orig": 103,
  "type": "spatial",
  "text": "How many boxes?",
  "image": "q239.jpg",
  "options": [
   "6",
   "8",
   "5",
   "7"
  ],
  "answer": 2
 },
 {
  "n": 94,
  "orig": 104,
  "type": "spatial",
  "text": "How many boxes?",
  "image": "q240.jpg",
  "options": [
   "8",
   "10",
   "6",
   "12"
  ],
  "answer": 2
 },
 {
  "n": 95,
  "orig": 105,
  "type": "spatial",
  "text": "How many boxes?",
  "image": "q241.jpg",
  "options": [
   "7",
   "8",
   "9",
   "6"
  ],
  "answer": 3
 },
 {
  "n": 96,
  "orig": 106,
  "type": "spatial",
  "text": "How many boxes?",
  "image": "q242.jpg",
  "options": [
   "11",
   "10",
   "6",
   "12"
  ],
  "answer": 1
 },
 {
  "n": 97,
  "orig": 107,
  "type": "verbal",
  "text": "The weight of the gun RESTRICTS its use.",
  "image": null,
  "options": [
   "limits",
   "allows",
   "eliminates",
   "insures"
  ],
  "answer": 1
 },
 {
  "n": 98,
  "orig": 108,
  "type": "verbal",
  "text": "The officer was well known for his successful PROGNOSTICATIONS.",
  "image": null,
  "options": [
   "lies",
   "attacks",
   "predictions",
   "deeds"
  ],
  "answer": 3
 },
 {
  "n": 99,
  "orig": 109,
  "type": "verbal",
  "text": "Prive Smith's reputation was VINDICATED",
  "image": null,
  "options": [
   "doubted",
   "cleared",
   "known",
   "lost"
  ],
  "answer": 2
 },
 {
  "n": 100,
  "orig": 110,
  "type": "verbal",
  "text": "Private Jones found Army life ABSORBING",
  "image": null,
  "options": [
   "engrossing",
   "boring",
   "different",
   "stimulating"
  ],
  "answer": 1
 },
 {
  "n": 101,
  "orig": 111,
  "type": "verbal",
  "text": "The tactics of the troops were DECEPTIVE",
  "image": null,
  "options": [
   "delusive",
   "speedy",
   "invisible",
   "fatiguing"
  ],
  "answer": 1
 },
 {
  "n": 102,
  "orig": 112,
  "type": "verbal",
  "text": "The original message from the signalman was FALLACIOUS",
  "image": null,
  "options": [
   "faltering",
   "stopped",
   "false",
   "misunderstood"
  ],
  "answer": 3
 },
 {
  "n": 103,
  "orig": 113,
  "type": "arithmetic",
  "text": "A truck goes 6 miles per hour when traveling uphill, and 27 miles per hour when going downhill. How long will it take to go 90 miles if 2/5 of the way is uphill?",
  "image": null,
  "options": [
   "5⅔ hours",
   "8 hours",
   "8¼ hours",
   "10⅓ hours"
  ],
  "answer": 2
 },
 {
  "n": 104,
  "orig": 114,
  "type": "arithmetic",
  "text": "A soldier spent 1/10 of his money for cigarettes and 5 times as much for postage stamps. he then had $0.52 left. How much money did he have originally?",
  "image": null,
  "options": [
   "$1.30",
   "$1.40",
   "$1.50",
   "$1.60"
  ],
  "answer": 1
 },
 {
  "n": 105,
  "orig": 115,
  "type": "arithmetic",
  "text": "A barracks room 20 feet by 17 feet has a rug 15 feet by 10 feet. The space around the rug has an area of how many square feet?",
  "image": null,
  "options": [
   "150",
   "135",
   "190",
   "199"
  ],
  "answer": 3
 },
 {
  "n": 106,
  "orig": 116,
  "type": "arithmetic",
  "text": "If it takes 12 men 5 hours to dig a trench, how many men are needed to dig it in 2 hours?",
  "image": null,
  "options": [
   "20",
   "24",
   "26",
   "30"
  ],
  "answer": 4
 },
 {
  "n": 107,
  "orig": 117,
  "type": "arithmetic",
  "text": "An armored car travels at the rate of 50 miles per hour on paved roads. It takes 4 hours to make a trip of 150 miles, 2/3 of which was on paved roads and the rest on unpaved roads. How fast (miles per hour) did the car travel on unpaved roads?",
  "image": null,
  "options": [
   "12½",
   "25",
   "30",
   "37½"
  ],
  "answer": 2
 },
 {
  "n": 108,
  "orig": 118,
  "type": "arithmetic",
  "text": "In digging a trench 800 yards long, two crews of workers started at opposite ends and worked toward the center. When the trench was completed, one of the crews had dug only 7/9 as much as the other. How much of the trench was dug by the faster crew?",
  "image": null,
  "options": [
   "350 yards",
   "375 yards",
   "410 yards",
   "450 yards"
  ],
  "answer": 4
 },
 {
  "n": 109,
  "orig": 119,
  "type": "spatial",
  "text": "How many boxes?",
  "image": "q255.jpg",
  "options": [
   "8",
   "9",
   "6",
   "11"
  ],
  "answer": 2
 },
 {
  "n": 110,
  "orig": 120,
  "type": "spatial",
  "text": "How many boxes?",
  "image": "q256.jpg",
  "options": [
   "9",
   "10",
   "12",
   "13"
  ],
  "answer": 3
 },
 {
  "n": 111,
  "orig": 121,
  "type": "spatial",
  "text": "How many boxes?",
  "image": "q257.jpg",
  "options": [
   "6",
   "8",
   "7",
   "9"
  ],
  "answer": 3
 },
 {
  "n": 112,
  "orig": 122,
  "type": "spatial",
  "text": "How many boxes?",
  "image": "q258.jpg",
  "options": [
   "14",
   "12",
   "13",
   "10"
  ],
  "answer": 3
 },
 {
  "n": 113,
  "orig": 123,
  "type": "spatial",
  "text": "How many boxes?",
  "image": "q259.jpg",
  "options": [
   "8",
   "10",
   "9",
   "11"
  ],
  "answer": 3
 },
 {
  "n": 114,
  "orig": 124,
  "type": "spatial",
  "text": "How many boxes?",
  "image": "q260.jpg",
  "options": [
   "9",
   "8",
   "10",
   "11"
  ],
  "answer": 1
 },
 {
  "n": 115,
  "orig": 125,
  "type": "verbal",
  "text": "The platoon was DEPLOYED",
  "image": null,
  "options": [
   "in a single file",
   "under cover",
   "at work",
   "spread out"
  ],
  "answer": 4
 },
 {
  "n": 116,
  "orig": 126,
  "type": "verbal",
  "text": "There was a sudden CESSATION of firing",
  "image": null,
  "options": [
   "stopping",
   "renewal",
   "burst",
   "decrease"
  ],
  "answer": 1
 },
 {
  "n": 117,
  "orig": 127,
  "type": "verbal",
  "text": "The sergeant had a STENTORIAN voice",
  "image": null,
  "options": [
   "low",
   "gruff",
   "loud",
   "tenor"
  ],
  "answer": 3
 },
 {
  "n": 118,
  "orig": 128,
  "type": "verbal",
  "text": "Bad weather AFFECTS airplane speeds",
  "image": null,
  "options": [
   "reduces",
   "increases",
   "causes",
   "influences"
  ],
  "answer": 4
 },
 {
  "n": 119,
  "orig": 129,
  "type": "verbal",
  "text": "The officer ABROGATED the order",
  "image": null,
  "options": [
   "repeated",
   "revoked",
   "issued",
   "explained"
  ],
  "answer": 2
 },
 {
  "n": 120,
  "orig": 130,
  "type": "verbal",
  "text": "The scouts found a WEIR across the stream.",
  "image": null,
  "options": [
   "bridge",
   "dam",
   "pontoon",
   "ford"
  ],
  "answer": 2
 },
 {
  "n": 121,
  "orig": 131,
  "type": "arithmetic",
  "text": "A staff sergeant is instructed to travel from A to B, a distance of 450 miles. He goes by railroad for 3/5 of the way at an average speed of 50 miles per hour. The rest of the trip he goes by automobile for 30 miles per hour. Allowing 6 minutes for the transfer, how long did the trip take?",
  "image": null,
  "options": [
   "11.4 hours",
   "11.5 hours",
   "12.6 hours",
   "12.7 hours"
  ],
  "answer": 2
 },
 {
  "n": 122,
  "orig": 132,
  "type": "arithmetic",
  "text": "How many minutes will it take to fill a tank by three pipes running simultaneously if each pipe running alone can fill the tank in 30 minutes, 45 minutes, and 90 minutes respectively?",
  "image": null,
  "options": [
   "4",
   "6⅔",
   "15",
   "30"
  ],
  "answer": 3
 },
 {
  "n": 123,
  "orig": 133,
  "type": "arithmetic",
  "text": "What will be the length of a camouflage area which is to cover 50,000 square feet of ground and is to be 5 times as long as it is wide?",
  "image": null,
  "options": [
   "400 feet",
   "500 feet",
   "600 feet",
   "5,000 feet"
  ],
  "answer": 2
 },
 {
  "n": 124,
  "orig": 134,
  "type": "arithmetic",
  "text": "If cavalry post has enough oats to last 45 horses 144 days. how many days will the oats last 20 horses?",
  "image": null,
  "options": [
   "324",
   "208",
   "479",
   "300"
  ],
  "answer": 1
 },
 {
  "n": 125,
  "orig": 135,
  "type": "arithmetic",
  "text": "Camp A has 3 times as many men as Camp B. Camp C has 5 times as many men as Camp B. Camp C has how many times as many men as Camp A?",
  "image": null,
  "options": [
   "3/5",
   "1⅔",
   "8",
   "15"
  ],
  "answer": 2
 },
 {
  "n": 126,
  "orig": 136,
  "type": "arithmetic",
  "text": "it takes 8 minutes for a tractor to travel 1 mile. The average speed of a motorcycle is 4 times that of a tractor. What is the speed of the motorcycle in miles per hour?",
  "image": null,
  "options": [
   "22",
   "30",
   "32",
   "40"
  ],
  "answer": 2
 },
 {
  "n": 127,
  "orig": 137,
  "type": "spatial",
  "text": "How many boxes?",
  "image": "q273.jpg",
  "options": [
   "10",
   "12",
   "11",
   "13"
  ],
  "answer": 3
 },
 {
  "n": 128,
  "orig": 138,
  "type": "spatial",
  "text": "How many boxes?",
  "image": "q274.jpg",
  "options": [
   "9",
   "7",
   "10",
   "8"
  ],
  "answer": 1
 },
 {
  "n": 129,
  "orig": 139,
  "type": "spatial",
  "text": "How many boxes?",
  "image": "q275.jpg",
  "options": [
   "9",
   "10",
   "11",
   "12"
  ],
  "answer": 2
 },
 {
  "n": 130,
  "orig": 140,
  "type": "spatial",
  "text": "How many boxes?",
  "image": "q276.jpg",
  "options": [
   "9",
   "12",
   "11",
   "10"
  ],
  "answer": 3
 },
 {
  "n": 131,
  "orig": 141,
  "type": "spatial",
  "text": "How many boxes?",
  "image": "q277.jpg",
  "options": [
   "10",
   "11",
   "12",
   "13"
  ],
  "answer": 2
 },
 {
  "n": 132,
  "orig": 142,
  "type": "spatial",
  "text": "How many boxes?",
  "image": "q278.jpg",
  "options": [
   "10",
   "11",
   "13",
   "14"
  ],
  "answer": 4
 },
 {
  "n": 133,
  "orig": 143,
  "type": "verbal",
  "text": "The officer INSTILLED confidence.",
  "image": null,
  "options": [
   "needed",
   "developed",
   "imparted",
   "possessed"
  ],
  "answer": 3
 },
 {
  "n": 134,
  "orig": 144,
  "type": "verbal",
  "text": "A HALCYON atmosphere pervaded the camp.",
  "image": null,
  "options": [
   "riotous",
   "quiet",
   "stormy",
   "happy"
  ],
  "answer": 2
 },
 {
  "n": 135,
  "orig": 145,
  "type": "verbal",
  "text": "He had A SUPERFICIAL knowledge of regulations.",
  "image": null,
  "options": [
   "an excellent",
   "a broad",
   "a superior",
   "a shallow"
  ],
  "answer": 4
 },
 {
  "n": 136,
  "orig": 146,
  "type": "arithmetic",
  "text": "Camp A has twice as many men as Camp B, and Camp C has 7 times as many men as Camp B. Camp A has how many times as many men as Camp C?",
  "image": null,
  "options": [
   "2/7",
   "3½",
   "5",
   "14"
  ],
  "answer": 1
 },
 {
  "n": 137,
  "orig": 147,
  "type": "arithmetic",
  "text": "The sum of three angles of a triangle is 180 degrees. The angles are to each other as 1 : 3 : 5. What is the largest angle of the triangle?",
  "image": null,
  "options": [
   "80 degrees",
   "90 degrees",
   "100 degrees",
   "120 degrees"
  ],
  "answer": 3
 },
 {
  "n": 138,
  "orig": 148,
  "type": "arithmetic",
  "text": "In a regiment of 1,800 men there are 144 corporals. If it is desired that 1 man in every 10 have the rank of corporal, what percentage of the regiment must be promoted to fill the vacancies?",
  "image": null,
  "options": [
   "2.3",
   "3.6",
   "4",
   "2"
  ],
  "answer": 4
 },
 {
  "n": 139,
  "orig": 149,
  "type": "arithmetic",
  "text": "What is the area in square inches of a certain target, rectangular in shape, which is 8 inches long and has a diagonal of 10 inches?",
  "image": null,
  "options": [
   "16",
   "40",
   "48",
   "80"
  ],
  "answer": 3
 },
 {
  "n": 140,
  "orig": 150,
  "type": "arithmetic",
  "text": "The clerk at headquarter can type 60 words a minute. How long will it take him to type 10 letters, 5 of which consist of 480 words each, the other 5 of 600 words each?",
  "image": null,
  "options": [
   "50 minutes",
   "1 hour 20 minutes",
   "1 hour 30 minutes",
   "2 hours 15 minutes"
  ],
  "answer": 3
 }
];

// SD-15 IQ norm table, indexed by the rounded raw score (correct − wrong/3).
// Verbatim from the original AGCT reproduction normData.
const AGCT_NORM_DATA = [66, 67, 68, 70, 72, 72, 73, 74, 74, 75, 76, 77, 78, 78, 78, 79, 80, 80, 80, 81, 81, 82, 83, 83, 84, 84, 85, 85, 86, 86, 87, 87, 88, 89, 90, 90, 90, 91, 92, 92, 92, 93, 94, 94, 95, 96, 96, 96, 97, 98, 98, 98, 99, 100, 101, 102, 102, 103, 103, 104, 104, 105, 106, 106, 107, 108, 108, 109, 109, 110, 110, 111, 112, 112, 113, 114, 114, 115, 116, 116, 116, 117, 118, 119, 120, 120, 120, 121, 122, 122, 123, 124, 125, 126, 126, 126, 127, 128, 128, 129, 130, 131, 132, 132, 133, 134, 134, 135, 136, 137, 138, 138, 138, 139, 139, 140, 140, 140, 140, 141, 141, 142, 142, 143, 143, 144, 144, 144, 144, 145, 145, 146, 146, 146, 146, 147, 147, 148, 148, 149, 149];
