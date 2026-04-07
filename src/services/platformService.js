import {
  clueReports,
  documentTemplates,
  legalQAs,
  litigationSteps,
  riskRecords,
  stats,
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

export function getLegalQAs() {
  return resolve(legalQAs)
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
