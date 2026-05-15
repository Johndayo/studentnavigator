// University data for Student Navigator — Nigerian Institutions

export interface University {
  id: string;
  name: string;
  shortName: string;
  type: "federal" | "state" | "private" | "college";
  faculties: Faculty[];
}

export interface Faculty {
  id: string;
  name: string;
  departments: Department[];
}

export interface Department {
  id: string;
  name: string;
}

export interface ProcessStep {
  id: number;
  title: string;
  description: string;
  documents?: string[];
  location?: string;
  deadline?: string;
  tips?: string[];
  completed?: boolean;
}

export interface ProcessGuide {
  id: string;
  title: string;
  icon: string;
  category: "clearance" | "registration" | "hostel" | "fees";
  steps: ProcessStep[];
  deadline?: string;
}

export interface DeadlineAlert {
  id: string;
  title: string;
  date: string;
  category: string;
  urgent: boolean;
}

// ─── Common faculty/department templates ────────────────────────────

const scienceDepts: Department[] = [
  { id: "csc", name: "Computer Science" },
  { id: "math", name: "Mathematics" },
  { id: "phy", name: "Physics" },
  { id: "chem", name: "Chemistry" },
  { id: "micro", name: "Microbiology" },
  { id: "bio", name: "Biochemistry" },
  { id: "bot", name: "Botany" },
  { id: "zoo", name: "Zoology" },
  { id: "geo", name: "Geology" },
  { id: "stats", name: "Statistics" },
  { id: "indchem", name: "Industrial Chemistry" },
];

const engineeringDepts: Department[] = [
  { id: "cve", name: "Civil Engineering" },
  { id: "eee", name: "Electrical/Electronics Engineering" },
  { id: "mce", name: "Mechanical Engineering" },
  { id: "che", name: "Chemical Engineering" },
  { id: "cpe", name: "Computer Engineering" },
  { id: "age", name: "Agricultural Engineering" },
  { id: "pte", name: "Petroleum Engineering" },
  { id: "ine", name: "Industrial Engineering" },
];

const socialSciDepts: Department[] = [
  { id: "eco", name: "Economics" },
  { id: "pol", name: "Political Science" },
  { id: "soc", name: "Sociology" },
  { id: "psy", name: "Psychology" },
  { id: "pub", name: "Public Administration" },
  { id: "mas", name: "Mass Communication" },
  { id: "geo-ss", name: "Geography" },
  { id: "ir", name: "International Relations" },
];

const artsDepts: Department[] = [
  { id: "eng", name: "English & Literary Studies" },
  { id: "his", name: "History & International Studies" },
  { id: "phi", name: "Philosophy" },
  { id: "rel", name: "Religious Studies" },
  { id: "lin", name: "Linguistics" },
  { id: "fre", name: "French" },
  { id: "mus", name: "Music" },
  { id: "the", name: "Theatre Arts" },
  { id: "fin", name: "Fine & Applied Arts" },
];

const lawDepts: Department[] = [
  { id: "law", name: "Law" },
];

const medDepts: Department[] = [
  { id: "med", name: "Medicine & Surgery" },
  { id: "nur", name: "Nursing Science" },
  { id: "mls", name: "Medical Laboratory Science" },
  { id: "ana", name: "Anatomy" },
  { id: "physio", name: "Physiology" },
  { id: "phn", name: "Public Health" },
];

const educationDepts: Department[] = [
  { id: "edu-sc", name: "Science Education" },
  { id: "edu-arts", name: "Arts Education" },
  { id: "edu-tech", name: "Educational Technology" },
  { id: "guid", name: "Guidance & Counselling" },
  { id: "edu-mgmt", name: "Educational Management" },
  { id: "ece", name: "Early Childhood Education" },
  { id: "phy-ed", name: "Physical & Health Education" },
];

const agricDepts: Department[] = [
  { id: "agr", name: "Agronomy" },
  { id: "ans", name: "Animal Science" },
  { id: "fwm", name: "Forestry & Wildlife Management" },
  { id: "age-eco", name: "Agricultural Economics" },
  { id: "sse", name: "Soil Science" },
  { id: "fst", name: "Food Science & Technology" },
  { id: "fis", name: "Fisheries" },
  { id: "agx", name: "Agricultural Extension" },
];

const mgmtSciDepts: Department[] = [
  { id: "acc", name: "Accounting" },
  { id: "bus", name: "Business Administration" },
  { id: "ban", name: "Banking & Finance" },
  { id: "mkt", name: "Marketing" },
  { id: "ins", name: "Insurance" },
  { id: "act", name: "Actuarial Science" },
];

const envSciDepts: Department[] = [
  { id: "arc", name: "Architecture" },
  { id: "bld", name: "Building Technology" },
  { id: "est", name: "Estate Management" },
  { id: "qty", name: "Quantity Surveying" },
  { id: "urp", name: "Urban & Regional Planning" },
  { id: "svy", name: "Surveying & Geoinformatics" },
];

const pharmDepts: Department[] = [
  { id: "pcol", name: "Pharmacology" },
  { id: "pcog", name: "Pharmacognosy" },
  { id: "pchm", name: "Pharmaceutical Chemistry" },
  { id: "pmic", name: "Pharmaceutical Microbiology" },
  { id: "cpp", name: "Clinical Pharmacy" },
  { id: "pit", name: "Pharmaceutics & Industrial Pharmacy" },
];

const nursingDepts: Department[] = [
  { id: "gnur", name: "General Nursing" },
  { id: "mnur", name: "Midwifery" },
  { id: "phnur", name: "Public Health Nursing" },
  { id: "psynur", name: "Psychiatric Nursing" },
  { id: "pednur", name: "Paediatric Nursing" },
  { id: "cnur", name: "Community Nursing" },
];

// ─── Helper to create standard faculties ────────────────────────────

function stdFaculties(opts?: {
  noEngineering?: boolean;
  noLaw?: boolean;
  noMedicine?: boolean;
  noAgriculture?: boolean;
  noEnvSci?: boolean;
  noPharmacy?: boolean;
  noMgmtSci?: boolean;
  extraFaculties?: Faculty[];
}): Faculty[] {
  const facs: Faculty[] = [
    { id: "science", name: "Faculty of Science", departments: scienceDepts },
    ...(!opts?.noEngineering ? [{ id: "engineering", name: "Faculty of Engineering", departments: engineeringDepts }] : []),
    { id: "social-sciences", name: "Faculty of Social Sciences", departments: socialSciDepts },
    { id: "arts", name: "Faculty of Arts", departments: artsDepts },
    ...(!opts?.noLaw ? [{ id: "law", name: "Faculty of Law", departments: lawDepts }] : []),
    ...(!opts?.noMedicine ? [{ id: "medicine", name: "Faculty of Medicine / Health Sciences", departments: medDepts }] : []),
    { id: "education", name: "Faculty of Education", departments: educationDepts },
    ...(!opts?.noAgriculture ? [{ id: "agriculture", name: "Faculty of Agriculture", departments: agricDepts }] : []),
    ...(!opts?.noMgmtSci ? [{ id: "mgmt-sci", name: "Faculty of Management Sciences", departments: mgmtSciDepts }] : []),
    ...(!opts?.noEnvSci ? [{ id: "env-sci", name: "Faculty of Environmental Sciences", departments: envSciDepts }] : []),
    ...(!opts?.noPharmacy ? [{ id: "pharmacy", name: "Faculty of Pharmacy", departments: pharmDepts }] : []),
    ...(opts?.extraFaculties || []),
  ];
  return facs;
}

// ─── Universities ────────────────────────────────────────────────────

export const universities: University[] = [
  // ══════════ FEDERAL UNIVERSITIES ══════════
  {
    id: "unical",
    name: "University of Calabar",
    shortName: "UNICAL",
    type: "federal",
    faculties: stdFaculties(),
  },
  {
    id: "unilag",
    name: "University of Lagos",
    shortName: "UNILAG",
    type: "federal",
    faculties: stdFaculties(),
  },
  {
    id: "ui",
    name: "University of Ibadan",
    shortName: "UI",
    type: "federal",
    faculties: stdFaculties(),
  },
  {
    id: "unn",
    name: "University of Nigeria, Nsukka",
    shortName: "UNN",
    type: "federal",
    faculties: stdFaculties(),
  },
  {
    id: "oau",
    name: "Obafemi Awolowo University",
    shortName: "OAU",
    type: "federal",
    faculties: stdFaculties(),
  },
  {
    id: "abu",
    name: "Ahmadu Bello University",
    shortName: "ABU",
    type: "federal",
    faculties: stdFaculties(),
  },
  {
    id: "uniben",
    name: "University of Benin",
    shortName: "UNIBEN",
    type: "federal",
    faculties: stdFaculties(),
  },
  {
    id: "unilorin",
    name: "University of Ilorin",
    shortName: "UNILORIN",
    type: "federal",
    faculties: stdFaculties(),
  },
  {
    id: "unijos",
    name: "University of Jos",
    shortName: "UNIJOS",
    type: "federal",
    faculties: stdFaculties(),
  },
  {
    id: "unimaid",
    name: "University of Maiduguri",
    shortName: "UNIMAID",
    type: "federal",
    faculties: stdFaculties(),
  },
  {
    id: "uniport",
    name: "University of Port Harcourt",
    shortName: "UNIPORT",
    type: "federal",
    faculties: stdFaculties(),
  },
  {
    id: "unizik",
    name: "Nnamdi Azikiwe University",
    shortName: "UNIZIK",
    type: "federal",
    faculties: stdFaculties(),
  },
  {
    id: "uniabuja",
    name: "University of Abuja",
    shortName: "UNIABUJA",
    type: "federal",
    faculties: stdFaculties(),
  },
  {
    id: "uniuyo",
    name: "University of Uyo",
    shortName: "UNIUYO",
    type: "federal",
    faculties: stdFaculties(),
  },
  {
    id: "buk",
    name: "Bayero University Kano",
    shortName: "BUK",
    type: "federal",
    faculties: stdFaculties(),
  },
  {
    id: "futa",
    name: "Federal University of Technology, Akure",
    shortName: "FUTA",
    type: "federal",
    faculties: stdFaculties({ noLaw: true, noArts: true } as any),
  },
  {
    id: "futminna",
    name: "Federal University of Technology, Minna",
    shortName: "FUT Minna",
    type: "federal",
    faculties: stdFaculties({ noLaw: true }),
  },
  {
    id: "futo",
    name: "Federal University of Technology, Owerri",
    shortName: "FUTO",
    type: "federal",
    faculties: stdFaculties({ noLaw: true }),
  },
  {
    id: "mouau",
    name: "Michael Okpara University of Agriculture, Umudike",
    shortName: "MOUAU",
    type: "federal",
    faculties: stdFaculties({ noLaw: true }),
  },
  {
    id: "funaab",
    name: "Federal University of Agriculture, Abeokuta",
    shortName: "FUNAAB",
    type: "federal",
    faculties: stdFaculties({ noLaw: true }),
  },
  {
    id: "fuoye",
    name: "Federal University, Oye-Ekiti",
    shortName: "FUOYE",
    type: "federal",
    faculties: stdFaculties({ noPharmacy: true }),
  },
  {
    id: "fud",
    name: "Federal University, Dutse",
    shortName: "FUD",
    type: "federal",
    faculties: stdFaculties({ noPharmacy: true, noEnvSci: true }),
  },
  {
    id: "fukashere",
    name: "Federal University, Kashere",
    shortName: "FUKashere",
    type: "federal",
    faculties: stdFaculties({ noPharmacy: true, noEnvSci: true }),
  },
  {
    id: "fulafia",
    name: "Federal University, Lafia",
    shortName: "FULafia",
    type: "federal",
    faculties: stdFaculties({ noPharmacy: true, noEnvSci: true }),
  },
  {
    id: "fulokoja",
    name: "Federal University, Lokoja",
    shortName: "FULokoja",
    type: "federal",
    faculties: stdFaculties({ noPharmacy: true }),
  },
  {
    id: "funai",
    name: "Alex Ekwueme Federal University, Ndufu-Alike",
    shortName: "FUNAI",
    type: "federal",
    faculties: stdFaculties({ noPharmacy: true }),
  },
  {
    id: "fugashua",
    name: "Federal University, Gashua",
    shortName: "FUGashua",
    type: "federal",
    faculties: stdFaculties({ noPharmacy: true, noEnvSci: true, noLaw: true }),
  },
  {
    id: "fuwukari",
    name: "Federal University, Wukari",
    shortName: "FUWukari",
    type: "federal",
    faculties: stdFaculties({ noPharmacy: true }),
  },
  {
    id: "fugus",
    name: "Federal University, Gusau",
    shortName: "FUGUS",
    type: "federal",
    faculties: stdFaculties({ noPharmacy: true, noEnvSci: true }),
  },
  {
    id: "fubirnin",
    name: "Federal University, Birnin Kebbi",
    shortName: "FUBK",
    type: "federal",
    faculties: stdFaculties({ noPharmacy: true, noEnvSci: true }),
  },

  // ══════════ STATE UNIVERSITIES ══════════
  {
    id: "lasu",
    name: "Lagos State University",
    shortName: "LASU",
    type: "state",
    faculties: stdFaculties(),
  },
  {
    id: "aaua",
    name: "Adekunle Ajasin University, Akungba",
    shortName: "AAUA",
    type: "state",
    faculties: stdFaculties({ noPharmacy: true }),
  },
  {
    id: "eksu",
    name: "Ekiti State University",
    shortName: "EKSU",
    type: "state",
    faculties: stdFaculties(),
  },
  {
    id: "abuad",
    name: "Afe Babalola University, Ado-Ekiti",
    shortName: "ABUAD",
    type: "private",
    faculties: stdFaculties(),
  },
  {
    id: "oou",
    name: "Olabisi Onabanjo University",
    shortName: "OOU",
    type: "state",
    faculties: stdFaculties(),
  },
  {
    id: "rsust",
    name: "Rivers State University",
    shortName: "RSU",
    type: "state",
    faculties: stdFaculties(),
  },
  {
    id: "delsu",
    name: "Delta State University, Abraka",
    shortName: "DELSU",
    type: "state",
    faculties: stdFaculties(),
  },
  {
    id: "imsu",
    name: "Imo State University",
    shortName: "IMSU",
    type: "state",
    faculties: stdFaculties(),
  },
  {
    id: "asu",
    name: "Abia State University",
    shortName: "ABSU",
    type: "state",
    faculties: stdFaculties(),
  },
  {
    id: "ebsu",
    name: "Ebonyi State University",
    shortName: "EBSU",
    type: "state",
    faculties: stdFaculties({ noPharmacy: true }),
  },
  {
    id: "esut",
    name: "Enugu State University of Science & Technology",
    shortName: "ESUT",
    type: "state",
    faculties: stdFaculties(),
  },
  {
    id: "crutech",
    name: "Cross River University of Technology",
    shortName: "CRUTECH",
    type: "state",
    faculties: stdFaculties({ noLaw: true, noPharmacy: true }),
  },
  {
    id: "aku",
    name: "Akwa Ibom State University",
    shortName: "AKSU",
    type: "state",
    faculties: stdFaculties({ noPharmacy: true }),
  },
  {
    id: "basu",
    name: "Bauchi State University, Gadau",
    shortName: "BASUG",
    type: "state",
    faculties: stdFaculties({ noPharmacy: true, noEnvSci: true }),
  },
  {
    id: "bsu",
    name: "Benue State University",
    shortName: "BSU",
    type: "state",
    faculties: stdFaculties(),
  },
  {
    id: "ksusta",
    name: "Kaduna State University",
    shortName: "KASU",
    type: "state",
    faculties: stdFaculties(),
  },
  {
    id: "kwasu",
    name: "Kwara State University",
    shortName: "KWASU",
    type: "state",
    faculties: stdFaculties({ noPharmacy: true }),
  },
  {
    id: "osustech",
    name: "Ondo State University of Science & Technology",
    shortName: "OSUSTECH",
    type: "state",
    faculties: stdFaculties({ noLaw: true, noPharmacy: true }),
  },
  {
    id: "lautech",
    name: "Ladoke Akintola University of Technology",
    shortName: "LAUTECH",
    type: "state",
    faculties: stdFaculties({ noLaw: true }),
  },
  {
    id: "uniosun",
    name: "Osun State University",
    shortName: "UNIOSUN",
    type: "state",
    faculties: stdFaculties(),
  },
  {
    id: "plasu",
    name: "Plateau State University",
    shortName: "PLASU",
    type: "state",
    faculties: stdFaculties({ noPharmacy: true, noEnvSci: true }),
  },
  {
    id: "gouni",
    name: "Godfrey Okoye University",
    shortName: "GOUNI",
    type: "private",
    faculties: stdFaculties({ noPharmacy: true, noEnvSci: true }),
  },
  {
    id: "tasued",
    name: "Tai Solarin University of Education",
    shortName: "TASUED",
    type: "state",
    faculties: [
      { id: "education", name: "Faculty of Education", departments: educationDepts },
      { id: "science", name: "Faculty of Science", departments: scienceDepts },
      { id: "social-sciences", name: "Faculty of Social Sciences", departments: socialSciDepts },
      { id: "arts", name: "Faculty of Arts", departments: artsDepts },
    ],
  },
  {
    id: "coou",
    name: "Chukwuemeka Odumegwu Ojukwu University",
    shortName: "COOU",
    type: "state",
    faculties: stdFaculties(),
  },

  // ══════════ PRIVATE UNIVERSITIES ══════════
  {
    id: "covenant",
    name: "Covenant University",
    shortName: "CU",
    type: "private",
    faculties: stdFaculties({ noLaw: true, noMedicine: true, noPharmacy: true, noAgriculture: true }),
  },
  {
    id: "babcock",
    name: "Babcock University",
    shortName: "BU",
    type: "private",
    faculties: stdFaculties(),
  },
  {
    id: "bowen",
    name: "Bowen University",
    shortName: "BowenU",
    type: "private",
    faculties: stdFaculties(),
  },
  {
    id: "bells",
    name: "Bells University of Technology",
    shortName: "BellsTech",
    type: "private",
    faculties: stdFaculties({ noLaw: true, noMedicine: true, noPharmacy: true, noAgriculture: true }),
  },
  {
    id: "landmark",
    name: "Landmark University",
    shortName: "LMU",
    type: "private",
    faculties: stdFaculties({ noLaw: true, noMedicine: true, noPharmacy: true }),
  },
  {
    id: "redeemers",
    name: "Redeemer's University",
    shortName: "RUN",
    type: "private",
    faculties: stdFaculties({ noMedicine: true, noPharmacy: true }),
  },
  {
    id: "igbinedion",
    name: "Igbinedion University",
    shortName: "IUO",
    type: "private",
    faculties: stdFaculties(),
  },
  {
    id: "aun",
    name: "American University of Nigeria",
    shortName: "AUN",
    type: "private",
    faculties: stdFaculties({ noLaw: true, noMedicine: true, noPharmacy: true, noAgriculture: true }),
  },
  {
    id: "nile",
    name: "Nile University of Nigeria",
    shortName: "NUN",
    type: "private",
    faculties: stdFaculties({ noLaw: true, noAgriculture: true }),
  },
  {
    id: "pan-atlantic",
    name: "Pan-Atlantic University",
    shortName: "PAU",
    type: "private",
    faculties: stdFaculties({ noLaw: true, noMedicine: true, noPharmacy: true, noAgriculture: true, noEngineering: true }),
  },
  {
    id: "baze",
    name: "Baze University",
    shortName: "Baze",
    type: "private",
    faculties: stdFaculties({ noAgriculture: true }),
  },
  {
    id: "caleb",
    name: "Caleb University",
    shortName: "CUL",
    type: "private",
    faculties: stdFaculties({ noMedicine: true, noPharmacy: true }),
  },
  {
    id: "lead-city",
    name: "Lead City University",
    shortName: "LCU",
    type: "private",
    faculties: stdFaculties({ noLaw: true, noMedicine: true }),
  },
  {
    id: "mcpherson",
    name: "McPherson University",
    shortName: "McU",
    type: "private",
    faculties: stdFaculties({ noLaw: true, noMedicine: true, noPharmacy: true }),
  },
  {
    id: "mountain-top",
    name: "Mountain Top University",
    shortName: "MTU",
    type: "private",
    faculties: stdFaculties({ noLaw: true, noMedicine: true }),
  },
  {
    id: "achievers",
    name: "Achievers University",
    shortName: "AUO",
    type: "private",
    faculties: stdFaculties({ noLaw: true, noMedicine: true, noPharmacy: true }),
  },
  {
    id: "adeleke",
    name: "Adeleke University",
    shortName: "AUE",
    type: "private",
    faculties: stdFaculties({ noLaw: true, noMedicine: true }),
  },
  {
    id: "ajayi-crowther",
    name: "Ajayi Crowther University",
    shortName: "ACU",
    type: "private",
    faculties: stdFaculties({ noMedicine: true, noPharmacy: true }),
  },
  {
    id: "al-hikmah",
    name: "Al-Hikmah University",
    shortName: "Al-Hikmah",
    type: "private",
    faculties: stdFaculties({ noMedicine: true, noPharmacy: true }),
  },
  {
    id: "christopher",
    name: "Christopher University",
    shortName: "Christopher",
    type: "private",
    faculties: stdFaculties({ noLaw: true, noMedicine: true, noPharmacy: true, noEngineering: true }),
  },
  {
    id: "crawford",
    name: "Crawford University",
    shortName: "Crawford",
    type: "private",
    faculties: stdFaculties({ noLaw: true, noMedicine: true, noPharmacy: true, noEngineering: true }),
  },
  {
    id: "edwin-clark",
    name: "Edwin Clark University",
    shortName: "ECU",
    type: "private",
    faculties: stdFaculties({ noLaw: true, noMedicine: true, noPharmacy: true }),
  },
  {
    id: "evangel",
    name: "Evangel University",
    shortName: "EUA",
    type: "private",
    faculties: stdFaculties({ noLaw: true, noMedicine: true, noPharmacy: true, noEngineering: true }),
  },
  {
    id: "fountain",
    name: "Fountain University",
    shortName: "FUO",
    type: "private",
    faculties: stdFaculties({ noLaw: true, noMedicine: true, noPharmacy: true, noEngineering: true }),
  },
  {
    id: "hezekiah",
    name: "Hezekiah University",
    shortName: "HU",
    type: "private",
    faculties: stdFaculties({ noLaw: true, noMedicine: true, noPharmacy: true, noEngineering: true, noEnvSci: true }),
  },
  {
    id: "joseph-ayo",
    name: "Joseph Ayo Babalola University",
    shortName: "JABU",
    type: "private",
    faculties: stdFaculties({ noMedicine: true }),
  },
  {
    id: "koladaisi",
    name: "KolaDaisi University",
    shortName: "KDU",
    type: "private",
    faculties: stdFaculties({ noLaw: true, noMedicine: true, noPharmacy: true, noEngineering: true }),
  },
  {
    id: "madonna",
    name: "Madonna University",
    shortName: "Madonna",
    type: "private",
    faculties: stdFaculties(),
  },
  {
    id: "novena",
    name: "Novena University",
    shortName: "Novena",
    type: "private",
    faculties: stdFaculties({ noLaw: true, noMedicine: true, noPharmacy: true }),
  },
  {
    id: "obong",
    name: "Obong University",
    shortName: "Obong",
    type: "private",
    faculties: stdFaculties({ noLaw: true, noMedicine: true, noPharmacy: true, noEngineering: true }),
  },
  {
    id: "oduduwa",
    name: "Oduduwa University",
    shortName: "OUI",
    type: "private",
    faculties: stdFaculties({ noLaw: true, noMedicine: true, noPharmacy: true }),
  },
  {
    id: "paul",
    name: "Paul University",
    shortName: "Paul",
    type: "private",
    faculties: stdFaculties({ noLaw: true, noMedicine: true, noPharmacy: true, noEngineering: true }),
  },
  {
    id: "ritman",
    name: "Ritman University",
    shortName: "Ritman",
    type: "private",
    faculties: stdFaculties({ noLaw: true, noMedicine: true, noPharmacy: true, noEngineering: true }),
  },
  {
    id: "salem",
    name: "Salem University",
    shortName: "Salem",
    type: "private",
    faculties: stdFaculties({ noLaw: true, noMedicine: true, noPharmacy: true, noEngineering: true }),
  },
  {
    id: "samuel-adegboyega",
    name: "Samuel Adegboyega University",
    shortName: "SAU",
    type: "private",
    faculties: stdFaculties({ noLaw: true, noMedicine: true, noPharmacy: true, noEngineering: true }),
  },
  {
    id: "southwestern",
    name: "Southwestern University",
    shortName: "SWU",
    type: "private",
    faculties: stdFaculties({ noLaw: true, noMedicine: true, noPharmacy: true, noEngineering: true }),
  },
  {
    id: "summit",
    name: "Summit University",
    shortName: "Summit",
    type: "private",
    faculties: stdFaculties({ noLaw: true, noMedicine: true, noPharmacy: true, noEngineering: true }),
  },
  {
    id: "tansian",
    name: "Tansian University",
    shortName: "Tansian",
    type: "private",
    faculties: stdFaculties({ noLaw: true, noMedicine: true, noPharmacy: true }),
  },
  {
    id: "veritas",
    name: "Veritas University",
    shortName: "Veritas",
    type: "private",
    faculties: stdFaculties({ noLaw: true, noMedicine: true, noPharmacy: true }),
  },
  {
    id: "wesley",
    name: "Wesley University",
    shortName: "Wesley",
    type: "private",
    faculties: stdFaculties({ noLaw: true, noMedicine: true, noPharmacy: true, noEngineering: true }),
  },
  {
    id: "western-delta",
    name: "Western Delta University",
    shortName: "WDU",
    type: "private",
    faculties: stdFaculties({ noLaw: true, noMedicine: true, noPharmacy: true, noEngineering: true }),
  },
  {
    id: "wellspring",
    name: "Wellspring University",
    shortName: "Wellspring",
    type: "private",
    faculties: stdFaculties({ noLaw: true, noMedicine: true, noPharmacy: true, noEngineering: true }),
  },

  // ══════════ COLLEGES OF NURSING / HEALTH ══════════
  {
    id: "con-ucth",
    name: "School of Nursing, UCTH, Calabar",
    shortName: "SON UCTH",
    type: "college",
    faculties: [{ id: "nursing", name: "School of Nursing", departments: nursingDepts }],
  },
  {
    id: "con-luth",
    name: "School of Nursing, LUTH, Lagos",
    shortName: "SON LUTH",
    type: "college",
    faculties: [{ id: "nursing", name: "School of Nursing", departments: nursingDepts }],
  },
  {
    id: "con-ubth",
    name: "School of Nursing, UBTH, Benin",
    shortName: "SON UBTH",
    type: "college",
    faculties: [{ id: "nursing", name: "School of Nursing", departments: nursingDepts }],
  },
  {
    id: "con-uith",
    name: "School of Nursing, UITH, Ilorin",
    shortName: "SON UITH",
    type: "college",
    faculties: [{ id: "nursing", name: "School of Nursing", departments: nursingDepts }],
  },
  {
    id: "con-unth",
    name: "School of Nursing, UNTH, Enugu",
    shortName: "SON UNTH",
    type: "college",
    faculties: [{ id: "nursing", name: "School of Nursing", departments: nursingDepts }],
  },
  {
    id: "con-oauthc",
    name: "School of Nursing, OAUTHC, Ile-Ife",
    shortName: "SON OAUTHC",
    type: "college",
    faculties: [{ id: "nursing", name: "School of Nursing", departments: nursingDepts }],
  },
  {
    id: "con-abuth",
    name: "School of Nursing, ABUTH, Zaria",
    shortName: "SON ABUTH",
    type: "college",
    faculties: [{ id: "nursing", name: "School of Nursing", departments: nursingDepts }],
  },
  {
    id: "con-upth",
    name: "School of Nursing, UPTH, Port Harcourt",
    shortName: "SON UPTH",
    type: "college",
    faculties: [{ id: "nursing", name: "School of Nursing", departments: nursingDepts }],
  },
  {
    id: "con-juth",
    name: "School of Nursing, JUTH, Jos",
    shortName: "SON JUTH",
    type: "college",
    faculties: [{ id: "nursing", name: "School of Nursing", departments: nursingDepts }],
  },
  {
    id: "con-umth",
    name: "School of Nursing, UMTH, Maiduguri",
    shortName: "SON UMTH",
    type: "college",
    faculties: [{ id: "nursing", name: "School of Nursing", departments: nursingDepts }],
  },
];

export const levels = ["100 Level", "200 Level", "300 Level", "400 Level", "500 Level", "600 Level"];

export const freshersProcesses: ProcessGuide[] = [
  {
    id: "jamb-caps",
    title: "Accept Admission on JAMB CAPS",
    icon: "CheckCircle",
    category: "clearance",
    deadline: "2 weeks after admission list release",
    steps: [
      {
        id: 1,
        title: "Log in to JAMB CAPS",
        description: "Visit the JAMB CAPS portal at caps.jamb.gov.ng and log in with your JAMB registration number.",
        tips: ["Use a good internet connection", "Have your JAMB profile code ready"],
      },
      {
        id: 2,
        title: "Accept the admission offer",
        description: "Click on 'Accept' to confirm your admission.",
        tips: ["Screenshot your acceptance page for records"],
      },
      {
        id: 3,
        title: "Print acceptance letter",
        description: "Download and print your JAMB admission letter from the CAPS portal.",
        documents: ["JAMB Admission Letter"],
      },
    ],
  },
  {
    id: "acceptance-fee",
    title: "Pay Acceptance Fee",
    icon: "CreditCard",
    category: "fees",
    deadline: "Within 2 weeks of acceptance",
    steps: [
      {
        id: 1,
        title: "Visit school portal",
        description: "Go to your university's student portal.",
      },
      {
        id: 2,
        title: "Generate payment invoice",
        description: "Log in and generate the acceptance fee payment invoice.",
        tips: ["Keep multiple copies of your payment receipt"],
      },
      {
        id: 3,
        title: "Make payment",
        description: "Pay at any designated bank or use the online payment option.",
        documents: ["Payment receipt"],
      },
      {
        id: 4,
        title: "Print payment receipt",
        description: "Return to the portal and print your payment confirmation receipt.",
      },
    ],
  },
  {
    id: "admissions-clearance",
    title: "Admissions Office Clearance",
    icon: "Building",
    category: "clearance",
    deadline: "Within 4 weeks of resumption",
    steps: [
      {
        id: 1,
        title: "Gather required documents",
        description: "Prepare all necessary documents for clearance.",
        documents: [
          "WAEC/NECO Result",
          "JAMB Admission Letter",
          "Birth Certificate",
          "Local Government Identification",
          "Passport photographs (10 copies)",
          "Payment receipt (Acceptance fee)",
          "O'Level result verification printout",
        ],
      },
      {
        id: 2,
        title: "Visit Admissions Office",
        description: "Go to the Admissions Office at your institution.",
        tips: ["Go early to avoid long queues", "Dress decently"],
      },
      {
        id: 3,
        title: "Submit documents for verification",
        description: "Present your original documents for verification. Officers will check and stamp your clearance form.",
      },
      {
        id: 4,
        title: "Collect clearance slip",
        description: "After verification, collect your admissions clearance slip. Keep this safe!",
        tips: ["Make photocopies of your clearance slip"],
      },
    ],
  },
  {
    id: "faculty-clearance",
    title: "Faculty Clearance",
    icon: "GraduationCap",
    category: "clearance",
    deadline: "After admissions clearance",
    steps: [
      {
        id: 1,
        title: "Visit your Faculty Office",
        description: "Go to your Faculty Officer with your admissions clearance slip and documents.",
        documents: ["Admissions clearance slip", "JAMB result", "O'Level result", "Passport photos (4)"],
      },
      {
        id: 2,
        title: "Fill faculty clearance form",
        description: "Collect and fill the faculty clearance form. Ensure all details are accurate.",
      },
      {
        id: 3,
        title: "Get Dean's signature",
        description: "Submit the completed form to the Dean's office for approval and signature.",
        tips: ["Check the Dean's availability schedule"],
      },
      {
        id: 4,
        title: "Collect faculty clearance slip",
        description: "Collect your signed faculty clearance slip.",
      },
    ],
  },
  {
    id: "dept-clearance",
    title: "Department Clearance",
    icon: "BookOpen",
    category: "clearance",
    deadline: "After faculty clearance",
    steps: [
      {
        id: 1,
        title: "Visit Department Office",
        description: "Go to your departmental office with all clearance documents.",
        documents: ["Faculty clearance slip", "All previous clearance documents"],
      },
      {
        id: 2,
        title: "Meet the HOD or Department Officer",
        description: "Present your documents to the Head of Department or departmental officer.",
      },
      {
        id: 3,
        title: "Complete departmental registration",
        description: "Fill the departmental registration form and receive your department clearance.",
        tips: ["Get to know your course adviser during this visit"],
      },
    ],
  },
  {
    id: "course-reg",
    title: "Course Registration",
    icon: "ClipboardList",
    category: "registration",
    deadline: "4-6 weeks after resumption",
    steps: [
      {
        id: 1,
        title: "Pay school fees",
        description: "Ensure all school fees are paid before attempting course registration.",
        documents: ["School fees payment receipt"],
      },
      {
        id: 2,
        title: "Log in to student portal",
        description: "Access your school's student portal with your matric number and password.",
      },
      {
        id: 3,
        title: "Select your courses",
        description: "Choose your courses based on your department's approved course list for your level.",
        tips: ["Consult your course adviser before selecting", "Don't exceed the maximum credit unit"],
      },
      {
        id: 4,
        title: "Print course form",
        description: "Print your course registration form after submission.",
      },
      {
        id: 5,
        title: "Get course adviser's signature",
        description: "Take the printed form to your course adviser for approval and signature.",
      },
      {
        id: 6,
        title: "Submit to department",
        description: "Submit the signed course form to the departmental office.",
      },
    ],
  },
];

export const deadlineAlerts: DeadlineAlert[] = [
  { id: "1", title: "JAMB CAPS Acceptance", date: "2026-03-30", category: "Clearance", urgent: true },
  { id: "2", title: "Acceptance Fee Payment", date: "2026-04-15", category: "Fees", urgent: true },
  { id: "3", title: "Admissions Clearance", date: "2026-04-30", category: "Clearance", urgent: false },
  { id: "4", title: "School Fees Payment", date: "2026-05-15", category: "Fees", urgent: true },
  { id: "5", title: "Course Registration", date: "2026-05-30", category: "Registration", urgent: false },
  { id: "6", title: "Hostel Application", date: "2026-04-20", category: "Hostel", urgent: false },
];

export const documentChecklist = [
  { id: "waec", name: "WAEC/NECO Result", required: true },
  { id: "jamb", name: "JAMB Admission Letter", required: true },
  { id: "birth", name: "Birth Certificate", required: true },
  { id: "lga", name: "Local Government Certificate", required: true },
  { id: "passport", name: "Passport Photographs (10)", required: true },
  { id: "olevel-verify", name: "O'Level Result Verification", required: true },
  { id: "medical", name: "Medical Report", required: false },
  { id: "sponsor", name: "Sponsor's Letter", required: false },
];
