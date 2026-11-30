import { Document, Packer, Paragraph, TextRun, HeadingLevel, AlignmentType, Table, TableRow, TableCell, WidthType, BorderStyle } from 'docx';
import { saveAs } from 'file-saver';
import { GeneratedDocument } from '../types';

export async function exportDocumentToWord(doc: GeneratedDocument) {
  const paragraphs: (Paragraph | Table)[] = [];

  // Header Title
  paragraphs.push(
    new Paragraph({
      alignment: AlignmentType.CENTER,
      spacing: { after: 120 },
      children: [
        new TextRun({
          text: 'VA ELEVATOR INTELLIGENCE',
          bold: true,
          size: 28,
          color: '263C50',
          font: 'Arial',
        }),
      ],
    }),
    new Paragraph({
      alignment: AlignmentType.CENTER,
      spacing: { after: 400 },
      children: [
        new TextRun({
          text: 'Enterprise Knowledge & Document Systems | Commonwealth of Virginia',
          italics: true,
          size: 18,
          color: '647F91',
          font: 'Arial',
        }),
      ],
    })
  );

  // Document Title
  paragraphs.push(
    new Paragraph({
      heading: HeadingLevel.HEADING_1,
      spacing: { before: 200, after: 200 },
      children: [
        new TextRun({
          text: doc.title,
          bold: true,
          size: 32,
          color: '263C50',
          font: 'Arial',
        }),
      ],
    })
  );

  // Metadata Table
  const tableRows: TableRow[] = [
    new TableRow({
      children: [
        new TableCell({
          width: { size: 30, type: WidthType.PERCENTAGE },
          children: [new Paragraph({ children: [new TextRun({ text: 'Document Type:', bold: true, size: 18 })] })],
        }),
        new TableCell({
          width: { size: 70, type: WidthType.PERCENTAGE },
          children: [new Paragraph({ children: [new TextRun({ text: doc.type, size: 18 })] })],
        }),
      ],
    }),
    new TableRow({
      children: [
        new TableCell({
          children: [new Paragraph({ children: [new TextRun({ text: 'Client / Account:', bold: true, size: 18 })] })],
        }),
        new TableCell({
          children: [new Paragraph({ children: [new TextRun({ text: doc.customerName || 'N/A', size: 18 })] })],
        }),
      ],
    }),
    new TableRow({
      children: [
        new TableCell({
          children: [new Paragraph({ children: [new TextRun({ text: 'Project / Facility:', bold: true, size: 18 })] })],
        }),
        new TableCell({
          children: [new Paragraph({ children: [new TextRun({ text: doc.projectName || doc.metadata?.location || 'N/A', size: 18 })] })],
        }),
      ],
    }),
    new TableRow({
      children: [
        new TableCell({
          children: [new Paragraph({ children: [new TextRun({ text: 'Date Generated:', bold: true, size: 18 })] })],
        }),
        new TableCell({
          children: [new Paragraph({ children: [new TextRun({ text: doc.createdAt, size: 18 })] })],
        }),
      ],
    }),
    new TableRow({
      children: [
        new TableCell({
          children: [new Paragraph({ children: [new TextRun({ text: 'Template Reference:', bold: true, size: 18 })] })],
        }),
        new TableCell({
          children: [new Paragraph({ children: [new TextRun({ text: doc.templateUsed, size: 18 })] })],
        }),
      ],
    }),
  ];

  const metaTable = new Table({
    width: { size: 100, type: WidthType.PERCENTAGE },
    borders: {
      top: { style: BorderStyle.SINGLE, size: 1, color: 'E7E5DF' },
      bottom: { style: BorderStyle.SINGLE, size: 1, color: 'E7E5DF' },
      left: { style: BorderStyle.NONE },
      right: { style: BorderStyle.NONE },
      insideHorizontal: { style: BorderStyle.DOTTED, size: 1, color: 'E7E5DF' },
      insideVertical: { style: BorderStyle.NONE },
    },
    rows: tableRows,
  });

  paragraphs.push(metaTable);
  paragraphs.push(new Paragraph({ spacing: { after: 300 } }));

  // Content Paragraphs
  const lines = doc.content.split('\n');
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed) {
      paragraphs.push(new Paragraph({ spacing: { after: 120 } }));
      continue;
    }

    if (trimmed.startsWith('# ') || trimmed.match(/^[0-9]\.\s+[A-Z\s]{4,}$/)) {
      paragraphs.push(
        new Paragraph({
          heading: HeadingLevel.HEADING_2,
          spacing: { before: 240, after: 120 },
          children: [
            new TextRun({
              text: trimmed.replace(/^#\s*/, ''),
              bold: true,
              size: 24,
              color: '263C50',
              font: 'Arial',
            }),
          ],
        })
      );
    } else if (trimmed.startsWith('## ') || trimmed.startsWith('### ')) {
      paragraphs.push(
        new Paragraph({
          heading: HeadingLevel.HEADING_3,
          spacing: { before: 180, after: 100 },
          children: [
            new TextRun({
              text: trimmed.replace(/^#+\s*/, ''),
              bold: true,
              size: 20,
              color: '647F91',
              font: 'Arial',
            }),
          ],
        })
      );
    } else if (trimmed.startsWith('• ') || trimmed.startsWith('- ') || trimmed.startsWith('* ')) {
      paragraphs.push(
        new Paragraph({
          bullet: { level: 0 },
          spacing: { after: 80 },
          children: [
            new TextRun({
              text: trimmed.replace(/^[-•*]\s*/, ''),
              size: 20,
              font: 'Arial',
              color: '252B33',
            }),
          ],
        })
      );
    } else {
      paragraphs.push(
        new Paragraph({
          spacing: { after: 140 },
          children: [
            new TextRun({
              text: trimmed,
              size: 20,
              font: 'Arial',
              color: '252B33',
            }),
          ],
        })
      );
    }
  }

  // Footer Disclaimer
  paragraphs.push(
    new Paragraph({
      spacing: { before: 400, after: 100 },
      alignment: AlignmentType.CENTER,
      children: [
        new TextRun({
          text: '--- Generated by VA Elevator Intelligence Knowledge Assistant ---',
          size: 16,
          italics: true,
          color: '737A83',
        }),
      ],
    }),
    new Paragraph({
      alignment: AlignmentType.CENTER,
      children: [
        new TextRun({
          text: 'Confidential & Proprietary to VA Elevator. Sample Demonstration Document.',
          size: 14,
          color: '9DA4AD',
        }),
      ],
    })
  );

  const wordDoc = new Document({
    sections: [
      {
        properties: {},
        children: paragraphs,
      },
    ],
  });

  const blob = await Packer.toBlob(wordDoc);
  const cleanName = doc.title.replace(/[^a-zA-Z0-9_-]/g, '_');
  saveAs(blob, `${cleanName}.docx`);
}
