## 1. 架构设计

```mermaid
graph TD
    A["前端应用<br/>React + TypeScript"] --> B["路由管理<br/>React Router"]
    A --> C["状态管理<br/>Zustand"]
    A --> D["UI组件库<br/>TailwindCSS + Lucide"]
    A --> E["图表可视化<br/>Recharts"]
    B --> F["页面层<br/>7个核心页面"]
    F --> G["动物档案页"]
    F --> H["饲喂管理页"]
    F --> I["健康监测页"]
    F --> J["繁育记录页"]
    F --> K["笼舍环境页"]
    F --> L["行为观察页"]
    F --> M["科普展示页"]
    C --> N["Mock数据层<br/>前端模拟数据"]
    D --> O["通用组件<br/>表格/表单/卡片等"]
    E --> P["数据可视化<br/>图表/仪表盘"]
```

## 2. 技术描述

- **前端框架**：React@18 + TypeScript@5
- **构建工具**：Vite@5
- **路由管理**：React Router DOM@6
- **状态管理**：Zustand@4
- **样式方案**：TailwindCSS@3
- **图标库**：Lucide React@0.344
- **图表库**：Recharts@2.12
- **后端**：无后端，使用前端Mock数据
- **数据存储**：localStorage 持久化

## 3. 路由定义

| 路由 | 页面 | 用途 |
|-----|------|------|
| / | 动物档案 | 动物个体档案、谱系血缘、检疫隔离管理 |
| /feeding | 饲喂管理 | 饲料配比、投喂计划、饲喂记录 |
| /health | 健康监测 | 体检记录、诊疗记录、疫苗接种 |
| /breeding | 繁育记录 | 发情配种、妊娠监测、幼崽哺育 |
| /enclosure | 笼舍环境 | 温湿监测、清洁记录、设备管理 |
| /behavior | 行为观察 | 行为丰容、刻板行为、行为统计 |
| /education | 科普展示 | 讲解排班、参观互动、科普资料 |

## 4. 数据模型

### 4.1 实体关系图

```mermaid
erDiagram
    ANIMAL ||--o{ FEEDING_RECORD : has
    ANIMAL ||--o{ HEALTH_RECORD : has
    ANIMAL ||--o{ BREEDING_RECORD : has
    ANIMAL ||--o{ BEHAVIOR_RECORD : has
    ANIMAL }o--|| ENCLOSURE : "housed in"
    ANIMAL }o--o| ANIMAL : "parent of"
    ENCLOSURE ||--o{ ENVIRONMENT_RECORD : has
    FEED_PLAN }o--|| ANIMAL : "for"
    FEED_PLAN }o--|| FEED_FORMULA : "uses"
    EDUCATION_EVENT ||--o{ VISITOR_BOOKING : has
    USER ||--o{ TASK : "assigned to"

    ANIMAL {
        string id PK
        string name
        string species
        date birthDate
        string gender
        string status
        string enclosureId FK
        string photoUrl
    }

    FEEDING_RECORD {
        string id PK
        string animalId FK
        datetime feedTime
        string formulaId
        decimal quantity
        string feederId
        string notes
    }

    HEALTH_RECORD {
        string id PK
        string animalId FK
        date checkDate
        string type
        string diagnosis
        string treatment
        string veterinarianId
    }

    BREEDING_RECORD {
        string id PK
        string animalId FK
        string type
        date eventDate
        string partnerId
        string notes
    }

    BEHAVIOR_RECORD {
        string id PK
        string animalId FK
        date observationDate
        string behaviorType
        string duration
        string notes
    }

    ENCLOSURE {
        string id PK
        string name
        string type
        decimal area
        string status
    }

    ENVIRONMENT_RECORD {
        string id PK
        string enclosureId FK
        datetime recordTime
        float temperature
        float humidity
        string cleaningStatus
    }
```

### 4.2 核心数据结构定义

```typescript
// Animal.ts
interface Animal {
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
}

// Feeding.ts
interface FeedFormula {
  id: string;
  name: string;
  ingredients: { name: string; quantity: number; unit: string }[];
  nutritionFacts: { protein: number; fat: number; carbs: number; vitamins: string };
  suitableSpecies: string[];
}

interface FeedingRecord {
  id: string;
  animalId: string;
  formulaId: string;
  scheduledTime: string;
  actualTime?: string;
  quantity: number;
  unit: string;
  feederId: string;
  status: 'pending' | 'completed' | 'skipped';
  consumptionRate?: number;
  notes?: string;
}

// Health.ts
interface HealthRecord {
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
}

// Breeding.ts
interface BreedingRecord {
  id: string;
  animalId: string;
  type: 'estrus' | 'mating' | 'pregnancy' | 'birth' | 'weaning';
  date: string;
  partnerId?: string;
  expectedDeliveryDate?: string;
  actualDeliveryDate?: string;
  offspringCount?: number;
  offspringIds?: string[];
  status: 'observed' | 'confirmed' | 'completed' | 'failed';
  notes?: string;
}

// Enclosure.ts
interface Enclosure {
  id: string;
  name: string;
  type: string;
  area: number;
  capacity: number;
  currentOccupancy: number;
  status: 'normal' | 'maintenance' | 'cleaning';
  location: string;
  features: string[];
}

interface EnvironmentRecord {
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

// Behavior.ts
interface BehaviorRecord {
  id: string;
  animalId: string;
  date: string;
  observerId: string;
  behaviors: {
    type: string;
    startTime: string;
    duration: number;
    frequency?: number;
    intensity: 'low' | 'medium' | 'high';
  }[];
  enrichmentItems?: string[];
  notes?: string;
}

// Education.ts
interface EducationEvent {
  id: string;
  title: string;
  type: 'tour' | 'feeding' | 'talk' | 'workshop';
  date: string;
  startTime: string;
  endTime: string;
  guideId: string;
  animalIds?: string[];
  maxParticipants: number;
  currentParticipants: number;
  location: string;
  description: string;
  status: 'scheduled' | 'ongoing' | 'completed' | 'cancelled';
}
```

## 5. 项目结构

```
src/
├── components/          # 通用组件
│   ├── Layout/         # 布局组件
│   │   ├── Sidebar.tsx
│   │   ├── Header.tsx
│   │   └── index.tsx
│   ├── DataCard/       # 数据卡片
│   ├── DataTable/      # 数据表格
│   ├── Form/           # 表单组件
│   ├── Charts/         # 图表组件
│   └── Modal/          # 弹窗组件
├── pages/              # 页面组件
│   ├── AnimalProfile/
│   ├── Feeding/
│   ├── Health/
│   ├── Breeding/
│   ├── Enclosure/
│   ├── Behavior/
│   └── Education/
├── store/              # 状态管理
│   ├── useAnimalStore.ts
│   ├── useFeedingStore.ts
│   ├── useHealthStore.ts
│   └── index.ts
├── types/              # 类型定义
│   ├── animal.ts
│   ├── feeding.ts
│   ├── health.ts
│   └── index.ts
├── data/               # Mock数据
│   ├── animals.ts
│   ├── feeding.ts
│   ├── health.ts
│   └── index.ts
├── utils/              # 工具函数
│   ├── date.ts
│   ├── format.ts
│   └── mock.ts
├── App.tsx
├── main.tsx
└── index.css
```

## 6. 状态管理设计

使用 Zustand 进行状态管理，按业务领域划分 store：

```typescript
// store/useAnimalStore.ts
interface AnimalState {
  animals: Animal[];
  selectedAnimal: Animal | null;
  loading: boolean;
  filters: AnimalFilter;
  setSelectedAnimal: (animal: Animal | null) => void;
  updateAnimal: (id: string, data: Partial<Animal>) => void;
  addAnimal: (animal: Animal) => void;
  setFilters: (filters: Partial<AnimalFilter>) => void;
}
```

## 7. 开发规范

- **组件命名**：PascalCase，大驼峰命名
- **文件命名**：与组件名一致，使用 `.tsx` 扩展名
- **类型定义**：集中在 `types/` 目录，使用 `.ts` 扩展名
- **样式**：优先使用 TailwindCSS 工具类，复杂样式使用 `className` 组合
- **导入顺序**：React 导入 → 第三方库 → 内部组件 → 类型 → 样式
- **组件大小**：单组件不超过 300 行，超过则拆分为子组件
- **Props 定义**：使用 TypeScript 接口定义，明确可选/必填
