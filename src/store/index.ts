import { create } from 'zustand';
import type { Animal, FeedingRecord, HealthRecord, BreedingRecord, BehaviorRecord, EducationEvent, FeedFormula, Enclosure, QuarantineRecord, EnvironmentRecord } from '../types';
import { mockAnimals, mockFeedingRecords, mockHealthRecords, mockBreedingRecords, mockBehaviorRecords, mockEducationEvents, mockFeedFormulas, mockEnclosures, mockQuarantineRecords, mockEnvironmentRecords } from '../data/mockData';

interface AppState {
  animals: Animal[];
  feedingRecords: FeedingRecord[];
  healthRecords: HealthRecord[];
  breedingRecords: BreedingRecord[];
  behaviorRecords: BehaviorRecord[];
  educationEvents: EducationEvent[];
  feedFormulas: FeedFormula[];
  enclosures: Enclosure[];
  environmentRecords: EnvironmentRecord[];
  quarantineRecords: QuarantineRecord[];
  selectedAnimal: Animal | null;
  activeTab: string;
  
  setSelectedAnimal: (animal: Animal | null) => void;
  setActiveTab: (tab: string) => void;
  addAnimal: (animal: Animal) => void;
  updateAnimal: (id: string, data: Partial<Animal>) => void;
  addFeedingRecord: (record: FeedingRecord) => void;
  updateFeedingRecord: (id: string, data: Partial<FeedingRecord>) => void;
  addHealthRecord: (record: HealthRecord) => void;
  addBehaviorRecord: (record: BehaviorRecord) => void;
  addEducationEvent: (event: EducationEvent) => void;
  updateEducationEvent: (id: string, data: Partial<EducationEvent>) => void;
  getAnimalById: (id: string) => Animal | undefined;
  getEnclosureById: (id: string) => Enclosure | undefined;
}

export const useAppStore = create<AppState>((set, get) => ({
  animals: mockAnimals,
  feedingRecords: mockFeedingRecords,
  healthRecords: mockHealthRecords,
  breedingRecords: mockBreedingRecords,
  behaviorRecords: mockBehaviorRecords,
  educationEvents: mockEducationEvents,
  feedFormulas: mockFeedFormulas,
  enclosures: mockEnclosures,
  environmentRecords: mockEnvironmentRecords,
  quarantineRecords: mockQuarantineRecords,
  selectedAnimal: null,
  activeTab: 'profile',

  setSelectedAnimal: (animal) => set({ selectedAnimal: animal }),
  setActiveTab: (tab) => set({ activeTab: tab }),
  
  addAnimal: (animal) => set((state) => ({ animals: [...state.animals, animal] })),
  updateAnimal: (id, data) => set((state) => ({
    animals: state.animals.map((a) => (a.id === id ? { ...a, ...data } : a))
  })),
  
  addFeedingRecord: (record) => set((state) => ({
    feedingRecords: [...state.feedingRecords, record]
  })),
  updateFeedingRecord: (id, data) => set((state) => ({
    feedingRecords: state.feedingRecords.map((r) => (r.id === id ? { ...r, ...data } : r))
  })),
  
  addHealthRecord: (record) => set((state) => ({
    healthRecords: [...state.healthRecords, record]
  })),
  
  addBehaviorRecord: (record) => set((state) => ({
    behaviorRecords: [...state.behaviorRecords, record]
  })),
  
  addEducationEvent: (event) => set((state) => ({
    educationEvents: [...state.educationEvents, event]
  })),
  updateEducationEvent: (id, data) => set((state) => ({
    educationEvents: state.educationEvents.map((e) => (e.id === id ? { ...e, ...data } : e))
  })),
  
  getAnimalById: (id) => get().animals.find((a) => a.id === id),
  getEnclosureById: (id) => get().enclosures.find((e) => e.id === id),
}));
