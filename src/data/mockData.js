export const stats = [
  { label: '接入工资专户项目', value: '126' },
  { label: '近30天预警线索', value: '84' },
  { label: '支持起诉在线申请', value: '39' },
]

export const clueReports = [
  {
    id: 1,
    title: 'XX建筑公司 3 月工资未按时发放',
    category: '农民工自主填报',
    urgency: '高',
    owner: '住建口',
    description: '涉及 42 名工人，专户在应发薪日后连续 5 天无足额入金。',
  },
  {
    id: 2,
    title: '某劳务公司频繁变更法定代表人',
    category: '工商异动联动',
    urgency: '中',
    owner: '市场监管口',
    description: '近 90 天发生 2 次法定代表人变更并迁址，疑似空壳化风险。',
  },
  {
    id: 3,
    title: '12345 集中投诉同一项目尾款拖欠',
    category: '12345 政务热线',
    urgency: '高',
    owner: '人社口',
    description: '同一工地 2 周内 11 条投诉，均反映“只发生活费不结尾款”。',
  },
  {
    id: 4,
    title: '项目状态正常施工但专户长期断流',
    category: '多部门数据共享',
    urgency: '中',
    owner: '住建口',
    description: '智慧工地显示进度正常，工资专户 20 天无入金，疑似隐蔽式拖欠。',
  },
]

export const clueSourceMetrics = [
  {
    source: '农民工自主填报',
    total: 38,
    description: '手机端快速上报欠薪企业、地点、金额、工时与证据。',
    fields: ['用工单位', '工作地点', '欠薪金额', '工作时长'],
  },
  {
    source: '12345 政务服务整合',
    total: 29,
    description: '自动归集投诉并标注主管单位、项目标签和风险等级。',
    fields: ['诉求类型', '项目名称', '投诉频次', '风险等级'],
  },
  {
    source: '多部门数据共享',
    total: 17,
    description: '打通住建、人社、公安、市场监管全周期监管数据。',
    fields: ['实名制考勤', '合同签订', '工资发放', '社保缴纳'],
  },
]

export const hotlineRecords = [
  { id: 'H-1001', company: '华城建设集团', district: '江北片区', frequency: 8, level: '高', owner: '人社口' },
  { id: 'H-1002', company: '盛业劳务公司', district: '高新片区', frequency: 5, level: '中', owner: '住建口' },
  { id: 'H-1003', company: '宏达项目部A标段', district: '临港片区', frequency: 2, level: '低', owner: '市场监管口' },
]

export const clueGraph = {
  nodes: [
    {
      id: 'n1',
      label: '华城建设集团',
      type: '企业',
      risk: '高',
      company: '华城建设集团',
      project: '江北一号工地',
      region: '江苏省',
      x: 90,
      y: 120,
    },
    {
      id: 'n2',
      label: '江北一号工地',
      type: '项目',
      risk: '高',
      company: '华城建设集团',
      project: '江北一号工地',
      region: '江苏省',
      x: 260,
      y: 70,
    },
    {
      id: 'n3',
      label: '12345 投诉簇',
      type: '热线',
      risk: '中',
      company: '华城建设集团',
      project: '江北一号工地',
      region: '江苏省',
      x: 270,
      y: 190,
    },
    {
      id: 'n4',
      label: '工资专户断流',
      type: '银行',
      risk: '高',
      company: '华城建设集团',
      project: '江北一号工地',
      region: '江苏省',
      x: 450,
      y: 90,
    },
    {
      id: 'n5',
      label: '社保欠缴异常',
      type: '人社',
      risk: '中',
      company: '华城建设集团',
      project: '江北一号工地',
      region: '江苏省',
      x: 440,
      y: 210,
    },
    {
      id: 'n6',
      label: '跨区关联项目',
      type: '类案',
      risk: '高',
      company: '华城建设集团',
      project: '江北一号工地',
      region: '浙江省',
      x: 620,
      y: 140,
    },
  ],
  edges: [
    { from: 'n1', to: 'n2', relation: '承建关系' },
    { from: 'n2', to: 'n3', relation: '集中投诉' },
    { from: 'n2', to: 'n4', relation: '工资异常' },
    { from: 'n1', to: 'n5', relation: '社保异常' },
    { from: 'n3', to: 'n6', relation: '跨区串联' },
    { from: 'n4', to: 'n6', relation: '高风险合流' },
  ],
}

export const riskMapData = [
  {
    region: '江苏省',
    center: [118.78, 32.04],
    level: '高',
    companyCount: 6,
    activeWarnings: 14,
  },
  {
    region: '浙江省',
    center: [120.15, 30.28],
    level: '中',
    companyCount: 4,
    activeWarnings: 8,
  },
  {
    region: '上海市',
    center: [121.47, 31.23],
    level: '低',
    companyCount: 2,
    activeWarnings: 3,
  },
  {
    region: '安徽省',
    center: [117.28, 31.86],
    level: '中',
    companyCount: 3,
    activeWarnings: 6,
  },
]

export const warningEngineCases = [
  {
    id: 'W-001',
    company: '华城建设集团',
    project: '江北一号工地',
    region: '江苏省',
    bankFlow: {
      payrollDates: [10, 25],
      missingDaysAfterPayroll: 5,
      accountStatus: '断流',
      siblingProjectComparison: 'A项目正常、B项目断流',
    },
    crossValidation: {
      businessChangeIn3Months: true,
      legalRepresentativeChanged: true,
      addressRelocated: true,
      siteProgressStatus: '正常施工',
      payrollFundingStatus: '未汇入',
      workerFilings: 11,
    },
  },
  {
    id: 'W-002',
    company: '盛业劳务公司',
    project: '高新智造园项目',
    region: '浙江省',
    bankFlow: {
      payrollDates: [10, 25],
      missingDaysAfterPayroll: 3,
      accountStatus: '波动',
      siblingProjectComparison: 'A项目轻微延迟、B项目正常',
    },
    crossValidation: {
      businessChangeIn3Months: true,
      legalRepresentativeChanged: false,
      addressRelocated: false,
      siteProgressStatus: '即将竣工',
      payrollFundingStatus: '未足额',
      workerFilings: 5,
    },
  },
  {
    id: 'W-003',
    company: '宏达项目部A标段',
    project: '临港物流中心',
    region: '上海市',
    bankFlow: {
      payrollDates: [10, 25],
      missingDaysAfterPayroll: 1,
      accountStatus: '正常',
      siblingProjectComparison: '整体正常',
    },
    crossValidation: {
      businessChangeIn3Months: false,
      legalRepresentativeChanged: false,
      addressRelocated: false,
      siteProgressStatus: '正常施工',
      payrollFundingStatus: '正常',
      workerFilings: 1,
    },
  },
]

export const alertPushLogs = [
  {
    id: 'A-01',
    time: '10:12',
    level: '高',
    target: '检察机关 + 人社局',
    message: '华城建设集团出现“专户断流+集中投诉+社保异常”复合风险',
  },
  {
    id: 'A-02',
    time: '09:48',
    level: '中',
    target: '劳动监察部门',
    message: '盛业劳务公司工资发放频次下降，建议重点巡查',
  },
  {
    id: 'A-03',
    time: '09:30',
    level: '低',
    target: '项目负责人',
    message: '宏达A标段短期延迟入金，已自动发送提醒函',
  },
]

export const legalQAs = [
  {
    id: 1,
    question: '没有劳动合同，还能申请劳动仲裁吗？',
    answer:
      '可以。可通过考勤记录、工友证言、工作群聊天、工资转账流水等形成事实劳动关系证据链。系统会提示你按证据类型上传。',
  },
  {
    id: 2,
    question: '包工头一直说“工程没结算”，工资可以一直拖吗？',
    answer:
      '不可以。工资支付义务独立于工程款结算。平台会根据项目进度、专户流水和投诉记录触发预警并推送监管部门。',
  },
  {
    id: 3,
    question: '支持起诉线上申请后多久有反馈？',
    answer:
      '受理后通常 1-3 个工作日完成材料完整性审核；若需补正，系统会明确缺失项并引导一次性补齐。',
  },
]

export const documentTemplates = [
  '劳动仲裁申请书',
  '民事起诉状（欠付劳动报酬）',
  '答辩状（劳动争议）',
  '证据目录与证明目的清单',
  '支持起诉申请书',
]

export const userProfiles = [
  { id: 'worker', label: '劳动者（农民工）' },
  { id: 'entrepreneur', label: '创业者/小微企业' },
  { id: 'elder', label: '老年群体' },
]

export const serviceGuides = [
  '法律援助',
  '人民调解',
  '公证办理',
  '行政复议',
  '社区矫正',
]

export const similarCases = [
  {
    id: 'C-101',
    title: '江北工地尾款拖欠案',
    profile: 'worker',
    disputeFocus: ['是否存在事实劳动关系', '尾款拖欠合法性'],
    legalPoints: ['保障农民工工资支付条例', '劳动合同法第十条'],
    solution: '优先申请劳动仲裁并同步申请支持起诉。',
  },
  {
    id: 'C-203',
    title: '劳务分包层级责任认定案',
    profile: 'worker',
    disputeFocus: ['总包与分包连带责任', '证据链完整性'],
    legalPoints: ['民法典合同编', '保障农民工工资支付条例第四章'],
    solution: '锁定总包主体并提交工资流水、考勤与工友证言。',
  },
  {
    id: 'C-318',
    title: '老年务工群体维权援助案',
    profile: 'elder',
    disputeFocus: ['证据固定能力不足', '程序代办需求'],
    legalPoints: ['法律援助法', '民事诉讼法委托代理规则'],
    solution: '启动法律援助绿色通道并进行材料代填。',
  },
]

export const litigationProgressTemplates = {
  ACCEPTED: [
    { step: '在线申请提交', status: '已完成', time: '2026-04-05 10:12' },
    { step: '材料智能审核', status: '补正中', time: '2026-04-05 14:20' },
    { step: '检察审查', status: '待处理', time: '--' },
    { step: '结果在线反馈', status: '待处理', time: '--' },
  ],
  PROCESSING: [
    { step: '在线申请提交', status: '已完成', time: '2026-04-03 09:30' },
    { step: '材料智能审核', status: '已完成', time: '2026-04-03 13:45' },
    { step: '检察审查', status: '办理中', time: '2026-04-04 16:10' },
    { step: '结果在线反馈', status: '待处理', time: '--' },
  ],
  DONE: [
    { step: '在线申请提交', status: '已完成', time: '2026-03-28 11:02' },
    { step: '材料智能审核', status: '已完成', time: '2026-03-28 17:21' },
    { step: '检察审查', status: '已完成', time: '2026-03-30 10:45' },
    { step: '结果在线反馈', status: '已反馈', time: '2026-03-31 09:00' },
  ],
}

export const litigationSteps = [
  { id: 1, stage: '在线提交', detail: '填写基本信息、欠薪事实与诉求，上传证据材料。' },
  { id: 2, stage: '智能审核', detail: '自动校验材料完整性，识别缺失项并提醒补正。' },
  { id: 3, stage: '检察审查', detail: '符合条件后进入支持起诉审查，必要时联系补充调查。' },
  { id: 4, stage: '结果反馈', detail: '在线送达决定文书并推送后续诉讼指引。' },
]

export const riskRecords = [
  {
    id: 1,
    company: '华城建设集团',
    level: '高',
    signals: '专户断流 + 12345 集中投诉 + 法人变更',
    action: '推送检察机关支持起诉线索池',
  },
  {
    id: 2,
    company: '盛业劳务公司',
    level: '中',
    signals: '工资发放频次骤降 + 社保缴纳异常',
    action: '推送劳动监察部门重点巡查',
  },
  {
    id: 3,
    company: '宏达项目部A标段',
    level: '低',
    signals: '短期延迟入金（2天）',
    action: '自动发送提醒函并跟踪复核',
  },
]
