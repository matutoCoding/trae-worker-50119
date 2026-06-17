export interface Animal {
  id: string;
  name: string;
  species: string;
  commonName: string;
  birthDate: string;
  gender: 'male' | 'female' | 'unknown';
  status: 'healthy' | 'sick' | 'quarantine' | 'breeding' | 'deceased';
  enclosureId: string;
  photoUrl: string;
  origin: string;
  arrivalDate: string;
  microchipId?: string;
  weight: number;
  height?: number;
  description?: string;
  parentIds?: string[];
  offspringIds?: string[];
  bloodline?: string;
}

export interface FeedFormula {
  id: string;
  name: string;
  ingredients: { name: string; quantity: number; unit: string }[];
  nutritionFacts: { protein: number; fat: number; carbs: number; vitamins: string };
  suitableSpecies: string[];
  currentStock: number;
  stockUnit: string;
}

export interface FeedingRecord {
  id: string;
  animalId: string;
  formulaId: string;
  scheduledTime: string;
  actualTime?: string;
  quantity: number;
  unit: string;
  feederId: string;
  feederName: string;
  status: 'pending' | 'completed' | 'skipped';
  consumptionRate?: number;
  notes?: string;
}

export interface HealthRecord {
  id: string;
  animalId: string;
  type: 'checkup' | 'treatment' | 'vaccination' | 'surgery' | 'quarantine';
  date: string;
  veterinarian: string;
  diagnosis?: string;
  symptoms?: string;
  treatment?: string;
  medications?: { name: string; dosage: string; duration: string }[];
  followUpDate?: string;
  status: 'scheduled' | 'in-progress' | 'completed' | 'follow-up';
  temperature?: number;
  heartRate?: number;
  weight?: number;
}

export interface BreedingRecord {
  id: string;
  animalId: string;
  type: 'estrus' | 'mating' | 'pregnancy' | 'birth' | 'weaning';
  date: string;
  partnerId?: string;
  partnerName?: string;
  expectedDeliveryDate?: string;
  actualDeliveryDate?: string;
  offspringCount?: number;
  offspringIds?: string[];
  status: 'observed' | 'confirmed' | 'completed' | 'failed';
  notes?: string;
  method?: string;
}

export interface Enclosure {
  id: string;
  name: string;
  type: string;
  area: number;
  capacity: number;
  currentOccupancy: number;
  status: 'normal' | 'maintenance' | 'cleaning';
  location: string;
  features: string[];
  lastCleaned?: string;
  nextCleaning?: string;
}

export interface EnvironmentRecord {
  id: string;
  enclosureId: string;
  timestamp: string;
  temperature: number;
  humidity: number;
  temperatureUnit: 'C' | 'F';
  cleaningStatus: 'clean' | 'scheduled' | 'needs-cleaning';
  lastCleaned?: string;
  nextCleaning?: string;
}

export interface BehaviorRecord {
  id: string;
  animalId: string;
  date: string;
  observerId: string;
  observerName: string;
  behaviors: {
    type: string;
    startTime: string;
    duration: number;
    frequency?: number;
    intensity: 'low' | 'medium' | 'high';
  }[];
  enrichmentItems?: string[];
  isStereotypic?: boolean;
  notes?: string;
}

export interface EducationEvent {
  id: string;
  title: string;
  type: 'tour' | 'feeding' | 'talk' | 'workshop';
  date: string;
  startTime: string;
  endTime: string;
  guideId: string;
  guideName: string;
  animalIds?: string[];
  maxParticipants: number;
  currentParticipants: number;
  location: string;
  description: string;
  status: 'scheduled' | 'ongoing' | 'completed' | 'cancelled';
  targetAudience?: string;
}

export interface User {
  id: string;
  name: string;
  role: 'keeper' | 'veterinarian' | 'breeder' | 'admin' | 'educator';
  email: string;
  phone?: string;
  avatar?: string;
}

export interface QuarantineRecord {
  id: string;
  animalId: string;
  startDate: string;
  endDate?: string;
  reason: string;
  quarantineLocation: string;
  dailyObservations: { date: string; notes: string; healthStatus: string }[];
  testResults?: { testName: string; date: string; result: string }[];
  status: 'active' | 'released' | 'extended';
  releasedBy?: string;
}
