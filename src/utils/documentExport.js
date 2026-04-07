import { jsPDF } from 'jspdf'
import { Document, Packer, Paragraph, TextRun } from 'docx'

function downloadBlob(blob, fileName) {
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = fileName
  document.body.appendChild(link)
  link.click()
  link.remove()
  URL.revokeObjectURL(url)
}

function buildTextBody(draft) {
  return [
    draft.title,
    '',
    draft.content,
    '',
    '证据清单指引：',
    ...draft.evidenceChecklist.map((item, index) => `${index + 1}. ${item}`),
  ].join('\n')
}

export function exportDraftAsTxt(draft) {
  const body = buildTextBody(draft)
  const blob = new Blob([body], { type: 'text/plain;charset=utf-8' })
  downloadBlob(blob, `${draft.title}.txt`)
}

export async function exportDraftAsDocx(draft) {
  const lines = draft.content.split('\n')
  const doc = new Document({
    sections: [
      {
        children: [
          new Paragraph({
            children: [new TextRun({ text: draft.title, bold: true, size: 32 })],
          }),
          ...lines.map((line) => new Paragraph({ text: line })),
          new Paragraph({ text: '' }),
          new Paragraph({
            children: [new TextRun({ text: '证据清单指引', bold: true })],
          }),
          ...draft.evidenceChecklist.map((item, index) =>
            new Paragraph({
              text: `${index + 1}. ${item}`,
            }),
          ),
        ],
      },
    ],
  })

  const blob = await Packer.toBlob(doc)
  downloadBlob(blob, `${draft.title}.docx`)
}

export function exportDraftAsPdf(draft) {
  const pdf = new jsPDF({ unit: 'pt', format: 'a4' })
  pdf.setFont('helvetica', 'normal')
  pdf.setFontSize(14)

  const body = buildTextBody(draft)
  const lines = pdf.splitTextToSize(body, 520)
  pdf.text(lines, 40, 50)
  pdf.save(`${draft.title}.pdf`)
}
