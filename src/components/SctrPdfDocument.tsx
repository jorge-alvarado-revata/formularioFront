import React from 'react';
import {
  Circle,
  Document,
  DocumentProps,
  G,
  Image,
  Line,
  Page,
  Path,
  StyleSheet,
  Svg,
  Text,
  View,
} from '@react-pdf/renderer';
import {
  BODY_PARTS,
  BodyPartId,
  FUENTE_LESION_OPTIONS,
  INDICACION_MEDICA_OPTIONS,
  LESION_SUFRIDA_OPTIONS,
  SctrFormData,
  TIPO_ACCIDENTE_OPTIONS,
} from '../types/sctr';

interface SctrPdfDocumentProps {
  data: SctrFormData;
}

const SLATE_DARK = '#4B5563';
const SLATE_RULE = '#5A6772';
const BORDER_COLOR = '#64748B';
const TEXT_DARK = '#111827';
const TEXT_MUTED = '#475569';

const styles = StyleSheet.create({
  page: {
    paddingTop: 22,
    paddingBottom: 22,
    paddingHorizontal: 32,
    fontFamily: 'Helvetica',
    fontSize: 8.5,
    color: TEXT_DARK,
    backgroundColor: '#FFFFFF',
  },
  // Encabezado La Positiva EPS
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 4,
  },
  brandWrap: {
    width: 120,
  },
  brandTitle: {
    fontSize: 16,
    fontFamily: 'Helvetica-BoldOblique',
    color: '#4B5563',
    letterSpacing: -0.3,
  },
  brandSub: {
    fontSize: 8.5,
    fontFamily: 'Helvetica-BoldOblique',
    color: '#4B5563',
    textAlign: 'right',
    marginRight: 18,
    marginTop: -2,
  },
  docTitle: {
    fontSize: 12.5,
    fontFamily: 'Helvetica-Bold',
    color: SLATE_RULE,
    letterSpacing: 0.2,
    marginTop: 2,
    marginBottom: 2,
  },
  docSubtitle: {
    fontSize: 8.5,
    fontFamily: 'Helvetica-Bold',
    color: SLATE_RULE,
    marginBottom: 4,
  },
  sectionHeading: {
    fontSize: 8.5,
    fontFamily: 'Helvetica-Bold',
    color: SLATE_RULE,
    marginTop: 6,
    marginBottom: 2,
  },
  topRule: {
    borderTopWidth: 1.5,
    borderTopColor: SLATE_RULE,
    marginBottom: 3,
  },
  thinRule: {
    borderBottomWidth: 0.8,
    borderBottomColor: BORDER_COLOR,
  },
  // Celdas y filas
  row: {
    flexDirection: 'row',
    alignItems: 'stretch',
  },
  fieldBox: {
    borderBottomWidth: 0.8,
    borderBottomColor: BORDER_COLOR,
    paddingVertical: 2,
    paddingHorizontal: 3,
    minHeight: 15,
    justifyContent: 'center',
  },
  fieldValue: {
    fontSize: 8.5,
    color: '#000000',
  },
  fieldLabel: {
    fontSize: 6,
    color: TEXT_MUTED,
    marginTop: 1.5,
    marginBottom: 3,
    textTransform: 'uppercase',
  },
  // Checkboxes oficiales
  checkRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 2,
    paddingHorizontal: 4,
    borderBottomWidth: 0.7,
    borderBottomColor: '#CBD5E1',
  },
  checkLabel: {
    fontSize: 7.2,
    color: TEXT_DARK,
  },
  checkboxSquare: {
    width: 11,
    height: 11,
    borderWidth: 1.1,
    borderColor: '#1E293B',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFFFFF',
  },
  checkboxX: {
    fontSize: 8,
    fontFamily: 'Helvetica-Bold',
    color: '#000000',
    lineHeight: 1,
  },
  // Grids 4 columnas
  grid4: {
    borderTopWidth: 1.2,
    borderTopColor: SLATE_RULE,
    borderBottomWidth: 1,
    borderBottomColor: SLATE_RULE,
  },
  gridCell: {
    width: '25%',
    borderRightWidth: 0.7,
    borderRightColor: '#CBD5E1',
  },
  gridCellLast: {
    width: '25%',
  },
  otrosRow: {
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: SLATE_RULE,
    paddingVertical: 2.5,
    paddingHorizontal: 4,
    minHeight: 16,
  },
  otrosLabel: {
    fontSize: 7.2,
    color: TEXT_DARK,
    marginRight: 6,
  },
  // Diagrama Anatómico (Sección 5)
  bodySectionWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 4,
  },
  bodyLabelColLeft: {
    width: 78,
    height: 176,
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    paddingRight: 2,
  },
  bodyLabelColRight: {
    width: 96,
    height: 176,
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    paddingLeft: 2,
  },
  bodyLabelPill: {
    paddingHorizontal: 5,
    paddingVertical: 1,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: 'transparent',
  },
  bodyLabelPillActive: {
    borderColor: '#DC2626',
    backgroundColor: '#FEF2F2',
  },
  bodyLabelText: {
    fontSize: 6.8,
    color: TEXT_DARK,
  },
  bodyLabelTextActive: {
    fontFamily: 'Helvetica-Bold',
    color: '#B91C1C',
  },
  // Página 2 y 4
  narrativeBox: {
    borderTopWidth: 1.5,
    borderTopColor: SLATE_RULE,
    borderWidth: 0.9,
    borderColor: BORDER_COLOR,
    minHeight: 82,
    padding: 6,
    marginBottom: 8,
  },
  narrativeText: {
    fontSize: 8.5,
    lineHeight: 1.35,
    color: '#000000',
  },
  legalRow: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 14,
  },
  legalCol: {
    flex: 1,
    fontSize: 7.5,
    lineHeight: 1.32,
    color: TEXT_MUTED,
    textAlign: 'justify',
  },
  signatureWrap: {
    alignItems: 'center',
    marginBottom: 14,
  },
  signatureBox: {
    width: 170,
    height: 44,
    borderBottomWidth: 1,
    borderBottomColor: SLATE_RULE,
    alignItems: 'center',
    justifyContent: 'center',
    paddingBottom: 2,
  },
  signatureImg: {
    maxWidth: 162,
    maxHeight: 40,
    objectFit: 'contain',
  },
  signatureText: {
    fontSize: 8,
    fontFamily: 'Helvetica-Bold',
    color: '#000000',
    textAlign: 'center',
  },
  signatureCaption: {
    fontSize: 7.2,
    color: TEXT_MUTED,
    marginTop: 3,
  },
  // Pie de página
  footerWrap: {
    position: 'absolute',
    bottom: 18,
    left: 32,
    right: 32,
  },
  copyLabel: {
    fontSize: 8,
    color: TEXT_MUTED,
    textAlign: 'right',
    marginBottom: 3,
  },
  footerDivider: {
    borderTopWidth: 1.2,
    borderTopColor: SLATE_RULE,
    marginBottom: 4,
  },
  footerTextBold: {
    fontSize: 6.8,
    fontFamily: 'Helvetica-Bold',
    color: SLATE_DARK,
  },
  footerText: {
    fontSize: 6.8,
    color: TEXT_MUTED,
    marginTop: 1,
  },
  pageNumberRight: {
    position: 'absolute',
    right: 10,
    top: '50%',
    fontSize: 8,
    color: TEXT_MUTED,
  },
});

const CheckSquare: React.FC<{ checked: boolean }> = ({ checked }) => (
  <View style={styles.checkboxSquare}>
    {checked ? <Text style={styles.checkboxX}>X</Text> : null}
  </View>
);

const PageFooter: React.FC<{ copyName: 'Copia Paciente' | 'Copia Clínica'; pageNum: string }> = ({
  copyName,
  pageNum,
}) => (
  <>
    <Text style={styles.pageNumberRight}>{pageNum}</Text>
    <View style={styles.footerWrap} fixed>
      <Text style={styles.copyLabel}>{copyName}</Text>
      <View style={styles.footerDivider} />
      <Text style={styles.footerTextBold}>La Positiva S.A. Entidad Prestadora de Salud</Text>
      <Text style={styles.footerText}>
        Calle Francisco Masías N° 370, San Isidro, Lima - Perú  RUC: 20601978572  Telf: (511) 223-9600  www.lapositiva.com.pe
      </Text>
    </View>
  </>
);

const BodyDiagramPdf: React.FC<{ selected: BodyPartId[] }> = ({ selected }) => {
  const leftParts = BODY_PARTS.filter((p) => p.side === 'left');
  const rightParts = BODY_PARTS.filter((p) => p.side === 'right');

  return (
    <View style={styles.bodySectionWrap}>
      {/* Etiquetas Izquierdas */}
      <View style={styles.bodyLabelColLeft}>
        {leftParts.map((part) => {
          const active = selected.includes(part.id);
          return (
            <View
              key={part.id}
              style={active ? [styles.bodyLabelPill, styles.bodyLabelPillActive] : styles.bodyLabelPill}
            >
              <Text
                style={active ? [styles.bodyLabelText, styles.bodyLabelTextActive] : styles.bodyLabelText}
              >
                {part.label}
              </Text>
            </View>
          );
        })}
      </View>

      {/* Siluetas Anatómicas SVG */}
      <Svg width="190" height="176" viewBox="0 0 360 320">
        {/* Líneas guías hacia izquierda */}
        {leftParts.map((part, idx) => {
          const ly = 14 + idx * 29;
          const tx = (part.svgTargetX / 100) * 360;
          const ty = (part.svgTargetY / 100) * 320;
          return (
            <Line
              key={`ll-${part.id}`}
              x1="4"
              y1={ly}
              x2={tx}
              y2={ty}
              stroke="#94A3B8"
              strokeWidth="1"
            />
          );
        })}

        {/* Líneas guías hacia derecha */}
        {rightParts.map((part, idx) => {
          const ly = 14 + idx * 29;
          const tx = (part.svgTargetX / 100) * 360;
          const ty = (part.svgTargetY / 100) * 320;
          return (
            <Line
              key={`rl-${part.id}`}
              x1="356"
              y1={ly}
              x2={tx}
              y2={ty}
              stroke="#94A3B8"
              strokeWidth="1"
            />
          );
        })}

        {/* Silueta Frontal */}
        <G stroke="#475569" strokeWidth="1.5" fill="#FFFFFF">
          <Path d="M105 28 A13 16 0 1 0 105 60 A13 16 0 1 0 105 28 Z" />
          <Path d="M99 59 L99 67 L111 67 L111 59" />
          <Path d="M99 67 L77 74 L68 118 L61 154 L57 168 L63 170 L68 156 L76 122 L83 90 L85 138 L82 162 L128 162 L125 138 L127 90 L134 122 L142 156 L147 170 L153 168 L149 154 L142 118 L133 74 L111 67 Z" />
          <Path d="M82 162 L83 173 L105 180 L127 173 L128 162 Z" fill="#F1F5F9" />
          <Path d="M83 173 L86 225 L90 282 L85 296 L97 297 L100 282 L104 222 L105 180" />
          <Path d="M127 173 L124 225 L120 282 L125 296 L113 297 L110 282 L106 222 L105 180" />
        </G>

        {/* Silueta Posterior */}
        <G stroke="#475569" strokeWidth="1.5" fill="#FFFFFF">
          <Path d="M255 28 A13 16 0 1 0 255 60 A13 16 0 1 0 255 28 Z" />
          <Path d="M243 42 Q255 26 267 42" fill="#E2E8F0" />
          <Path d="M249 59 L249 67 L261 67 L261 59" />
          <Path d="M249 67 L227 74 L218 118 L211 154 L207 168 L213 170 L218 156 L226 122 L233 90 L235 138 L232 162 L278 162 L275 138 L277 90 L284 122 L292 156 L297 170 L303 168 L299 154 L292 118 L283 74 L261 67 Z" />
          <Line x1="255" y1="72" x2="255" y2="152" stroke="#94A3B8" strokeWidth="1" />
          <Path d="M232 162 L233 174 L255 178 L277 174 L278 162 Z" fill="#F1F5F9" />
          <Path d="M233 174 L236 225 L240 282 L236 296 L247 297 L250 282 L254 222 L255 178" />
          <Path d="M277 174 L274 225 L270 282 L274 296 L263 297 L260 282 L256 222 L255 178" />
        </G>

        {/* Marcadores Rojos en Zonas Seleccionadas */}
        {BODY_PARTS.filter((p) => selected.includes(p.id)).map((part) => {
          const cx =
            part.side === 'left'
              ? (part.svgTargetX / 100) * 360 + 10
              : (part.svgTargetX / 100) * 360 - 10;
          const cy = (part.svgTargetY / 100) * 320;
          return (
            <G key={`mark-${part.id}`}>
              <Circle cx={cx} cy={cy} r="9" stroke="#DC2626" strokeWidth="2.2" fill="none" />
              <Circle cx={cx} cy={cy} r="2.5" fill="#DC2626" />
            </G>
          );
        })}
      </Svg>

      {/* Etiquetas Derechas */}
      <View style={styles.bodyLabelColRight}>
        {rightParts.map((part) => {
          const active = selected.includes(part.id);
          return (
            <View
              key={part.id}
              style={active ? [styles.bodyLabelPill, styles.bodyLabelPillActive] : styles.bodyLabelPill}
            >
              <Text
                style={active ? [styles.bodyLabelText, styles.bodyLabelTextActive] : styles.bodyLabelText}
              >
                {part.label}
              </Text>
            </View>
          );
        })}
      </View>
    </View>
  );
};

const FrontSheetPage: React.FC<{
  data: SctrFormData;
  copyName: 'Copia Paciente' | 'Copia Clínica';
  pageNum: string;
}> = ({ data, copyName, pageNum }) => {
  const docDisplay =
    data.tipoDocumento === 'DNI'
      ? data.numeroDocumento
      : data.numeroDocumento
        ? `${data.tipoDocumento}: ${data.numeroDocumento}`
        : '';

  const tipoRows = [
    TIPO_ACCIDENTE_OPTIONS.slice(0, 4),
    TIPO_ACCIDENTE_OPTIONS.slice(4, 8),
    TIPO_ACCIDENTE_OPTIONS.slice(8, 12),
  ];

  const fuenteRows = [
    FUENTE_LESION_OPTIONS.slice(0, 4),
    FUENTE_LESION_OPTIONS.slice(4, 8),
  ];

  return (
    <Page size="A4" style={styles.page}>
      {/* Cabecera Oficial */}
      <View style={styles.headerRow}>
        <View style={styles.brandWrap}>
          <Text style={styles.brandTitle}>La Positiva</Text>
          <Text style={styles.brandSub}>EPS</Text>
          <Svg width="108" height="8" viewBox="0 0 108 8">
            <Path d="M2 2 Q54 9 106 2" stroke="#EA580C" strokeWidth="2.2" fill="none" />
          </Svg>
        </View>
        <Text style={{ fontSize: 7, color: TEXT_MUTED }}>{copyName}</Text>
      </View>

      <Text style={styles.docTitle}>SOLICITUD DE ATENCIÓN MÉDICA SCTR</Text>
      <Text style={styles.docSubtitle}>PARA SER LLENADO POR LA EMPRESA (campos obligatorios)</Text>

      <View style={styles.topRule} />

      {/* Primera Atención / Continuación */}
      <View style={[styles.row, styles.thinRule, { paddingVertical: 3, alignItems: 'center' }]}>
        <View style={[styles.row, { width: '36%', alignItems: 'center', justifyContent: 'space-between', paddingRight: 10 }]}>
          <Text style={styles.checkLabel}>PRIMERA ATENCIÓN</Text>
          <CheckSquare checked={data.tipoSolicitud === 'primera'} />
        </View>
        <View style={{ width: 1, height: 11, backgroundColor: '#CBD5E1', marginRight: 10 }} />
        <View style={[styles.row, { width: '58%', alignItems: 'center', justifyContent: 'space-between' }]}>
          <Text style={styles.checkLabel}>CONTINUACIÓN DE TRATAMIENTO</Text>
          <CheckSquare checked={data.tipoSolicitud === 'continuacion'} />
        </View>
      </View>

      {/* Empresa */}
      <View style={styles.fieldBox}>
        <Text style={styles.fieldValue}>{data.empresa || ' '}</Text>
      </View>
      <Text style={styles.fieldLabel}>EMPRESA</Text>

      {/* RUC / Correo / Teléfono */}
      <View style={[styles.row, { gap: 8 }]}>
        <View style={{ width: '28%' }}>
          <View style={styles.fieldBox}>
            <Text style={styles.fieldValue}>{data.ruc || ' '}</Text>
          </View>
          <Text style={styles.fieldLabel}>RUC</Text>
        </View>
        <View style={{ width: '42%' }}>
          <View style={styles.fieldBox}>
            <Text style={styles.fieldValue}>{data.correo || ' '}</Text>
          </View>
          <Text style={styles.fieldLabel}>CORREO ELECTRÓNICO</Text>
        </View>
        <View style={{ width: '30%' }}>
          <View style={styles.fieldBox}>
            <Text style={styles.fieldValue}>{data.telefono || ' '}</Text>
          </View>
          <Text style={styles.fieldLabel}>TELÉFONO</Text>
        </View>
      </View>

      {/* 1. DATOS DEL PACIENTE */}
      <Text style={styles.sectionHeading}>1. DATOS DEL PACIENTE</Text>
      <View style={styles.topRule} />

      <View style={[styles.row, { gap: 8 }]}>
        <View style={{ width: '78%' }}>
          <View style={styles.fieldBox}>
            <Text style={styles.fieldValue}>{data.nombresApellidos || ' '}</Text>
          </View>
          <Text style={styles.fieldLabel}>NOMBRES Y APELLIDOS</Text>
        </View>
        <View style={{ width: '22%' }}>
          <View style={[styles.fieldBox, { flexDirection: 'row', justifyContent: 'space-around' }]}>
            <Text style={styles.fieldValue}>{data.fechaNacimientoDia || '  '}</Text>
            <Text style={styles.fieldValue}>/</Text>
            <Text style={styles.fieldValue}>{data.fechaNacimientoMes || '  '}</Text>
            <Text style={styles.fieldValue}>/</Text>
            <Text style={styles.fieldValue}>{data.fechaNacimientoAnio || '    '}</Text>
          </View>
          <Text style={styles.fieldLabel}>FECHA DE NACIMIENTO</Text>
        </View>
      </View>

      <View style={[styles.row, { gap: 8 }]}>
        <View style={{ width: '40%' }}>
          <View style={[styles.fieldBox, { flexDirection: 'row', justifyContent: 'flex-start', gap: 6 }]}>
            <Text style={{ fontSize: 7.5, color: TEXT_MUTED }}>DNI</Text>
            <Text style={styles.fieldValue}>{docDisplay || ' '}</Text>
          </View>
          <Text style={styles.fieldLabel}>TIPO DE DOCUMENTO N°</Text>
        </View>
        <View style={{ width: '12%' }}>
          <View style={[styles.fieldBox, { flexDirection: 'row', alignItems: 'center', gap: 4 }]}>
            <Text style={{ fontSize: 7, fontFamily: 'Helvetica-Bold' }}>M</Text>
            <CheckSquare checked={data.sexo === 'M'} />
            <Text style={{ fontSize: 7, fontFamily: 'Helvetica-Bold', marginLeft: 2 }}>F</Text>
            <CheckSquare checked={data.sexo === 'F'} />
          </View>
          <Text style={styles.fieldLabel}>SEXO</Text>
        </View>
        <View style={{ width: '12%' }}>
          <View style={styles.fieldBox}>
            <Text style={styles.fieldValue}>{data.edad || ' '}</Text>
          </View>
          <Text style={styles.fieldLabel}>EDAD</Text>
        </View>
        <View style={{ width: '36%' }}>
          <View style={styles.fieldBox}>
            <Text style={styles.fieldValue}>{data.cargoPuesto || ' '}</Text>
          </View>
          <Text style={styles.fieldLabel}>CARGO O PUESTO DE TRABAJO DEL PACIENTE</Text>
        </View>
      </View>

      {/* 2. DETALLE DEL ACCIDENTE */}
      <Text style={styles.sectionHeading}>2. DETALLE DEL ACCIDENTE O DE LA ENFERMEDAD PROFESIONAL</Text>
      <View style={styles.topRule} />

      <View style={[styles.row, { gap: 8, alignItems: 'flex-start' }]}>
        <View style={{ width: '36%' }}>
          <View style={styles.fieldBox}>
            <Text style={styles.fieldValue}>{data.lugarOcurrencia || ' '}</Text>
          </View>
          <Text style={styles.fieldLabel}>LUGAR DE OCURRENCIA</Text>
        </View>
        <View style={{ width: '32%', paddingTop: 2 }}>
          <View style={[styles.row, { alignItems: 'center', justifyContent: 'space-between', borderBottomWidth: 0.8, borderBottomColor: BORDER_COLOR, paddingBottom: 2 }]}>
            <Text style={styles.checkLabel}>FUERA DE LAS INSTALACIONES</Text>
            <CheckSquare checked={data.ubicacionAccidente === 'fuera'} />
          </View>
        </View>
        <View style={{ width: '32%', paddingTop: 2 }}>
          <View style={[styles.row, { alignItems: 'center', justifyContent: 'space-between', borderBottomWidth: 0.8, borderBottomColor: BORDER_COLOR, paddingBottom: 2 }]}>
            <Text style={styles.checkLabel}>DENTRO LAS INSTALACIONES</Text>
            <CheckSquare checked={data.ubicacionAccidente === 'dentro'} />
          </View>
        </View>
      </View>

      <View style={[styles.row, { gap: 8 }]}>
        <View style={{ width: '22%' }}>
          <View style={[styles.fieldBox, { flexDirection: 'row', justifyContent: 'space-around' }]}>
            <Text style={styles.fieldValue}>{data.fechaAccidenteDia || '  '}</Text>
            <Text style={styles.fieldValue}>/</Text>
            <Text style={styles.fieldValue}>{data.fechaAccidenteMes || '  '}</Text>
            <Text style={styles.fieldValue}>/</Text>
            <Text style={styles.fieldValue}>{data.fechaAccidenteAnio || '    '}</Text>
          </View>
          <Text style={styles.fieldLabel}>FECHA DE ACCIDENTE</Text>
        </View>
        <View style={{ width: '32%' }}>
          <View style={[styles.fieldBox, { flexDirection: 'row', alignItems: 'center', gap: 4 }]}>
            <Text style={styles.fieldValue}>{data.horaAccidente || '     '}</Text>
            <Text style={{ fontSize: 7, marginLeft: 4 }}>AM</Text>
            <CheckSquare checked={data.periodoHora === 'AM'} />
            <Text style={{ fontSize: 7, marginLeft: 4 }}>PM</Text>
            <CheckSquare checked={data.periodoHora === 'PM'} />
          </View>
          <Text style={styles.fieldLabel}>HORA DE ACCIDENTE</Text>
        </View>
        <View style={{ width: '24%' }}>
          <View style={[styles.fieldBox, { flexDirection: 'row', alignItems: 'center', gap: 5 }]}>
            <Text style={{ fontSize: 7 }}>SÍ</Text>
            <CheckSquare checked={data.enLaborHabitual === 'si'} />
            <Text style={{ fontSize: 7, marginLeft: 6 }}>NO</Text>
            <CheckSquare checked={data.enLaborHabitual === 'no'} />
          </View>
          <Text style={styles.fieldLabel}>EN LA LABOR HABITUAL</Text>
        </View>
        <View style={{ width: '22%', paddingTop: 2 }}>
          <View style={[styles.row, { alignItems: 'center', justifyContent: 'space-between', borderBottomWidth: 0.8, borderBottomColor: BORDER_COLOR, paddingBottom: 2 }]}>
            <Text style={styles.checkLabel}>HORAS EXTRAS</Text>
            <CheckSquare checked={data.horasExtras} />
          </View>
        </View>
      </View>

      {/* 3. TIPO DE ACCIDENTE */}
      <Text style={styles.sectionHeading}>3. TIPO DE ACCIDENTE</Text>
      <View style={styles.grid4}>
        {tipoRows.map((rowItems, rIdx) => (
          <View key={`tipo-row-${rIdx}`} style={styles.row}>
            {rowItems.map((item, cIdx) => (
              <View
                key={item.id}
                style={cIdx === 3 ? styles.gridCellLast : styles.gridCell}
              >
                <View style={styles.checkRow}>
                  <Text style={styles.checkLabel}>{item.label.toUpperCase()}</Text>
                  <CheckSquare checked={data.tiposAccidente.includes(item.id)} />
                </View>
              </View>
            ))}
          </View>
        ))}
        <View style={styles.otrosRow}>
          <Text style={styles.otrosLabel}>OTROS:</Text>
          <Text style={styles.fieldValue}>{data.tipoAccidenteOtros}</Text>
        </View>
      </View>

      {/* 4. FUENTE O CAUSA DE LA LESIÓN */}
      <Text style={styles.sectionHeading}>4. FUENTE O CAUSA DE LA LESIÓN</Text>
      <View style={styles.grid4}>
        {fuenteRows.map((rowItems, rIdx) => (
          <View key={`fuente-row-${rIdx}`} style={styles.row}>
            {rowItems.map((item, cIdx) => (
              <View
                key={item.id}
                style={cIdx === 3 ? styles.gridCellLast : styles.gridCell}
              >
                <View style={styles.checkRow}>
                  <Text style={styles.checkLabel}>{item.label.toUpperCase()}</Text>
                  <CheckSquare checked={data.fuentesLesion.includes(item.id)} />
                </View>
              </View>
            ))}
          </View>
        ))}
        <View style={styles.otrosRow}>
          <Text style={styles.otrosLabel}>OTROS:</Text>
          <Text style={styles.fieldValue}>{data.fuenteLesionOtros}</Text>
        </View>
      </View>

      {/* 5. PARTES DEL CUERPO AFECTADAS */}
      <Text style={styles.sectionHeading}>5. PARTES DEL CUERPO AFECTADAS (marcar con un círculo)</Text>
      <View style={styles.topRule} />
      <BodyDiagramPdf selected={data.partesCuerpo} />

      {/* 6. LESIÓN O DAÑO SUFRIDO */}
      <Text style={styles.sectionHeading}>6. LESIÓN O DAÑO SUFRIDO</Text>
      <View style={styles.grid4}>
        <View style={styles.row}>
          {LESION_SUFRIDA_OPTIONS.slice(0, 4).map((item, cIdx) => (
            <View key={item.id} style={cIdx === 3 ? styles.gridCellLast : styles.gridCell}>
              <View style={styles.checkRow}>
                <Text style={styles.checkLabel}>{item.label.toUpperCase()}</Text>
                <CheckSquare checked={data.lesionesSufridas.includes(item.id)} />
              </View>
            </View>
          ))}
        </View>
        <View style={styles.row}>
          {LESION_SUFRIDA_OPTIONS.slice(4, 8).map((item, cIdx) => (
            <View key={item.id} style={cIdx === 3 ? styles.gridCellLast : styles.gridCell}>
              <View style={styles.checkRow}>
                <Text style={styles.checkLabel}>{item.label.toUpperCase()}</Text>
                <CheckSquare checked={data.lesionesSufridas.includes(item.id)} />
              </View>
            </View>
          ))}
        </View>
        <View style={styles.row}>
          {LESION_SUFRIDA_OPTIONS.slice(8, 10).map((item) => (
            <View key={item.id} style={styles.gridCell}>
              <View style={styles.checkRow}>
                <Text style={styles.checkLabel}>{item.label.toUpperCase()}</Text>
                <CheckSquare checked={data.lesionesSufridas.includes(item.id)} />
              </View>
            </View>
          ))}
          <View style={{ width: '50%', flexDirection: 'row', alignItems: 'center', paddingHorizontal: 4 }}>
            <Text style={styles.otrosLabel}>OTROS:</Text>
            <Text style={styles.fieldValue}>{data.lesionSufridaOtros}</Text>
          </View>
        </View>
      </View>

      <PageFooter copyName={copyName} pageNum={pageNum} />
    </Page>
  );
};

const BackSheetPage: React.FC<{
  data: SctrFormData;
  copyName: 'Copia Paciente' | 'Copia Clínica';
  pageNum: string;
}> = ({ data, copyName, pageNum }) => {
  const showMed = data.incluirSeccionMedica;

  return (
    <Page size="A4" style={styles.page}>
      {/* 7. DESCRIBIR CÓMO OCURRIÓ EL ACCIDENTE */}
      <Text style={[styles.sectionHeading, { marginTop: 0 }]}>
        7. DESCRIBIR CÓMO OCURRIÓ EL ACCIDENTE
      </Text>
      <View style={styles.narrativeBox}>
        <Text style={styles.narrativeText}>{data.descripcionAccidente || ' '}</Text>
      </View>

      {/* Declaración Jurada */}
      <View style={styles.legalRow}>
        <Text style={styles.legalCol}>
          Declaro bajo juramento que todas las respuestas e información que he proporcionado en la presente declaración son verdaderas y exactas. Asimismo certificamos que el trabajador para el cual se solicita la
        </Text>
        <Text style={styles.legalCol}>
          atención médica pertenece a nuestra empresa y tiene derecho a las atenciones del Seguro Complementario de Trabajo de Riesgo para Prestaciones de Salud que hemos contratado con La Positiva S.A Entidad Prestadora de Salud.
        </Text>
      </View>

      {/* Firma y Sello de la Empresa */}
      <View style={styles.signatureWrap}>
        <View style={styles.signatureBox}>
          {data.firmaEmpresaImagen ? (
            <Image src={data.firmaEmpresaImagen} style={styles.signatureImg} />
          ) : (
            <Text style={styles.signatureText}>{data.firmaEmpresaTexto || ' '}</Text>
          )}
        </View>
        <Text style={styles.signatureCaption}>Firma y Sello de la Empresa</Text>
      </View>

      {/* PARA SER LLENADO POR EL MÉDICO TRATANTE */}
      <Text style={styles.docSubtitle}>PARA SER LLENADO POR EL MÉDICO TRATANTE (campos obligatorios)</Text>
      <View style={styles.topRule} />

      <View style={[styles.row, { gap: 8 }]}>
        <View style={{ width: '78%' }}>
          <View style={styles.fieldBox}>
            <Text style={styles.fieldValue}>
              {showMed ? data.establecimientoSalud || ' ' : ' '}
            </Text>
          </View>
          <Text style={styles.fieldLabel}>NOMBRE DEL ESTABLECIMIENTO DE SALUD</Text>
        </View>
        <View style={{ width: '22%' }}>
          <View style={[styles.fieldBox, { flexDirection: 'row', justifyContent: 'space-around' }]}>
            <Text style={styles.fieldValue}>{showMed ? data.fechaAtencionDia || '  ' : '  '}</Text>
            <Text style={styles.fieldValue}>/</Text>
            <Text style={styles.fieldValue}>{showMed ? data.fechaAtencionMes || '  ' : '  '}</Text>
            <Text style={styles.fieldValue}>/</Text>
            <Text style={styles.fieldValue}>{showMed ? data.fechaAtencionAnio || '    ' : '    '}</Text>
          </View>
          <Text style={styles.fieldLabel}>FECHA DE LA ATENCIÓN</Text>
        </View>
      </View>

      <View style={[styles.row, { gap: 8 }]}>
        <View style={{ width: '82%' }}>
          <View style={styles.fieldBox}>
            <Text style={styles.fieldValue}>{showMed ? data.nombreMedico || ' ' : ' '}</Text>
          </View>
          <Text style={styles.fieldLabel}>NOMBRE DEL MÉDICO TRATANTE</Text>
        </View>
        <View style={{ width: '18%' }}>
          <View style={styles.fieldBox}>
            <Text style={styles.fieldValue}>{showMed ? data.cmp || ' ' : ' '}</Text>
          </View>
          <Text style={styles.fieldLabel}>CMP</Text>
        </View>
      </View>

      {/* Diagnóstico y CIE 10 */}
      <View style={[styles.row, { marginTop: 4, marginBottom: 2 }]}>
        <Text style={{ width: '82%', textAlign: 'center', fontSize: 8.5, color: TEXT_MUTED }}>
          Diagnóstico
        </Text>
        <Text style={{ width: '18%', textAlign: 'center', fontSize: 8.5, color: TEXT_MUTED }}>
          CIE 10
        </Text>
      </View>

      <View style={{ borderTopWidth: 0.8, borderTopColor: BORDER_COLOR }}>
        <View style={[styles.row, styles.thinRule, { minHeight: 16, alignItems: 'center' }]}>
          <View style={[styles.row, { width: '41%', paddingHorizontal: 4, borderRightWidth: 0.7, borderRightColor: '#CBD5E1' }]}>
            <Text style={{ fontSize: 8, color: TEXT_MUTED, marginRight: 4 }}>1.</Text>
            <Text style={styles.fieldValue}>{showMed ? data.diagnostico1 : ''}</Text>
          </View>
          <View style={[styles.row, { width: '41%', paddingHorizontal: 4, borderRightWidth: 0.7, borderRightColor: '#CBD5E1' }]}>
            <Text style={{ fontSize: 8, color: TEXT_MUTED, marginRight: 4 }}>3.</Text>
            <Text style={styles.fieldValue}>{showMed ? data.diagnostico3 : ''}</Text>
          </View>
          <View style={{ width: '18%', paddingHorizontal: 4, alignItems: 'center' }}>
            <Text style={styles.fieldValue}>{showMed ? data.cie10_1 : ''}</Text>
          </View>
        </View>

        <View style={[styles.row, styles.thinRule, { minHeight: 16, alignItems: 'center' }]}>
          <View style={[styles.row, { width: '41%', paddingHorizontal: 4, borderRightWidth: 0.7, borderRightColor: '#CBD5E1' }]}>
            <Text style={{ fontSize: 8, color: TEXT_MUTED, marginRight: 4 }}>2.</Text>
            <Text style={styles.fieldValue}>{showMed ? data.diagnostico2 : ''}</Text>
          </View>
          <View style={[styles.row, { width: '41%', paddingHorizontal: 4, borderRightWidth: 0.7, borderRightColor: '#CBD5E1' }]}>
            <Text style={{ fontSize: 8, color: TEXT_MUTED, marginRight: 4 }}>4.</Text>
            <Text style={styles.fieldValue}>{showMed ? data.diagnostico4 : ''}</Text>
          </View>
          <View style={{ width: '18%', paddingHorizontal: 4, alignItems: 'center' }}>
            <Text style={styles.fieldValue}>{showMed ? data.cie10_2 : ''}</Text>
          </View>
        </View>
      </View>

      {/* INDICACIÓN MÉDICA Y/O PROCEDIMIENTO REALIZADO */}
      <Text style={[styles.sectionHeading, { marginTop: 10 }]}>
        INDICACIÓN MÉDICA Y/O PROCEDIMIENTO REALIZADO
      </Text>
      <View style={styles.grid4}>
        <View style={styles.row}>
          {INDICACION_MEDICA_OPTIONS.slice(0, 4).map((item, cIdx) => (
            <View key={item.id} style={cIdx === 3 ? styles.gridCellLast : styles.gridCell}>
              <View style={styles.checkRow}>
                <Text style={styles.checkLabel}>{item.label.toUpperCase()}</Text>
                <CheckSquare
                  checked={showMed && data.indicacionesMedicas.includes(item.id)}
                />
              </View>
            </View>
          ))}
        </View>
        <View style={styles.row}>
          {INDICACION_MEDICA_OPTIONS.slice(4, 7).map((item) => (
            <View key={item.id} style={styles.gridCell}>
              <View style={styles.checkRow}>
                <Text style={styles.checkLabel}>{item.label.toUpperCase()}</Text>
                <CheckSquare
                  checked={showMed && data.indicacionesMedicas.includes(item.id)}
                />
              </View>
            </View>
          ))}
          <View style={styles.gridCellLast} />
        </View>
      </View>

      <Text style={{ fontSize: 7.5, color: TEXT_MUTED, marginTop: 8, lineHeight: 1.35 }}>
        Quien firma y suscribe certifica la autenticidad de los datos del presente formulario en general y, especialmente, en los siguientes tópicos: veracidad del diagnóstico/correspondencia entre el diagnóstico y prescripción.
      </Text>

      {/* Firma y Sello del Médico Tratante */}
      <View style={[styles.signatureWrap, { marginTop: 22 }]}>
        <View style={styles.signatureBox}>
          {showMed && data.firmaMedicoImagen ? (
            <Image src={data.firmaMedicoImagen} style={styles.signatureImg} />
          ) : (
            <Text style={styles.signatureText}>
              {showMed ? data.firmaMedicoTexto || ' ' : ' '}
            </Text>
          )}
        </View>
        <Text style={styles.signatureCaption}>Firma y Sello del Médico Tratante</Text>
      </View>

      <PageFooter copyName={copyName} pageNum={pageNum} />
    </Page>
  );
};

export function buildSctrPdfDocument(
  data: SctrFormData
): React.ReactElement<DocumentProps> {
  return (
    <Document
      title={`Solicitud SCTR - ${data.nombresApellidos || 'La Positiva EPS'}`}
      author={data.empresa || 'Empresa Empleadora'}
      subject="Solicitud de Atención Médica SCTR - La Positiva EPS"
    >
      <FrontSheetPage data={data} copyName="Copia Paciente" pageNum="1/4" />
      <BackSheetPage data={data} copyName="Copia Paciente" pageNum="2/4" />
      <FrontSheetPage data={data} copyName="Copia Clínica" pageNum="3/4" />
      <BackSheetPage data={data} copyName="Copia Clínica" pageNum="4/4" />
    </Document>
  );
}

export const SctrPdfDocument: React.FC<SctrPdfDocumentProps> = ({ data }) =>
  buildSctrPdfDocument(data);
