import {
  alertPushLogs,
  clueGraph,
  clueReports,
  clueSourceMetrics,
  documentTemplates,
  hotlineRecords,
  legalQAs,
  litigationSteps,
  riskMapData,
  riskRecords,
  serviceGuides,
  similarCases,
  stats,
  userProfiles,
  warningEngineCases,
  litigationProgressTemplates,
} from '../data/mockData'

// 页面统一通过服务层取数，后续替换为真实 API 时只需改这一层。
function resolve(data) {
  return Promise.resolve(data)
}

export function getPlatformStats() {
  return resolve(stats)
}

export function getClueReports() {
  return resolve(clueReports)
}

export function getClueSourceMetrics() {
  return resolve(clueSourceMetrics)
}

export function getHotlineRecords() {
  return resolve(hotlineRecords)
}

export function getClueGraph() {
  return resolve(clueGraph)
}

export function getLegalQAs() {
  return resolve(legalQAs)
}

export function getUserProfiles() {
  return resolve(userProfiles)
}

export function getServiceGuides() {
  return resolve(serviceGuides)
}

export function runDeepSeekLegalAssistant({ profileId, question, history = [] }) {
  const q = (question || '').trim()
  const recentUserQuestions = history
    .filter((item) => item.role === 'user')
    .slice(-3)
    .map((item) => item.content)

  const contextHint = recentUserQuestions.length
    ? `我已结合你最近 ${recentUserQuestions.length} 轮咨询内容进行连续分析。`
    : '当前为首轮咨询。'

  const baseAnswer =
    q.length === 0
      ? '请先描述你的纠纷事实，系统会结合身份特征给出办理路径。'
      : `${contextHint} 已识别你的问题关键词“${q.slice(0, 16)}”。建议先固定用工与欠薪证据，再进入仲裁/支持起诉流程。`

  const matchedCases = similarCases.filter((item) => item.profile === profileId).slice(0, 2)
  const legalPoints = [...new Set(matchedCases.flatMap((item) => item.legalPoints))]
  const disputeFocus = [...new Set(matchedCases.flatMap((item) => item.disputeFocus))]

  const plan = [
    '第1步：证据固定（考勤、工资流水、工作群聊天、工友证言）',
    '第2步：提交仲裁申请并同步发起支持起诉申请',
    '第3步：根据材料审核意见一次性补齐缺失证据',
  ]

  return resolve({
    model: 'DeepSeek-Legal (模拟)',
    answer: baseAnswer,
    contextHint,
    guides: serviceGuides,
    matchedCases,
    legalPoints,
    disputeFocus,
    plan,
  })
}

export function generateLegalDocumentDraft({ template, applicant, respondent, facts, claims }) {
  const title = `${template}（智能草稿）`
  const content = [
    `申请人：${applicant || '待补充'}`,
    `被申请人：${respondent || '待补充'}`,
    `事实与理由：${facts || '待补充事实经过。'}`,
    `诉讼/仲裁请求：${claims || '待补充具体请求。'}`,
    '根据现有材料，建议优先核验劳动关系证据与工资欠付金额一致性。',
  ].join('\n')

  const evidenceChecklist = [
    '身份证明及联系方式',
    '劳动关系证明（合同/考勤/工牌/工友证言）',
    '工资欠付证明（银行流水/工资条/转账记录）',
    '项目资料（工地名称、总包/分包主体、施工阶段）',
  ]

  return resolve({ title, content, evidenceChecklist })
}

export function submitLitigationApplication(payload) {
  const serial = Math.floor(100 + Math.random() * 900)
  const caseNo = `SQ-2026-${serial}`
  return resolve({
    caseNo,
    status: '已受理',
    summary: `已提交 ${payload.name} 的支持起诉申请，等待材料智能审核。`,
  })
}

export function auditLitigationMaterials(payload) {
  const missing = []
  if (!payload.evidence?.identity) missing.push('缺少身份证明材料')
  if (!payload.evidence?.laborRelation) missing.push('缺少劳动关系证明')
  if (!payload.evidence?.wageProof) missing.push('缺少工资欠付证明')
  if (!payload.evidence?.projectInfo) missing.push('缺少项目基础信息')

  return resolve({
    passed: missing.length === 0,
    missing,
    advice:
      missing.length === 0
        ? '材料完整，可进入检察审查阶段。'
        : '建议按缺失项补正后再次提交，系统将自动复审。',
  })
}

export function queryLitigationProgress(caseNo) {
  const key = caseNo.endsWith('1') ? 'DONE' : caseNo.endsWith('2') ? 'PROCESSING' : 'ACCEPTED'
  return resolve({
    caseNo,
    timeline: litigationProgressTemplates[key],
    feedback:
      key === 'DONE'
        ? '已出具支持起诉决定书，并推送后续诉讼指导。'
        : '案件正在办理中，请保持联系方式畅通并留意补正通知。',
  })
}

export function getDocumentTemplates() {
  return resolve(documentTemplates)
}

export function getLitigationSteps() {
  return resolve(litigationSteps)
}

export function getRiskRecords() {
  return resolve(riskRecords)
}

export function getRiskMapData() {
  return resolve(riskMapData)
}

export function getAlertPushLogs() {
  return resolve(alertPushLogs)
}

export function getWarningEngineCases() {
  return resolve(warningEngineCases)
}

export function runDeepSeekRiskSimulation(caseInput) {
  const reasons = []
  let score = 0

  const missingDays = caseInput.bankFlow.missingDaysAfterPayroll
  if (missingDays >= 5) {
    score += 35
    reasons.push(`应发薪日后连续 ${missingDays} 天无足额入金，触发“断流”高危预警。`)
  } else if (missingDays >= 3) {
    score += 20
    reasons.push(`应发薪日后连续 ${missingDays} 天无足额入金，触发“断流”中危预警。`)
  }

  if (caseInput.bankFlow.siblingProjectComparison.includes('B项目断流')) {
    score += 25
    reasons.push('同总包下账户活跃度倒挂，疑似选择性拖欠或恶意挪用。')
  }

  if (caseInput.crossValidation.businessChangeIn3Months) {
    score += 12
    reasons.push('近 3 个月出现工商主体异动。')
  }

  if (caseInput.crossValidation.legalRepresentativeChanged) {
    score += 10
    reasons.push('法定代表人变更，存在空壳化或责任转移风险。')
  }

  if (caseInput.crossValidation.addressRelocated) {
    score += 8
    reasons.push('注册地址迁移，需核查实控关系与履约能力。')
  }

  const progressMismatch =
    (caseInput.crossValidation.siteProgressStatus === '正常施工' ||
      caseInput.crossValidation.siteProgressStatus === '即将竣工') &&
    caseInput.crossValidation.payrollFundingStatus !== '正常'
  if (progressMismatch) {
    score += 18
    reasons.push('项目进度与工资资金状态背离，疑似隐蔽式拖欠。')
  }

  if (caseInput.crossValidation.workerFilings >= 10) {
    score += 12
    reasons.push('农民工主动备案/投诉集中，类案风险显著。')
  } else if (caseInput.crossValidation.workerFilings >= 5) {
    score += 7
    reasons.push('农民工主动备案有聚集趋势。')
  }

  let level = '低'
  let action = '自动发送提示函至企业与项目负责人。'
  if (score >= 70) {
    level = '高'
    action = '推送检察机关民行检察/侦查监督部门，作为支持起诉与监督立案重点目标。'
  } else if (score >= 40) {
    level = '中'
    action = '推送劳动监察部门，建议纳入重点巡查与现场核验。'
  }

  return resolve({
    model: 'DeepSeek-R1 (模拟)',
    score,
    level,
    stage1: {
      title: '第一阶段：银行专户流水精准预警',
      summary: `围绕断流/倒挂信号完成首轮判断，当前得分 ${score}。`,
    },
    stage2: {
      title: '第二阶段：跨部门交叉验证',
      summary: '工商异动、项目进度背离、主动备案聚集用于风险抬升与证据补强。',
    },
    reasons,
    action,
  })
}
