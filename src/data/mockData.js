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
  '证据目录与证明目的清单',
  '支持起诉申请书',
]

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
