// IPL 2026 Teams Data
export interface Team {
  id: string;
  slug: string;
  name: string;
  shortName: string;
  primaryColor: string;
  secondaryColor: string;
  logo: string;        // path to official logo in /public/logos/
  logoText: string;    // text fallback
  city: string;
  homeVenue: string;
  titlesWon: number;
  founded: number;
  captain: string;
  coach: string;
  description: string;
  strengths: string[];
  weaknesses: string[];
  aiInsight: string;
  // Points table data
  points: number;
  played: number;
  won: number;
  lost: number;
  nrr: number;
  recentForm: ('W' | 'L')[]; // last 5 matches
}

export const IPL_TEAMS: Team[] = [
  {
    id: "pbks",
    slug: "punjab-kings",
    name: "Punjab Kings",
    shortName: "PBKS",
    primaryColor: "#ED1B24",
    secondaryColor: "#A7A9AC",
    logo: "/logos/pbks.png",
    logoText: "PBKS",
    city: "Mohali",
    homeVenue: "PCA Stadium",
    titlesWon: 0,
    founded: 2008,
    captain: "Shikhar Dhawan",
    coach: "Trevor Bayliss",
    description: "Punjab Kings are known for their explosive batting and aggressive style.",
    strengths: ["Powerful batting", "Aggressive openers"],
    weaknesses: ["Death bowling", "Inconsistency"],
    aiInsight: "Predicted to finish in the top 4 in 2026.",
    points: 13, played: 8, won: 6, lost: 2, nrr: 1.043,
    recentForm: ['L', 'W', 'W', 'W', 'W']
  },
  {
    id: "rcb",
    slug: "royal-challengers-bangalore",
    name: "Royal Challengers Bengaluru",
    shortName: "RCB",
    primaryColor: "#EC1C24",
    secondaryColor: "#000000",
    logo: "/logos/rcb.png",
    logoText: "RCB",
    city: "Bangalore",
    homeVenue: "M. Chinnaswamy Stadium",
    titlesWon: 1,
    founded: 2008,
    captain: "Faf du Plessis",
    coach: "Andy Flower",
    description: "A team known for star power and aggressive intent.",
    strengths: ["Explosive batting", "Chinnaswamy advantage"],
    weaknesses: ["Bowling depth"],
    aiInsight: "Batting scores 22% more runs at home.",
    points: 12, played: 9, won: 6, lost: 3, nrr: 1.420,
    recentForm: ['L', 'W', 'W', 'L', 'W']
  },
  {
    id: "srh",
    slug: "sunrisers-hyderabad",
    name: "Sunrisers Hyderabad",
    shortName: "SRH",
    primaryColor: "#F7A721",
    secondaryColor: "#E95428",
    logo: "/logos/srh.png",
    logoText: "SRH",
    city: "Hyderabad",
    homeVenue: "Rajiv Gandhi International Stadium",
    titlesWon: 1,
    founded: 2012,
    captain: "Pat Cummins",
    coach: "Daniel Vettori",
    description: "Former champions with an ultraaggressive batting approach.",
    strengths: ["Ultraaggressive batting", "Opening partnership"],
    weaknesses: ["Spin bowling"],
    aiInsight: "Powerplay run rate has improved 47%.",
    points: 12, played: 9, won: 6, lost: 3, nrr: 0.832,
    recentForm: ['W', 'W', 'W', 'W', 'W']
  },
  {
    id: "rr",
    slug: "rajasthan-royals",
    name: "Rajasthan Royals",
    shortName: "RR",
    primaryColor: "#E83C7E",
    secondaryColor: "#254AA5",
    logo: "/logos/rr.png",
    logoText: "RR",
    city: "Jaipur",
    homeVenue: "Sawai Mansingh Stadium",
    titlesWon: 2,
    founded: 2008,
    captain: "Sanju Samson",
    coach: "Kumar Sangakkara",
    description: "Known for unearthing hidden gems and tactical brilliance.",
    strengths: ["Player discovery", "Spin variety"],
    weaknesses: ["Star power depth"],
    aiInsight: "Discover players who outperform their price by 2.7x.",
    points: 12, played: 9, won: 6, lost: 3, nrr: 0.617,
    recentForm: ['W', 'L', 'W', 'L', 'L']
  },
  {
    id: "gt",
    slug: "gujarat-titans",
    name: "Gujarat Titans",
    shortName: "GT",
    primaryColor: "#1C1C1C",
    secondaryColor: "#00B2FF",
    logo: "/logos/gt.png",
    logoText: "GT",
    city: "Ahmedabad",
    homeVenue: "Narendra Modi Stadium",
    titlesWon: 2,
    founded: 2022,
    captain: "Shubman Gill",
    coach: "Ashish Nehra",
    description: "The fastest team to win back-to-back titles in IPL history.",
    strengths: ["Team cohesion", "Bowling variety"],
    weaknesses: ["Middle-order power"],
    aiInsight: "Team-first approach yields 28% better playoff results.",
    points: 10, played: 9, won: 5, lost: 4, nrr: 1.043,
    recentForm: ['W', 'W', 'L', 'L', 'W']
  },
  {
    id: "mi",
    slug: "mumbai-indians",
    name: "Mumbai Indians",
    shortName: "MI",
    primaryColor: "#004BA0",
    secondaryColor: "#D4AF37",
    logo: "/logos/mi.png",
    logoText: "MI",
    city: "Mumbai",
    homeVenue: "Wankhede Stadium",
    titlesWon: 5,
    founded: 2008,
    captain: "Hardik Pandya",
    coach: "Mark Boucher",
    description: "The most successful franchise in IPL history with 5 titles.",
    strengths: ["World-class pace attack", "Explosive top order"],
    weaknesses: ["Middle-order fragility"],
    aiInsight: "Win probability increases by 23% when stars bat together late.",
    points: 8, played: 11, won: 4, lost: 7, nrr: -0.124,
    recentForm: ['L', 'L', 'W', 'L', 'W']
  },
  {
    id: "csk",
    slug: "chennai-super-kings",
    name: "Chennai Super Kings",
    shortName: "CSK",
    primaryColor: "#FDB913",
    secondaryColor: "#0066B3",
    logo: "/logos/csk.png",
    logoText: "CSK",
    city: "Chennai",
    homeVenue: "MA Chidambaram Stadium",
    titlesWon: 5,
    founded: 2008,
    captain: "Ruturaj Gaikwad",
    coach: "Stephen Fleming",
    description: "Most consistent franchise with 5 titles.",
    strengths: ["Tactical acumen", "Spin mastery"],
    weaknesses: ["Ageing squad"],
    aiInsight: "Chasing success rate at Chepauk is 68%.",
    points: 8, played: 11, won: 4, lost: 7, nrr: -0.250,
    recentForm: ['L', 'W', 'L', 'L', 'W']
  },
  {
    id: "kkr",
    slug: "kolkata-knight-riders",
    name: "Kolkata Knight Riders",
    shortName: "KKR",
    primaryColor: "#3A225D",
    secondaryColor: "#D4AF37",
    logo: "/logos/kkr.png",
    logoText: "KKR",
    city: "Kolkata",
    homeVenue: "Eden Gardens",
    titlesWon: 3,
    founded: 2008,
    captain: "Shreyas Iyer",
    coach: "Chandrakant Pandit",
    description: "Three-time champions known for mystery spin.",
    strengths: ["Mystery spin", "Power hitting"],
    weaknesses: ["Pace bowling"],
    aiInsight: "Mystery spinners take 31% more wickets in middle overs.",
    points: 6, played: 12, won: 3, lost: 9, nrr: -0.842,
    recentForm: ['L', 'L', 'L', 'W', 'L']
  },
  {
    id: "dc",
    slug: "delhi-capitals",
    name: "Delhi Capitals",
    shortName: "DC",
    primaryColor: "#0078BC",
    secondaryColor: "#EF1B23",
    logo: "/logos/dc.png",
    logoText: "DC",
    city: "Delhi",
    homeVenue: "Arun Jaitley Stadium",
    titlesWon: 0,
    founded: 2008,
    captain: "Axar Patel",
    coach: "Ricky Ponting",
    description: "Perennial contenders with a strong young core.",
    strengths: ["Young talent", "All-round balance"],
    weaknesses: ["Big match temperament"],
    aiInsight: "Young batsmen have highest powerplay average in league.",
    points: 6, played: 12, won: 3, lost: 9, nrr: -1.102,
    recentForm: ['L', 'W', 'L', 'L', 'L']
  },
  {
    id: "lsg",
    slug: "lucknow-super-giants",
    name: "Lucknow Super Giants",
    shortName: "LSG",
    primaryColor: "#A72B2A",
    secondaryColor: "#FBBE00",
    logo: "/logos/lsg.png",
    logoText: "LSG",
    city: "Lucknow",
    homeVenue: "BRSABV Ekana Cricket Stadium",
    titlesWon: 0,
    founded: 2022,
    captain: "KL Rahul",
    coach: "Justin Langer",
    description: "Newer franchise that's quickly become competitive.",
    strengths: ["Balanced squad", "KL Rahul anchor"],
    weaknesses: ["Spin attack"],
    aiInsight: "Qualification model shows 73% probability with KL's average.",
    points: 4, played: 11, won: 2, lost: 9, nrr: -1.340,
    recentForm: ['L', 'L', 'L', 'L', 'W']
  },
];

export function getTeamById(id: string): Team | undefined {
  return IPL_TEAMS.find(t => t.id === id);
}

export function getTeamBySlug(slug: string): Team | undefined {
  return IPL_TEAMS.find(t => t.slug === slug);
}
