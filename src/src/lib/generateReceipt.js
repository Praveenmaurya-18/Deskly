import jsPDF from 'jspdf'

export function generateReceiptPDF({
  receiptNumber,
  businessName,
  clientName,
  amount,
  paymentMode,
  date,
  signatureDataUrl,
}) {
  const doc = new jsPDF({ unit: 'pt', format: 'a5' })
  const pageWidth = doc.internal.pageSize.getWidth()
  const margin = 40

  doc.setFontSize(18)
  doc.setFont('helvetica', 'bold')
  doc.text(businessName || 'Deskly', margin, 50)

  doc.setFontSize(11)
  doc.setFont('helvetica', 'normal')
  doc.text('Payment Receipt', margin, 70)

  doc.setDrawColor(200)
  doc.line(margin, 85, pageWidth - margin, 85)

  const rows = [
    ['Receipt No.', receiptNumber],
    ['Date', date],
    ['Received from', clientName],
    ['Amount', `Rs. ${Number(amount).toLocaleString('en-IN')}`],
    ['Payment mode', paymentMode.charAt(0).toUpperCase() + paymentMode.slice(1)],
  ]

  let y = 115
  rows.forEach(([label, value]) => {
    doc.setFont('helvetica', 'bold')
    doc.text(`${label}:`, margin, y)
    doc.setFont('helvetica', 'normal')
    doc.text(String(value), margin + 130, y)
    y += 24
  })

  if (signatureDataUrl) {
    doc.text('Signature:', margin, y + 20)
    doc.addImage(signatureDataUrl, 'PNG', margin, y + 30, 100, 40)
  }

  doc.setFontSize(9)
  doc.setTextColor(150)
  doc.text('Generated via Deskly', margin, doc.internal.pageSize.getHeight() - 30)

  return doc
}
