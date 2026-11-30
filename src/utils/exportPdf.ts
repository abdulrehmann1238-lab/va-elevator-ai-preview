import jsPDF from 'jspdf';
import { GeneratedDocument } from '../types';

export function exportDocumentToPdf(doc: GeneratedDocument) {
  const pdf = new jsPDF({
    orientation: 'portrait',
    unit: 'pt',
    format: 'a4',
  });

  const pageWidth = pdf.internal.pageSize.getWidth();
  const pageHeight = pdf.internal.pageSize.getHeight();
  const margin = 45;
  const contentWidth = pageWidth - margin * 2;
  let cursorY = margin;

  // Header banner
  pdf.setFillColor(38, 60, 80); // #263C50 Navy
  pdf.rect(0, 0, pageWidth, 54, 'F');

  pdf.setFont('helvetica', 'bold');
  pdf.setFontSize(14);
  pdf.setTextColor(255, 255, 255);
  pdf.text('VA ELEVATOR INTELLIGENCE', margin, 32);

  pdf.setFont('helvetica', 'normal');
  pdf.setFontSize(9);
  pdf.setTextColor(200, 215, 230);
  pdf.text('Enterprise Knowledge & Document Systems', pageWidth - margin - 200, 32);

  cursorY = 85;

  // Document Title
  pdf.setFont('helvetica', 'bold');
  pdf.setFontSize(18);
  pdf.setTextColor(37, 43, 51);
  const titleLines = pdf.splitTextToSize(doc.title, contentWidth);
  pdf.text(titleLines, margin, cursorY);
  cursorY += titleLines.length * 22 + 8;

  // Meta bar box
  pdf.setFillColor(247, 246, 242);
  pdf.setDrawColor(231, 229, 223);
  pdf.roundedRect(margin, cursorY, contentWidth, 54, 4, 4, 'FD');

  pdf.setFont('helvetica', 'bold');
  pdf.setFontSize(9);
  pdf.setTextColor(100, 127, 145);
  pdf.text('DOCUMENT TYPE:', margin + 12, cursorY + 18);
  pdf.text('ACCOUNT / CLIENT:', margin + 180, cursorY + 18);
  pdf.text('DATE GENERATED:', margin + 360, cursorY + 18);

  pdf.setFont('helvetica', 'normal');
  pdf.setFontSize(9);
  pdf.setTextColor(37, 43, 51);
  pdf.text(doc.type, margin + 12, cursorY + 36);
  pdf.text(doc.customerName || 'N/A', margin + 180, cursorY + 36);
  pdf.text(doc.createdAt, margin + 360, cursorY + 36);

  cursorY += 75;

  // Process body content lines
  const rawLines = doc.content.split('\n');

  pdf.setTextColor(37, 43, 51);

  for (const rawLine of rawLines) {
    const trimmed = rawLine.trim();

    if (!trimmed) {
      cursorY += 8;
      continue;
    }

    // Check page break
    if (cursorY > pageHeight - 65) {
      pdf.addPage();
      cursorY = margin + 20;
    }

    if (trimmed.startsWith('# ') || trimmed.match(/^[0-9]\.\s+[A-Z\s]{4,}$/)) {
      cursorY += 10;
      pdf.setFont('helvetica', 'bold');
      pdf.setFontSize(12);
      pdf.setTextColor(38, 60, 80);
      const heading = trimmed.replace(/^#\s*/, '');
      pdf.text(heading, margin, cursorY);
      cursorY += 16;
      pdf.setDrawColor(231, 229, 223);
      pdf.line(margin, cursorY - 6, margin + contentWidth, cursorY - 6);
      cursorY += 6;
      pdf.setFont('helvetica', 'normal');
      pdf.setFontSize(9.5);
      pdf.setTextColor(37, 43, 51);
    } else if (trimmed.startsWith('## ') || trimmed.startsWith('### ')) {
      cursorY += 8;
      pdf.setFont('helvetica', 'bold');
      pdf.setFontSize(10.5);
      pdf.setTextColor(100, 127, 145);
      const sub = trimmed.replace(/^#+\s*/, '');
      pdf.text(sub, margin, cursorY);
      cursorY += 14;
      pdf.setFont('helvetica', 'normal');
      pdf.setFontSize(9.5);
      pdf.setTextColor(37, 43, 51);
    } else if (trimmed.startsWith('• ') || trimmed.startsWith('- ')) {
      pdf.setFont('helvetica', 'normal');
      pdf.setFontSize(9);
      pdf.setTextColor(37, 43, 51);
      const bulletText = trimmed.replace(/^[-•]\s*/, '');
      const wrapped = pdf.splitTextToSize(`•  ${bulletText}`, contentWidth - 15);
      pdf.text(wrapped, margin + 10, cursorY);
      cursorY += wrapped.length * 12 + 4;
    } else {
      pdf.setFont('helvetica', 'normal');
      pdf.setFontSize(9);
      pdf.setTextColor(37, 43, 51);
      const wrapped = pdf.splitTextToSize(trimmed, contentWidth);
      pdf.text(wrapped, margin, cursorY);
      cursorY += wrapped.length * 12 + 4;
    }
  }

  // Footer on all pages
  const totalPages = pdf.getNumberOfPages();
  for (let i = 1; i <= totalPages; i++) {
    pdf.setPage(i);
    pdf.setDrawColor(231, 229, 223);
    pdf.line(margin, pageHeight - 35, pageWidth - margin, pageHeight - 35);
    pdf.setFontSize(8);
    pdf.setTextColor(115, 122, 131);
    pdf.text('VA Elevator Intelligence — Demo Document | Confidential', margin, pageHeight - 22);
    pdf.text(`Page ${i} of ${totalPages}`, pageWidth - margin - 50, pageHeight - 22);
  }

  const cleanName = doc.title.replace(/[^a-zA-Z0-9_-]/g, '_');
  pdf.save(`${cleanName}.pdf`);
}
