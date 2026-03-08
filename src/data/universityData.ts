// University data for Student Navigator MVP - University of Calabar

export interface University {
  id: string;
  name: string;
  shortName: string;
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

export const universities: University[] = [
  {
    id: "unical",
    name: "University of Calabar",
    shortName: "UNICAL",
    faculties: [
      {
        id: "science",
        name: "Faculty of Science",
        departments: [
          { id: "csc", name: "Computer Science" },
          { id: "math", name: "Mathematics" },
          { id: "phy", name: "Physics" },
          { id: "chem", name: "Chemistry" },
          { id: "micro", name: "Microbiology" },
          { id: "bio", name: "Biochemistry" },
          { id: "geo", name: "Geology" },
        ],
      },
      {
        id: "engineering",
        name: "Faculty of Engineering",
        departments: [
          { id: "cve", name: "Civil Engineering" },
          { id: "eee", name: "Electrical/Electronics Engineering" },
          { id: "mce", name: "Mechanical Engineering" },
          { id: "che", name: "Chemical Engineering" },
        ],
      },
      {
        id: "social-sciences",
        name: "Faculty of Social Sciences",
        departments: [
          { id: "eco", name: "Economics" },
          { id: "pol", name: "Political Science" },
          { id: "soc", name: "Sociology" },
          { id: "psy", name: "Psychology" },
          { id: "pub", name: "Public Administration" },
        ],
      },
      {
        id: "arts",
        name: "Faculty of Arts",
        departments: [
          { id: "eng", name: "English & Literary Studies" },
          { id: "his", name: "History & International Studies" },
          { id: "phi", name: "Philosophy" },
          { id: "rel", name: "Religious Studies" },
          { id: "lin", name: "Linguistics" },
        ],
      },
      {
        id: "law",
        name: "Faculty of Law",
        departments: [
          { id: "law", name: "Law" },
        ],
      },
      {
        id: "medicine",
        name: "Faculty of Medical Sciences",
        departments: [
          { id: "med", name: "Medicine & Surgery" },
          { id: "nur", name: "Nursing Science" },
          { id: "pha", name: "Pharmacy" },
          { id: "mls", name: "Medical Laboratory Science" },
        ],
      },
      {
        id: "education",
        name: "Faculty of Education",
        departments: [
          { id: "edu-sc", name: "Science Education" },
          { id: "edu-arts", name: "Arts Education" },
          { id: "edu-tech", name: "Educational Technology" },
          { id: "guid", name: "Guidance & Counselling" },
        ],
      },
      {
        id: "agriculture",
        name: "Faculty of Agriculture",
        departments: [
          { id: "agr", name: "Agronomy" },
          { id: "ans", name: "Animal Science" },
          { id: "fwm", name: "Forestry & Wildlife Management" },
          { id: "age", name: "Agricultural Economics" },
        ],
      },
    ],
  },
];

export const levels = ["100 Level", "200 Level", "300 Level", "400 Level", "500 Level"];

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
        description: "Click on 'Accept' to confirm your admission to the University of Calabar.",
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
        title: "Visit UNICAL portal",
        description: "Go to the University of Calabar student portal at portal.unical.edu.ng",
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
        description: "Go to the Admissions Office at the Senate Building, Ground Floor.",
        location: "Senate Building, Ground Floor",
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
        description: "Access the UNICAL student portal with your matric number and password.",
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
