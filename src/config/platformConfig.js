export const platformMeta = {
  shortName: '护薪智治平台',
  fullName: '农民工欠薪治理数字平台',
  subtitle: '法治建设专项赛政务应用原型',
  footerText: '2026 法律挑战杯参赛 Demo · 农民工欠薪治理平台',
}

export const navModules = [
  { path: '/', label: '总览大屏', exact: true, brief: '平台指标与重点任务概览' },
  { path: '/clues', label: '线索收集', brief: '多源线索归集与快速检索' },
  { path: '/assistant', label: '智能咨询', brief: '法条问答与文书生成引导' },
  { path: '/litigation', label: '支持起诉', brief: '在线申请与流程跟踪' },
  { path: '/risk', label: '风险预警', brief: '风险分级与监管建议' },
]

export const governancePanels = [
  { title: '系统状态', value: '稳定运行', tone: 'ok' },
  { title: '今日新增线索', value: '12 条', tone: 'normal' },
  { title: '高风险处置中', value: '4 件', tone: 'warn' },
]
