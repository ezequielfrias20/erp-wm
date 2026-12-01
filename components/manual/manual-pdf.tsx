/* eslint-disable jsx-a11y/alt-text -- Image pertenece a react-pdf; el pie lleva la descripción. */
import { Fragment, type ReactNode } from "react";
import { Document, Page, View, Text, Image, Link, StyleSheet } from "@react-pdf/renderer";
import type { PdfBlock, PdfInline } from "@/lib/manual/pdf/markdown";
import type { PdfSection } from "@/lib/manual/pdf/document";
import { companyInitials, pdfColor, pdfText } from "@/lib/manual/pdf/document";
import type { PdfImage, PdfImages } from "@/lib/manual/pdf/assets";

const CONTENT_WIDTH = 516; // Carta: 612 pt, márgenes de 48 pt.
// renderer 4.5.1 vuelve a multiplicar lineHeight al repaginar nodos fixed.
// Conserva el interlineado nativo de Helvetica; usa márgenes para separar bloques.
const s = StyleSheet.create({
  page: { paddingTop: 48, paddingBottom: 58, paddingHorizontal: 48, fontFamily: "Helvetica", fontSize: 10, color: "#1E293B" },
  cover: { justifyContent: "center" },
  logo: { width: 180, height: 100, objectFit: "contain", objectPosition: "left" },
  initials: { width: 90, height: 90, borderRadius: 12, justifyContent: "center", alignItems: "center", marginBottom: 28 },
  initialsText: { fontSize: 30, color: "#FFFFFF", fontWeight: 700 },
  company: { fontSize: 19, fontWeight: 700, marginTop: 20, marginBottom: 12 },
  coverTitle: { fontSize: 36, fontWeight: 700, marginBottom: 26 },
  date: { fontSize: 11, color: "#64748B" },
  restricted: { fontSize: 10, marginTop: 16, color: "#64748B" },
  sectionTitle: { fontSize: 24, fontWeight: 700, lineHeight: 1.25, paddingBottom: 14, marginBottom: 22, borderBottomWidth: 2 },
  flowTitle: { fontSize: 17, fontWeight: 700, lineHeight: 1.3, marginTop: 14, marginBottom: 7 },
  summary: { fontSize: 10.5, color: "#64748B", marginBottom: 16 },
  heading: { fontSize: 13, fontWeight: 700, marginTop: 13, marginBottom: 6 },
  paragraph: { marginBottom: 8 },
  inlineCode: { fontFamily: "Courier", fontSize: 9, backgroundColor: "#F1F5F9" },
  code: { fontFamily: "Courier", fontSize: 9, backgroundColor: "#F1F5F9", padding: 10, marginBottom: 10 },
  list: { marginBottom: 6 },
  listItem: { flexDirection: "row" },
  marker: { width: 24, paddingRight: 6, textAlign: "right" },
  itemBody: { flex: 1, minWidth: 0 },
  quote: { borderLeftWidth: 3, paddingLeft: 12, paddingTop: 6, paddingBottom: 2, marginVertical: 8, backgroundColor: "#F8FAFC" },
  row: { flexDirection: "row", borderTopWidth: 1, borderLeftWidth: 1, borderColor: "#CBD5E1" },
  cell: { padding: 6, borderRightWidth: 1, borderBottomWidth: 1, borderColor: "#CBD5E1", fontSize: 8.5 },
  tableHeader: { backgroundColor: "#F1F5F9", fontWeight: 700 },
  figure: { marginVertical: 9 },
  caption: { fontSize: 8, color: "#64748B", marginTop: 5 },
  rule: { borderBottomWidth: 0.6, borderBottomColor: "#CBD5E1", marginVertical: 12 },
  footer: { position: "absolute", bottom: 24, left: 48, right: 48, borderTopWidth: 0.6, borderTopColor: "#CBD5E1", paddingTop: 7, flexDirection: "row", justifyContent: "space-between", fontSize: 8, color: "#64748B" },
  footerBrand: { maxWidth: 365 },
  tocSection: { fontSize: 13, fontWeight: 700, marginTop: 14, marginBottom: 5, textDecoration: "none" },
  tocFlow: { fontSize: 10, marginLeft: 14, marginBottom: 4, color: "#334155", textDecoration: "none" },
});

function Inline({ nodes }: { nodes: readonly PdfInline[] }) {
  return nodes.map((node, i) => {
    switch (node.type) {
      case "text": return <Text key={i}>{pdfText(node.value)}</Text>;
      case "code": return <Text key={i} style={s.inlineCode}>{pdfText(node.value)}</Text>;
      case "strong": return <Text key={i} style={{ fontWeight: 700 }}><Inline nodes={node.children} /></Text>;
      case "emphasis": return <Text key={i} style={{ fontStyle: "italic" }}><Inline nodes={node.children} /></Text>;
      case "delete": return <Text key={i} style={{ textDecoration: "line-through" }}><Inline nodes={node.children} /></Text>;
      case "externalLink": return <Text key={i}><Inline nodes={node.children} /><Text style={{ color: "#64748B" }}> ({node.url})</Text></Text>;
    }
  });
}

function Blocks({ blocks, color, images, width = CONTENT_WIDTH, depth = 0 }: {
  blocks: readonly PdfBlock[]; color: string; images: PdfImages; width?: number; depth?: number;
}) {
  function renderBlock(block: PdfBlock, i: number, heading?: ReactNode): ReactNode {
    const keepHeading = (content: ReactNode) => heading ? <View key={i} wrap={false}>{heading}{content}</View> : content;
    switch (block.type) {
      case "paragraph": return keepHeading(<Text key={i} style={s.paragraph}><Inline nodes={block.children} /></Text>);
      case "heading": return <Text key={i} minPresenceAhead={90} style={[s.heading, { color, fontSize: block.depth <= 2 ? 13 : 11 }]}><Inline nodes={block.children} /></Text>;
      case "list": {
        // wrap={false} en elementos simples de primer nivel y en el primero cuando lo precede un
        // título (título + primera línea juntos). En el resto, minPresenceAhead: con wrap={false}
        // seguido de una sublista, react-pdf encimaba las líneas al pie de página.
        const keeps = (item: readonly PdfBlock[], index: number) =>
          (depth === 0 && item.length === 1) || (index === 0 && Boolean(heading));
        return <Fragment key={i}><View style={s.list}>{block.items.map((item, index) => (
        <Fragment key={index}>
          {/* El número y el primer párrafo viajan juntos; la captura puede pasar de página. */}
          <View {...(keeps(item, index) ? { wrap: false } : { minPresenceAhead: 28 })}>
            {index === 0 ? heading : null}
            <View style={s.listItem}>
              <Text style={s.marker}>{block.ordered ? `${block.start + index}.` : "•"}</Text>
              <View style={s.itemBody}><Blocks blocks={item.slice(0, 1)} color={color} images={images} width={width - 24} depth={depth + 1} /></View>
            </View>
          </View>
          {item.length > 1 ? <View style={{ marginLeft: 24 }}>
            <Blocks blocks={item.slice(1)} color={color} images={images} width={width - 24} depth={depth + 1} />
          </View> : null}
        </Fragment>
      ))}</View></Fragment>;
      }
      case "quote": return <View key={i}>
        <View wrap={false}>{heading}<View style={[s.quote, { borderLeftColor: color }]}><Blocks blocks={block.blocks.slice(0, 1)} color={color} images={images} width={width - 15} /></View></View>
        {block.blocks.length > 1 ? <View style={[s.quote, { borderLeftColor: color }]}><Blocks blocks={block.blocks.slice(1)} color={color} images={images} width={width - 15} /></View> : null}
      </View>;
      // Filas como hermanas: evita que un margen del contenedor mueva una tabla entera.
      case "table": return <Fragment key={i}>{block.rows.map((row, rowIndex) => (
        <View key={rowIndex} wrap={false} minPresenceAhead={rowIndex === 0 ? 24 : 0}>
          {rowIndex === 0 ? heading : null}
          <View style={[s.row, { marginTop: rowIndex === 0 ? 8 : 0, marginBottom: rowIndex === block.rows.length - 1 ? 8 : 0 }]} wrap={false}>
            {row.map((cell, column) => <View key={column} style={[s.cell, { width: `${block.widths[column] * 100}%` }, rowIndex === 0 ? s.tableHeader : {}]}>
              <Text style={{ textAlign: block.align[column] ?? "left" }}><Inline nodes={cell} /></Text>
            </View>)}
          </View>
        </View>
      ))}</Fragment>;
      case "image": {
        const image = images[block.src];
        if (!image) return heading ?? null;
        const intrinsicWidth = block.width ?? image.width;
        const intrinsicHeight = block.height ?? image.height;
        const scale = Math.min(width / intrinsicWidth, 510 / intrinsicHeight);
        return <View key={i} wrap={false}>{heading}<View style={s.figure}>
          <Image src={{ data: image.data, format: image.format }} style={{ width: intrinsicWidth * scale, height: intrinsicHeight * scale }} />
          {block.alt ? <Text style={s.caption}>{pdfText(block.alt)}</Text> : null}
        </View></View>;
      }
      case "rule": return keepHeading(<View key={i} style={s.rule} />);
      case "code": return keepHeading(<Text key={i} style={s.code}>{pdfText(block.value)}</Text>);
    }
  }
  const rendered: ReactNode[] = [];
  for (let i = 0; i < blocks.length; i++) {
    const block = blocks[i];
    const next = blocks[i + 1];
    if (block.type === "heading" && next && next.type !== "heading") {
      rendered.push(renderBlock(next, i + 1, renderBlock(block, i)));
      i++;
    } else rendered.push(renderBlock(block, i));
  }
  return rendered;
}

function Footer({ companyName }: { companyName: string }) {
  return <View fixed style={s.footer}>
    <Text style={s.footerBrand}>{companyName} · Manual de usuario</Text>
    <Text render={({ pageNumber, totalPages }) => `Página ${pageNumber} de ${totalPages}`} />
  </View>;
}

export type ManualPDFProps = {
  companyName: string;
  color: string;
  date: string;
  restricted: boolean;
  sections: readonly PdfSection[];
  images: PdfImages;
  logo?: PdfImage;
};

export function ManualPDF({ companyName, color: suppliedColor, date, restricted, sections, images, logo }: ManualPDFProps) {
  const color = pdfColor(suppliedColor);
  return <Document title={`Manual de usuario · ${companyName}`} author={companyName} subject="Manual de usuario" language="es-VE">
    <Page size="LETTER" style={[s.page, s.cover]}>
      {logo ? <Image src={{ data: logo.data, format: logo.format }} style={s.logo} /> : <View style={[s.initials, { backgroundColor: color }]}>
        <Text style={s.initialsText}>{companyInitials(companyName)}</Text>
      </View>}
      <Text style={s.company}>{companyName}</Text>
      <Text style={[s.coverTitle, { color }]}>Manual de usuario</Text>
      <Text style={s.date}>{date}</Text>
      {restricted ? <Text style={s.restricted}>Contenido según tu acceso</Text> : null}
    </Page>
    <Page size="LETTER" style={s.page}>
      <Footer companyName={companyName} />
      <Text style={[s.sectionTitle, { color, borderBottomColor: color }]}>Índice</Text>
      {sections.map((section) => <View key={section.id} wrap={false}>
        <Link src={`#${section.id}`} style={[s.tocSection, { color }]} minPresenceAhead={36}>{section.title}</Link>
        {section.flows.map((flow) => <Link key={flow.id} src={`#${flow.id}`} style={s.tocFlow}>{flow.title}</Link>)}
      </View>)}
    </Page>
    {sections.map((section) => <Page key={section.id} size="LETTER" style={s.page}>
      <Footer companyName={companyName} />
      <Text id={section.id} style={[s.sectionTitle, { color, borderBottomColor: color }]} minPresenceAhead={100}>{section.title}</Text>
      {section.flows.map((flow) => <Fragment key={flow.id}>
        {/* El destino va en el bloque raíz: renderer calcula su coordenada relativa a la página. */}
        <View id={flow.id} wrap={false} minPresenceAhead={60}>
          <Text style={s.flowTitle}>{flow.title}</Text>
          <Text style={s.summary}>{flow.summary}</Text>
        </View>
        <Blocks blocks={flow.blocks} color={color} images={images} />
      </Fragment>)}
    </Page>)}
  </Document>;
}
