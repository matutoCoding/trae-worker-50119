import type { Animal, FeedFormula, FeedingRecord, HealthRecord, BreedingRecord, Enclosure, EnvironmentRecord, BehaviorRecord, EducationEvent, QuarantineRecord, User } from '../types';

const imagePrompt = (animal: string) => 
  `https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=${encodeURIComponent(`realistic photo of a ${animal}, zoo environment, natural lighting, high quality photography`)}&image_size=square_hd`;

export const mockUsers: User[] = [
  { id: 'u1', name: '张饲养员', role: 'keeper', email: 'zhang@zoo.com', phone: '13800138001' },
  { id: 'u2', name: '李兽医', role: 'veterinarian', email: 'li@zoo.com', phone: '13800138002' },
  { id: 'u3', name: '王繁育专家', role: 'breeder', email: 'wang@zoo.com', phone: '13800138003' },
  { id: 'u4', name: '赵管理员', role: 'admin', email: 'zhao@zoo.com', phone: '13800138004' },
  { id: 'u5', name: '陈科普专员', role: 'educator', email: 'chen@zoo.com', phone: '13800138005' },
];

export const mockEnclosures: Enclosure[] = [
  { id: 'e1', name: '熊猫馆A区', type: '室内外结合', area: 800, capacity: 4, currentOccupancy: 2, status: 'normal', location: '东区', features: ['攀爬架', '水池', '竹林'], lastCleaned: '2026-06-17 08:00', nextCleaning: '2026-06-18 08:00' },
  { id: 'e2', name: '猛兽区虎山', type: '室外', area: 1500, capacity: 6, currentOccupancy: 3, status: 'normal', location: '北区', features: ['假山', '溪流', '树荫'], lastCleaned: '2026-06-17 07:30', nextCleaning: '2026-06-18 07:30' },
  { id: 'e3', name: '灵长类馆', type: '室内外结合', area: 600, capacity: 15, currentOccupancy: 10, status: 'cleaning', location: '西区', features: ['绳索', '轮胎', '躲藏洞'], lastCleaned: '2026-06-17 09:00', nextCleaning: '2026-06-18 09:00' },
  { id: 'e4', name: '非洲草原区', type: '室外散养', area: 5000, capacity: 30, currentOccupancy: 25, status: 'normal', location: '南区', features: ['遮阳棚', '泥塘', '广阔草地'], lastCleaned: '2026-06-17 06:00', nextCleaning: '2026-06-19 06:00' },
  { id: 'e5', name: '水族馆', type: '室内', area: 2000, capacity: 50, currentOccupancy: 45, status: 'maintenance', location: '中心区', features: ['大型鱼缸', '珊瑚礁', '恒温系统'], lastCleaned: '2026-06-16 10:00', nextCleaning: '2026-06-18 10:00' },
  { id: 'e6', name: '隔离检疫区', type: '室内隔离', area: 300, capacity: 8, currentOccupancy: 2, status: 'normal', location: '医疗区', features: ['独立通风', '紫外消毒', '监控系统'], lastCleaned: '2026-06-17 10:00', nextCleaning: '2026-06-18 10:00' },
];

export const mockAnimals: Animal[] = [
  { id: 'a1', name: '团团', species: 'Ailuropoda melanoleuca', commonName: '大熊猫', birthDate: '2020-08-08', gender: 'male', status: 'healthy', enclosureId: 'e1', photoUrl: imagePrompt('giant panda eating bamboo'), origin: '成都大熊猫繁育研究基地', arrivalDate: '2022-01-15', microchipId: 'CHIP001', weight: 125, height: 80, description: '性格温顺，喜欢吃竹子和打滚', bloodline: '谱系号1234' },
  { id: 'a2', name: '圆圆', species: 'Ailuropoda melanoleuca', commonName: '大熊猫', birthDate: '2021-05-12', gender: 'female', status: 'breeding', enclosureId: 'e1', photoUrl: imagePrompt('giant panda resting'), origin: '成都大熊猫繁育研究基地', arrivalDate: '2022-06-20', microchipId: 'CHIP002', weight: 110, height: 75, description: '活泼好动，是团团的配对对象', parentIds: ['a01', 'a02'], bloodline: '谱系号1256' },
  { id: 'a3', name: '威武', species: 'Panthera tigris altaica', commonName: '东北虎', birthDate: '2019-03-15', gender: 'male', status: 'healthy', enclosureId: 'e2', photoUrl: imagePrompt('siberian tiger walking'), origin: '哈尔滨东北虎林园', arrivalDate: '2021-09-10', microchipId: 'CHIP003', weight: 220, height: 110, description: '虎中之王，领地意识强' },
  { id: 'a4', name: '娜娜', species: 'Panthera tigris altaica', commonName: '东北虎', birthDate: '2020-07-22', gender: 'female', status: 'healthy', enclosureId: 'e2', photoUrl: imagePrompt('siberian tiger lying down'), origin: '哈尔滨东北虎林园', arrivalDate: '2021-09-10', microchipId: 'CHIP004', weight: 165, height: 95, description: '性格温顺，擅长游泳' },
  { id: 'a5', name: '乐乐', species: 'Pan troglodytes', commonName: '黑猩猩', birthDate: '2018-11-30', gender: 'male', status: 'sick', enclosureId: 'e3', photoUrl: imagePrompt('chimpanzee sitting'), origin: '非洲几内亚', arrivalDate: '2020-03-05', microchipId: 'CHIP005', weight: 55, height: 130, description: '聪明伶俐，会使用工具' },
  { id: 'a6', name: '小美', species: 'Pan troglodytes', commonName: '黑猩猩', birthDate: '2019-02-14', gender: 'female', status: 'healthy', enclosureId: 'e3', photoUrl: imagePrompt('chimpanzee eating fruit'), origin: '非洲几内亚', arrivalDate: '2020-03-05', microchipId: 'CHIP006', weight: 48, height: 120, description: '爱美，喜欢整理毛发' },
  { id: 'a7', name: '壮壮', species: 'Loxodonta africana', commonName: '非洲象', birthDate: '2015-06-01', gender: 'male', status: 'healthy', enclosureId: 'e4', photoUrl: imagePrompt('african elephant walking'), origin: '南非', arrivalDate: '2018-12-01', microchipId: 'CHIP007', weight: 4500, height: 320, description: '群体中的领导者，性格稳重' },
  { id: 'a8', name: '小花', species: 'Loxodonta africana', commonName: '非洲象', birthDate: '2023-04-10', gender: 'female', status: 'healthy', enclosureId: 'e4', photoUrl: imagePrompt('baby african elephant with mother'), origin: '园内出生', arrivalDate: '2023-04-10', microchipId: 'CHIP008', weight: 120, height: 100, description: '幼象，活泼可爱，好奇心强', parentIds: ['a7', 'a08'] },
  { id: 'a9', name: '圆圆', species: 'Giraffa camelopardalis', commonName: '长颈鹿', birthDate: '2022-09-15', gender: 'female', status: 'quarantine', enclosureId: 'e6', photoUrl: imagePrompt('giraffe eating leaves'), origin: '肯尼亚', arrivalDate: '2026-06-01', microchipId: 'CHIP009', weight: 350, height: 380, description: '新到动物，正在隔离检疫中' },
  { id: 'a10', name: '跳跳', species: 'Macaca mulatta', commonName: '猕猴', birthDate: '2024-01-20', gender: 'male', status: 'quarantine', enclosureId: 'e6', photoUrl: imagePrompt('rhesus monkey'), origin: '云南', arrivalDate: '2026-06-10', microchipId: 'CHIP010', weight: 6, height: 45, description: '新到动物，正在隔离检疫中' },
];

export const mockFeedFormulas: FeedFormula[] = [
  { id: 'f1', name: '大熊猫专用配方', ingredients: [{ name: '新鲜竹子', quantity: 15, unit: 'kg' }, { name: '竹笋', quantity: 3, unit: 'kg' }, { name: '特制窝头', quantity: 2, unit: 'kg' }, { name: '苹果', quantity: 1, unit: 'kg' }], nutritionFacts: { protein: 18, fat: 8, carbs: 65, vitamins: 'A,B1,B2,C,E' }, suitableSpecies: ['大熊猫'], currentStock: 2000, stockUnit: 'kg' },
  { id: 'f2', name: '食肉动物高蛋白配方', ingredients: [{ name: '牛肉', quantity: 8, unit: 'kg' }, { name: '鸡肉', quantity: 3, unit: 'kg' }, { name: '动物内脏', quantity: 2, unit: 'kg' }, { name: '钙片', quantity: 10, unit: 'g' }], nutritionFacts: { protein: 55, fat: 25, carbs: 10, vitamins: 'A,D,B12' }, suitableSpecies: ['东北虎', '狮子', '豹子'], currentStock: 1500, stockUnit: 'kg' },
  { id: 'f3', name: '灵长类营养配方', ingredients: [{ name: '香蕉', quantity: 2, unit: 'kg' }, { name: '苹果', quantity: 2, unit: 'kg' }, { name: '胡萝卜', quantity: 1, unit: 'kg' }, { name: '猴饲料', quantity: 1.5, unit: 'kg' }, { name: '坚果', quantity: 0.3, unit: 'kg' }], nutritionFacts: { protein: 22, fat: 12, carbs: 55, vitamins: 'C,B6,B12,E' }, suitableSpecies: ['黑猩猩', '猕猴', '长臂猿'], currentStock: 800, stockUnit: 'kg' },
  { id: 'f4', name: '草食动物高纤维配方', ingredients: [{ name: '干草', quantity: 25, unit: 'kg' }, { name: '青草', quantity: 15, unit: 'kg' }, { name: '胡萝卜', quantity: 5, unit: 'kg' }, { name: '专用颗粒料', quantity: 3, unit: 'kg' }], nutritionFacts: { protein: 14, fat: 6, carbs: 45, vitamins: 'A,D,E,K' }, suitableSpecies: ['非洲象', '长颈鹿', '斑马', '羚羊'], currentStock: 3000, stockUnit: 'kg' },
];

export const mockFeedingRecords: FeedingRecord[] = [
  { id: 'fr1', animalId: 'a1', formulaId: 'f1', scheduledTime: '2026-06-17 08:00', actualTime: '2026-06-17 08:15', quantity: 18, unit: 'kg', feederId: 'u1', feederName: '张饲养员', status: 'completed', consumptionRate: 95, notes: '食欲良好，竹子全部吃完' },
  { id: 'fr2', animalId: 'a2', formulaId: 'f1', scheduledTime: '2026-06-17 08:00', actualTime: '2026-06-17 08:20', quantity: 16, unit: 'kg', feederId: 'u1', feederName: '张饲养员', status: 'completed', consumptionRate: 88, notes: '食量略减，可能与发情期有关' },
  { id: 'fr3', animalId: 'a3', formulaId: 'f2', scheduledTime: '2026-06-17 10:00', actualTime: '2026-06-17 10:10', quantity: 12, unit: 'kg', feederId: 'u1', feederName: '张饲养员', status: 'completed', consumptionRate: 100, notes: '食欲旺盛，全部吃完' },
  { id: 'fr4', animalId: 'a5', formulaId: 'f3', scheduledTime: '2026-06-17 09:00', actualTime: undefined, quantity: 5, unit: 'kg', feederId: 'u1', feederName: '张饲养员', status: 'pending', notes: '' },
  { id: 'fr5', animalId: 'a7', formulaId: 'f4', scheduledTime: '2026-06-17 07:00', actualTime: '2026-06-17 07:30', quantity: 45, unit: 'kg', feederId: 'u1', feederName: '张饲养员', status: 'completed', consumptionRate: 92, notes: '采食正常' },
  { id: 'fr6', animalId: 'a8', formulaId: 'f4', scheduledTime: '2026-06-17 07:00', actualTime: '2026-06-17 07:35', quantity: 8, unit: 'kg', feederId: 'u1', feederName: '张饲养员', status: 'completed', consumptionRate: 100, notes: '幼象生长发育良好' },
  { id: 'fr7', animalId: 'a1', formulaId: 'f1', scheduledTime: '2026-06-17 14:00', actualTime: undefined, quantity: 10, unit: 'kg', feederId: 'u1', feederName: '张饲养员', status: 'pending', notes: '' },
  { id: 'fr8', animalId: 'a3', formulaId: 'f2', scheduledTime: '2026-06-17 16:00', actualTime: undefined, quantity: 5, unit: 'kg', feederId: 'u1', feederName: '张饲养员', status: 'pending', notes: '' },
];

export const mockHealthRecords: HealthRecord[] = [
  { id: 'h1', animalId: 'a1', type: 'checkup', date: '2026-06-15', veterinarian: '李兽医', diagnosis: '健康', symptoms: '无异常', treatment: '常规体检', status: 'completed', temperature: 36.8, heartRate: 72, weight: 125 },
  { id: 'h2', animalId: 'a5', type: 'treatment', date: '2026-06-16', veterinarian: '李兽医', diagnosis: '上呼吸道感染', symptoms: '咳嗽、流鼻涕、精神萎靡', treatment: '抗生素治疗，每日两次', medications: [{ name: '阿莫西林', dosage: '250mg', duration: '7天' }, { name: '维生素C', dosage: '500mg', duration: '7天' }], followUpDate: '2026-06-20', status: 'in-progress', temperature: 38.5, heartRate: 95, weight: 54 },
  { id: 'h3', animalId: 'a3', type: 'vaccination', date: '2026-06-10', veterinarian: '李兽医', diagnosis: '狂犬疫苗接种', treatment: '肌肉注射', status: 'completed', temperature: 37.2, heartRate: 68, weight: 220 },
  { id: 'h4', animalId: 'a7', type: 'checkup', date: '2026-06-14', veterinarian: '李兽医', diagnosis: '健康，蹄部轻微磨损', symptoms: '无明显异常', treatment: '蹄部护理，建议增加柔软地面活动', status: 'follow-up', followUpDate: '2026-06-28', temperature: 36.2, heartRate: 45, weight: 4500 },
  { id: 'h5', animalId: 'a9', type: 'quarantine', date: '2026-06-01', veterinarian: '李兽医', diagnosis: '隔离检疫中', treatment: '每日健康观察，常规检测', status: 'in-progress', temperature: 38.8, heartRate: 65, weight: 350 },
  { id: 'h6', animalId: 'a2', type: 'checkup', date: '2026-06-12', veterinarian: '李兽医', diagnosis: '发情期，各项指标正常', symptoms: '烦躁不安，食欲略有下降', treatment: '建议增加与雄性接触机会', status: 'completed', temperature: 36.9, heartRate: 78, weight: 110 },
];

export const mockBreedingRecords: BreedingRecord[] = [
  { id: 'b1', animalId: 'a2', type: 'estrus', date: '2026-06-10', status: 'observed', notes: '出现典型发情行为，阴门红肿，食欲下降' },
  { id: 'b2', animalId: 'a2', type: 'mating', date: '2026-06-12', partnerId: 'a1', partnerName: '团团', status: 'observed', notes: '自然交配成功，持续时间约15分钟' },
  { id: 'b3', animalId: 'a2', type: 'pregnancy', date: '2026-06-15', status: 'confirmed', expectedDeliveryDate: '2027-02-15', notes: 'B超确认受孕成功，胚胎发育正常' },
  { id: 'b4', animalId: 'a4', type: 'birth', date: '2026-04-20', partnerId: 'a3', partnerName: '威武', actualDeliveryDate: '2026-04-20', offspringCount: 3, offspringIds: ['a11', 'a12', 'a13'], status: 'completed', notes: '顺产3只幼崽，母子平安', method: '自然分娩' },
  { id: 'b5', animalId: 'a8', type: 'weaning', date: '2026-04-10', status: 'completed', notes: '满1岁成功断奶，开始独立采食' },
  { id: 'b6', animalId: 'a6', type: 'estrus', date: '2026-06-14', status: 'observed', notes: '黑猩猩小美出现发情征兆，性皮红肿' },
];

export const mockEnvironmentRecords: EnvironmentRecord[] = [
  { id: 'er1', enclosureId: 'e1', timestamp: '2026-06-17 08:00', temperature: 22, humidity: 65, temperatureUnit: 'C', cleaningStatus: 'clean', lastCleaned: '2026-06-17 08:00', nextCleaning: '2026-06-18 08:00' },
  { id: 'er2', enclosureId: 'e1', timestamp: '2026-06-17 12:00', temperature: 26, humidity: 58, temperatureUnit: 'C', cleaningStatus: 'clean' },
  { id: 'er3', enclosureId: 'e2', timestamp: '2026-06-17 08:00', temperature: 20, humidity: 45, temperatureUnit: 'C', cleaningStatus: 'clean', lastCleaned: '2026-06-17 07:30', nextCleaning: '2026-06-18 07:30' },
  { id: 'er4', enclosureId: 'e2', timestamp: '2026-06-17 14:00', temperature: 28, humidity: 40, temperatureUnit: 'C', cleaningStatus: 'clean' },
  { id: 'er5', enclosureId: 'e3', timestamp: '2026-06-17 09:00', temperature: 24, humidity: 55, temperatureUnit: 'C', cleaningStatus: 'scheduled', lastCleaned: '2026-06-17 09:00', nextCleaning: '2026-06-18 09:00' },
  { id: 'er6', enclosureId: 'e4', timestamp: '2026-06-17 06:00', temperature: 18, humidity: 50, temperatureUnit: 'C', cleaningStatus: 'clean', lastCleaned: '2026-06-17 06:00', nextCleaning: '2026-06-19 06:00' },
  { id: 'er7', enclosureId: 'e5', timestamp: '2026-06-17 10:00', temperature: 25, humidity: 70, temperatureUnit: 'C', cleaningStatus: 'needs-cleaning', lastCleaned: '2026-06-16 10:00', nextCleaning: '2026-06-18 10:00' },
  { id: 'er8', enclosureId: 'e6', timestamp: '2026-06-17 10:00', temperature: 23, humidity: 60, temperatureUnit: 'C', cleaningStatus: 'clean', lastCleaned: '2026-06-17 10:00', nextCleaning: '2026-06-18 10:00' },
];

export const mockBehaviorRecords: BehaviorRecord[] = [
  { id: 'br1', animalId: 'a1', date: '2026-06-17', observerId: 'u1', observerName: '张饲养员', behaviors: [{ type: '采食', startTime: '08:15', duration: 45, frequency: 3, intensity: 'low' }, { type: '休息', startTime: '09:00', duration: 60, intensity: 'low' }, { type: '玩耍', startTime: '10:00', duration: 30, intensity: 'medium' }, { type: '打滚', startTime: '10:30', duration: 15, intensity: 'low' }], enrichmentItems: ['新竹竿', '球'], notes: '今日状态良好，活动量适中' },
  { id: 'br2', animalId: 'a3', date: '2026-06-17', observerId: 'u1', observerName: '张饲养员', behaviors: [{ type: '巡逻', startTime: '10:00', duration: 40, intensity: 'medium' }, { type: '休息', startTime: '10:40', duration: 50, intensity: 'low' }, { type: '吼叫', startTime: '11:30', duration: 2, frequency: 5, intensity: 'high' }], enrichmentItems: ['气味标记物'], notes: '正常领地行为' },
  { id: 'br3', animalId: 'a5', date: '2026-06-16', observerId: 'u1', observerName: '张饲养员', behaviors: [{ type: '休息', startTime: '09:00', duration: 120, intensity: 'low' }, { type: '咳嗽', startTime: '10:00', duration: 1, frequency: 10, intensity: 'medium' }, { type: '踱步', startTime: '11:00', duration: 30, intensity: 'medium' }], isStereotypic: true, enrichmentItems: [], notes: '因病活动量减少，有反复踱步的刻板行为' },
  { id: 'br4', animalId: 'a7', date: '2026-06-17', observerId: 'u1', observerName: '张饲养员', behaviors: [{ type: '采食', startTime: '07:30', duration: 90, intensity: 'low' }, { type: '踱步', startTime: '09:00', duration: 60, intensity: 'low' }, { type: '泥浴', startTime: '10:00', duration: 30, intensity: 'medium' }, { type: '戏水', startTime: '10:30', duration: 45, intensity: 'high' }], enrichmentItems: ['泥塘', '水池'], notes: '喜爱泥浴和戏水，是重要的降温行为' },
  { id: 'br5', animalId: 'a5', date: '2026-06-17', observerId: 'u1', observerName: '张饲养员', behaviors: [{ type: '休息', startTime: '09:00', duration: 90, intensity: 'low' }, { type: '轻度活动', startTime: '10:30', duration: 20, intensity: 'low' }], isStereotypic: false, enrichmentItems: ['水果拼图'], notes: '精神较昨日有所好转，刻板行为减少' },
];

export const mockQuarantineRecords: QuarantineRecord[] = [
  { id: 'q1', animalId: 'a9', startDate: '2026-06-01', reason: '新引进动物隔离检疫', quarantineLocation: '隔离检疫区1号笼舍', dailyObservations: [{ date: '2026-06-01', notes: '适应环境中，精神良好，采食正常', healthStatus: '良好' }, { date: '2026-06-05', notes: '完成第一针疫苗接种，无不良反应', healthStatus: '良好' }, { date: '2026-06-10', notes: '粪便检测正常，无寄生虫', healthStatus: '良好' }, { date: '2026-06-15', notes: '血液生化指标正常，抗体水平良好', healthStatus: '良好' }], testResults: [{ testName: '血常规', date: '2026-06-02', result: '正常' }, { testName: '粪便检测', date: '2026-06-08', result: '正常' }, { testName: '结核检测', date: '2026-06-10', result: '阴性' }], status: 'active' },
  { id: 'q2', animalId: 'a10', startDate: '2026-06-10', reason: '新引进动物隔离检疫', quarantineLocation: '隔离检疫区2号笼舍', dailyObservations: [{ date: '2026-06-10', notes: '胆小，躲藏在角落，需逐步适应', healthStatus: '良好' }, { date: '2026-06-13', notes: '开始主动接近饲养员，采食正常', healthStatus: '良好' }, { date: '2026-06-16', notes: '活泼好动，与饲养员互动良好', healthStatus: '良好' }], testResults: [{ testName: '血常规', date: '2026-06-11', result: '正常' }, { testName: '寄生虫检测', date: '2026-06-12', result: '正常' }], status: 'active' },
];

export const mockEducationEvents: EducationEvent[] = [
  { id: 'ee1', title: '大熊猫科普讲解', type: 'talk', date: '2026-06-18', startTime: '10:00', endTime: '10:45', guideId: 'u5', guideName: '陈科普专员', animalIds: ['a1', 'a2'], maxParticipants: 30, currentParticipants: 18, location: '熊猫馆讲解台', description: '了解大熊猫的生活习性、食性特点和保护现状，观看大熊猫进食', status: 'scheduled', targetAudience: '全年龄段' },
  { id: 'ee2', title: '长颈鹿喂食体验', type: 'feeding', date: '2026-06-18', startTime: '14:00', endTime: '14:30', guideId: 'u5', guideName: '陈科普专员', animalIds: ['a9'], maxParticipants: 15, currentParticipants: 12, location: '长颈鹿喂食平台', description: '亲手喂食长颈鹿树叶，了解长颈鹿的生理特点和长脖子的奥秘', status: 'scheduled', targetAudience: '6岁以上' },
  { id: 'ee3', title: '猛兽区乘车游览', type: 'tour', date: '2026-06-18', startTime: '09:30', endTime: '10:30', guideId: 'u5', guideName: '陈科普专员', animalIds: ['a3', 'a4'], maxParticipants: 20, currentParticipants: 20, location: '猛兽区入口', description: '乘坐观光车进入猛兽区，近距离观察东北虎的生活', status: 'scheduled', targetAudience: '全年龄段' },
  { id: 'ee4', title: '动物行为观察课堂', type: 'workshop', date: '2026-06-19', startTime: '14:00', endTime: '16:00', guideId: 'u5', guideName: '陈科普专员', animalIds: ['a5', 'a6'], maxParticipants: 25, currentParticipants: 8, location: '灵长类馆教室', description: '学习动物行为学基础知识，观察黑猩猩的社会行为', status: 'scheduled', targetAudience: '中小学生' },
  { id: 'ee5', title: '象宝宝见面会', type: 'feeding', date: '2026-06-19', startTime: '11:00', endTime: '11:30', guideId: 'u5', guideName: '陈科普专员', animalIds: ['a8'], maxParticipants: 20, currentParticipants: 15, location: '非洲象馆', description: '探望可爱的象宝宝小花，了解大象的成长过程', status: 'scheduled', targetAudience: '全年龄段' },
  { id: 'ee6', title: '夜行动物探秘', type: 'talk', date: '2026-06-20', startTime: '19:00', endTime: '20:00', guideId: 'u5', guideName: '陈科普专员', maxParticipants: 40, currentParticipants: 22, location: '科普馆报告厅', description: '了解夜行动物的生活习性，探索夜晚的动物世界', status: 'scheduled', targetAudience: '全年龄段' },
];

export const generateTemperatureData = (days: number = 7) => {
  const data = [];
  const now = new Date();
  for (let i = days - 1; i >= 0; i--) {
    const date = new Date(now);
    date.setDate(date.getDate() - i);
    for (let hour = 6; hour <= 20; hour += 2) {
      data.push({
        time: `${date.getMonth() + 1}/${date.getDate()} ${hour}:00`,
        温度: 18 + Math.random() * 12 + Math.sin(hour / 4) * 5,
        湿度: 40 + Math.random() * 30,
      });
    }
  }
  return data;
};

export const generateFeedingStats = () => {
  return ['周一', '周二', '周三', '周四', '周五', '周六', '周日'].map((day) => ({
    day,
    已完成: 12 + Math.floor(Math.random() * 8),
    待执行: 2 + Math.floor(Math.random() * 4),
    已跳过: Math.random() > 0.7 ? 1 : 0,
  }));
};

export const generateHealthStats = () => {
  return [
    { name: '健康', value: 8, color: '#22c55e' },
    { name: '治疗中', value: 1, color: '#eab308' },
    { name: '检疫中', value: 2, color: '#3b82f6' },
    { name: '繁育中', value: 1, color: '#ec4899' },
  ];
};

export const generateBehaviorStats = () => {
  return [
    { name: '采食', value: 25 },
    { name: '休息', value: 40 },
    { name: '活动', value: 20 },
    { name: '社交', value: 10 },
    { name: '其他', value: 5 },
  ];
};
