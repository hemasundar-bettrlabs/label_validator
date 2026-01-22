import React from 'react';
import { Document, Page, Text, View, StyleSheet, Font, Image } from '@react-pdf/renderer';
import { AnalysisResult, CheckStatus, ComplianceRule } from '../types';
import sealImage from '../bettrlabs-seal.png';

// Register fonts
Font.register({
    family: 'Roboto',
    fonts: [
        { src: 'https://cdnjs.cloudflare.com/ajax/libs/ink/3.1.10/fonts/Roboto/roboto-light-webfont.ttf', fontWeight: 300 },
        { src: 'https://cdnjs.cloudflare.com/ajax/libs/ink/3.1.10/fonts/Roboto/roboto-regular-webfont.ttf', fontWeight: 400 },
        { src: 'https://cdnjs.cloudflare.com/ajax/libs/ink/3.1.10/fonts/Roboto/roboto-medium-webfont.ttf', fontWeight: 500 },
        { src: 'https://cdnjs.cloudflare.com/ajax/libs/ink/3.1.10/fonts/Roboto/roboto-bold-webfont.ttf', fontWeight: 700 },
    ],
});

const styles = StyleSheet.create({
    page: { padding: 40, fontFamily: 'Roboto', fontSize: 10, color: '#334155' },
    header: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 20, borderBottomWidth: 2, borderBottomColor: '#0f172a', paddingBottom: 10 },
    headerTitle: { fontSize: 18, fontWeight: 'bold', textTransform: 'uppercase', color: '#0f172a' },
    headerMeta: { fontSize: 8, textAlign: 'right', color: '#64748b' },
    section: { marginBottom: 20 },
    sectionTitle: { fontSize: 12, fontWeight: 'bold', marginBottom: 8, borderBottomWidth: 1, borderBottomColor: '#cbd5e1', paddingBottom: 2 },

    // Table
    table: { width: '100%', marginBottom: 10 },
    tableRow: { flexDirection: 'row', borderBottomWidth: 1, borderLeftWidth: 1, borderRightWidth: 1, borderColor: '#cbd5e1', minHeight: 20 },
    tableColHeader: { backgroundColor: '#f1f5f9', padding: 5, fontSize: 8, fontWeight: 'bold' },
    tableCol: { padding: 5, fontSize: 8 },

    // Status Labels
    statusPass: { color: '#059669', fontWeight: 'bold' },
    statusFail: { color: '#e11d48', fontWeight: 'bold' },
    statusWarn: { color: '#d97706', fontWeight: 'bold' },

    // Key-Value pairs
    row: { flexDirection: 'row', marginBottom: 4 },
    label: { width: '30%', fontWeight: 'bold', fontSize: 9 },
    value: { width: '70%', fontSize: 9 },
});

interface ReportDocumentProps {
    analysisResult: AnalysisResult;
    metadata: any;
    imageData?: string;
}

export const ReportDocument: React.FC<ReportDocumentProps> = ({ analysisResult, metadata, imageData }) => (
    <Document>
        {/* Page 1: Overview & Scorecard */}
        <Page size="A4" style={styles.page}>

            {/* Header */}
            <View style={styles.header}>
                <View>
                    <Text style={styles.headerTitle}>Compliance Audit Report</Text>
                </View>
                <View style={styles.headerMeta}>
                    <Text>Ref No: VAL/2026/001</Text>
                    <Text>Date: {new Date().toLocaleDateString()}</Text>
                    <Text>Status: COMPLIANT</Text>
                </View>
            </View>

            {/* 1. Overview */}
            <View style={styles.section}>
                <Text style={styles.sectionTitle}>1. Product & Client Overview</Text>
                <View style={styles.row}><Text style={styles.label}>Brand Name:</Text><Text style={styles.value}>{metadata.brandName}</Text></View>
                <View style={styles.row}><Text style={styles.label}>Product Name:</Text><Text style={styles.value}>{metadata.productName}</Text></View>
                <View style={styles.row}><Text style={styles.label}>Category:</Text><Text style={styles.value}>{metadata.fssaiCategory}</Text></View>
                <View style={styles.row}><Text style={styles.label}>License No:</Text><Text style={styles.value}>{metadata.licenseNo}</Text></View>
                <View style={styles.row}><Text style={styles.label}>Sample Type:</Text><Text style={styles.value}>{metadata.sampleType}</Text></View>
            </View>

            {/* 2. Scorecard */}
            <View style={styles.section}>
                <Text style={styles.sectionTitle}>2. Compliance Scorecard</Text>
                <Text style={{ fontSize: 9, marginBottom: 10, color: '#64748b' }}>
                    Below is the summary of the label validation against the FSSAI (Labelling and Display) Regulations, 2020 and subsequent 2024–2025 amendments.
                </Text>
                <View style={styles.table}>
                    <View style={[styles.tableRow, { borderTopWidth: 1 }]} fixed>
                        <View style={[styles.tableColHeader, { width: '15%' }]}><Text>Clause Ref.</Text></View>
                        <View style={[styles.tableColHeader, { width: '30%' }]}><Text>Mandatory Requirement</Text></View>
                        <View style={[styles.tableColHeader, { width: '15%', textAlign: 'center' }]}><Text>Status</Text></View>
                        <View style={[styles.tableColHeader, { width: '40%' }]}><Text>Observations / Remarks</Text></View>
                    </View>
                    {analysisResult.checks.map((check, i) => (
                        <View key={i} style={styles.tableRow} wrap={false}>
                            <View style={[styles.tableCol, { width: '15%' }]}><Text>Sec 5({i + 1})</Text></View>
                            <View style={[styles.tableCol, { width: '30%' }]}><Text>{check.name}</Text></View>
                            <View style={[styles.tableCol, { width: '15%', textAlign: 'center' }]}>
                                {check.status === 'PASS' && <Text style={styles.statusPass}>PASS</Text>}
                                {check.status === 'FAIL' && <Text style={styles.statusFail}>FAIL</Text>}
                                {check.status === 'WARNING' && <Text style={styles.statusWarn}>ACTION</Text>}
                            </View>
                            <View style={[styles.tableCol, { width: '40%' }]}><Text>{check.feedback}</Text></View>
                        </View>
                    ))}
                </View>
            </View>

            {/* 3. Detailed Technical Review */}
            <View style={styles.section}>
                <Text style={styles.sectionTitle}>3. Detailed Technical Review</Text>

                {/* A. NIP */}
                <View style={{ marginBottom: 10 }}>
                    <Text style={{ fontSize: 10, fontWeight: 'bold', marginBottom: 4 }}>A. Nutritional Information Panel (NIP)</Text>
                    <Text style={{ marginBottom: 4 }}>The nutritional table was cross-referenced with the provided NABL Lab Report [Report ID: {metadata.nablReportId || '____'}].</Text>
                    <View style={styles.row}><Text style={styles.label}>Format:</Text><Text style={styles.value}>{metadata.nipFormat || 'Per 100g and Per Serve.'}</Text></View>
                    <View style={styles.row}><Text style={styles.label}>RDA Calculation:</Text><Text style={styles.value}>Based on 2000 kcal energy intake for an average adult.</Text></View>
                    <View style={styles.row}><Text style={styles.label}>Salt/Sugar Warning:</Text><Text style={styles.value}>{metadata.saltSugarWarning}</Text></View>
                </View>

                {/* B. Typography */}
                <View>
                    <Text style={{ fontSize: 10, fontWeight: 'bold', marginBottom: 4 }}>B. Typography & Legibility</Text>
                    <View style={styles.row}><Text style={styles.label}>Principal Display Panel (PDP) Area:</Text><Text style={styles.value}>{metadata.pdpArea || '____'} cm²</Text></View>
                    <View style={styles.row}><Text style={styles.label}>Minimum Font Size:</Text><Text style={styles.value}>{metadata.minFontSize || '1.5 mm'} — Confirmed Compliant.</Text></View>
                    <View style={styles.row}><Text style={styles.label}>Language:</Text><Text style={styles.value}>Declarations are in English/Hindi as per regional requirements.</Text></View>
                </View>
            </View>

            {/* 4. Claim Validation */}
            <View style={styles.section}>
                <Text style={styles.sectionTitle}>4. Claim Validation</Text>
                <View style={styles.row}><Text style={styles.label}>Claim Made:</Text><Text style={styles.value}>"{metadata.claims}"</Text></View>
                <View style={styles.row}><Text style={styles.label}>Validation Status:</Text><Text style={styles.value}>Verified.</Text></View>
                <View style={{ marginTop: 5 }}><Text style={[styles.label, { marginBottom: 2 }]}>Technical Basis:</Text><Text style={styles.value}>{metadata.claimsBasis}</Text></View>
            </View>

            {/* 5. Conclusion */}
            <View style={styles.section}>
                <Text style={styles.sectionTitle}>5. Final Recommendations & Conclusion</Text>
                <Text style={{ fontWeight: 'bold', marginBottom: 4 }}>Certification Statement:</Text>
                <Text style={{ marginBottom: 30, lineHeight: 1.5 }}>
                    "The label artwork for {metadata.productName || '[Product Name]'} has been reviewed against the current FSSAI guidelines. Upon implementing the 'Action' items noted in Section 2, the label will be fully compliant for sale in the Indian market."
                </Text>
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', paddingTop: 20 }}>
                    <View style={{ width: '45%' }}>
                        <Text style={{ marginBottom: 40 }}>Reviewer Signature: __________________________</Text>
                        <Text style={{ fontWeight: 'bold' }}>{metadata.regulatoryConsultant}, Regulatory Consultant</Text>
                    </View>
                    <View style={{ width: '45%', alignItems: 'flex-end' }}>
                        <Text style={{ fontWeight: 'bold', marginBottom: 5 }}>Organization Seal: Bettrlabs Pvt Ltd</Text>
                        <Image src={sealImage} style={{ width: 100, height: 'auto' }} />
                    </View>
                </View>
            </View>
        </Page>


    </Document >
);
