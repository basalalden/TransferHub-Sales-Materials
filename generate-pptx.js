const PptxGenJS = require('pptxgenjs');

// Create presentation
const pptx = new PptxGenJS();

// Set presentation properties
pptx.author = 'TransferHub';
pptx.company = 'TransferHub Inc.';
pptx.subject = 'Psychiatric Transfer Coordination Platform';
pptx.title = 'TransferHub - Transform Your Transfer Workflow';

// Define colors
const colors = {
  primary: '0891B2',      // Cyan
  primaryDark: '0E7490',
  secondary: '7C3AED',    // Violet
  dark: '0F172A',
  slate: '475569',
  light: 'F1F5F9',
  white: 'FFFFFF',
  success: '10B981',
  gradient1: '06B6D4',
  gradient2: '14B8A6',
};

// Slide 1: Title Slide
let slide = pptx.addSlide();
slide.background = { color: colors.dark };
slide.addText('TransferHub', {
  x: 0.5, y: 2.0, w: '90%', h: 1,
  fontSize: 54, bold: true, color: colors.white,
  align: 'center'
});
slide.addText('Psychiatric Transfer Coordination. Reimagined.', {
  x: 0.5, y: 3.2, w: '90%', h: 0.6,
  fontSize: 24, color: colors.primary,
  align: 'center'
});
slide.addText('Reduce ED Boarding Time by 40%  |  Connect Facilities Instantly  |  HIPAA Compliant', {
  x: 0.5, y: 4.2, w: '90%', h: 0.5,
  fontSize: 14, color: colors.slate,
  align: 'center'
});

// Slide 2: The Problem
slide = pptx.addSlide();
slide.background = { color: colors.white };
slide.addText('The Challenge', {
  x: 0.5, y: 0.4, w: '90%', h: 0.8,
  fontSize: 36, bold: true, color: colors.dark
});
slide.addText('Psychiatric patients in crisis deserve timely care.', {
  x: 0.5, y: 1.3, w: '90%', h: 0.5,
  fontSize: 20, color: colors.slate
});

const problems = [
  { stat: '8+ hours', desc: 'Average ED psychiatric boarding time' },
  { stat: '40+ hours', desc: 'Weekly staff time on phone-based transfers' },
  { stat: '60%', desc: 'Of transfers involve repeated faxing' },
  { stat: '$1,500+', desc: 'Cost per boarding hour to health systems' },
];

problems.forEach((p, i) => {
  const xPos = 0.5 + (i % 2) * 4.8;
  const yPos = 2.2 + Math.floor(i / 2) * 1.5;

  slide.addShape(pptx.shapes.ROUNDED_RECTANGLE, {
    x: xPos, y: yPos, w: 4.5, h: 1.3,
    fill: { color: colors.light },
    line: { color: colors.light }
  });
  slide.addText(p.stat, {
    x: xPos + 0.2, y: yPos + 0.15, w: 4, h: 0.6,
    fontSize: 28, bold: true, color: colors.secondary
  });
  slide.addText(p.desc, {
    x: xPos + 0.2, y: yPos + 0.7, w: 4, h: 0.5,
    fontSize: 12, color: colors.slate
  });
});

// Slide 3: The Solution
slide = pptx.addSlide();
slide.background = { color: colors.primary };
slide.addText('The Solution: TransferHub', {
  x: 0.5, y: 0.4, w: '90%', h: 0.8,
  fontSize: 36, bold: true, color: colors.white
});
slide.addText('One platform for complete transfer coordination', {
  x: 0.5, y: 1.2, w: '90%', h: 0.5,
  fontSize: 18, color: colors.white
});

const solutions = [
  'OpenAI for Healthcare powers clinical summaries, validated by Evidently',
  'Real-time bed availability across your network',
  'HIPAA-compliant secure messaging between facilities',
  'Seamless EHR integration (Epic, Cerner, Meditech)',
  'Complete audit trail and analytics dashboard',
];

solutions.forEach((s, i) => {
  slide.addText(`✓  ${s}`, {
    x: 0.8, y: 2.0 + (i * 0.6), w: 8.5, h: 0.5,
    fontSize: 16, color: colors.white
  });
});

// Slide 4: Key Statistics
slide = pptx.addSlide();
slide.background = { color: colors.white };
slide.addText('Proven Results', {
  x: 0.5, y: 0.4, w: '90%', h: 0.8,
  fontSize: 36, bold: true, color: colors.dark
});

const stats = [
  { value: '2.4M+', label: 'Transfers Coordinated' },
  { value: '500+', label: 'Healthcare Facilities' },
  { value: '40%', label: 'Faster Placement' },
  { value: '99.9%', label: 'Platform Uptime' },
];

stats.forEach((s, i) => {
  const xPos = 0.5 + (i * 2.4);
  slide.addShape(pptx.shapes.ROUNDED_RECTANGLE, {
    x: xPos, y: 1.5, w: 2.2, h: 1.8,
    fill: { color: colors.light },
    line: { color: colors.light }
  });
  slide.addText(s.value, {
    x: xPos, y: 1.7, w: 2.2, h: 0.8,
    fontSize: 32, bold: true, color: colors.primary,
    align: 'center'
  });
  slide.addText(s.label, {
    x: xPos, y: 2.5, w: 2.2, h: 0.5,
    fontSize: 11, color: colors.slate,
    align: 'center'
  });
});

slide.addText('Trusted by leading health systems across 50 states', {
  x: 0.5, y: 3.6, w: '90%', h: 0.5,
  fontSize: 14, color: colors.slate,
  align: 'center'
});

// Slide 5: Platform Features Overview
slide = pptx.addSlide();
slide.background = { color: colors.white };
slide.addText('Platform Capabilities', {
  x: 0.5, y: 0.4, w: '90%', h: 0.8,
  fontSize: 36, bold: true, color: colors.dark
});

const features = [
  { title: 'Transfer Board', desc: 'Kanban-style case management with drag-and-drop workflow' },
  { title: 'OpenAI Summaries', desc: 'Clinical data extraction powered by OpenAI, validated by Evidently' },
  { title: 'Bed Matching', desc: 'Real-time availability with smart filtering' },
  { title: 'Secure Messaging', desc: 'Case-specific threads with full audit trail' },
  { title: 'Document Mgmt', desc: 'Upload, share, and track clinical documents' },
  { title: 'Analytics', desc: 'Performance metrics and ROI reporting' },
];

features.forEach((f, i) => {
  const xPos = 0.5 + (i % 3) * 3.2;
  const yPos = 1.4 + Math.floor(i / 3) * 1.8;

  slide.addShape(pptx.shapes.ROUNDED_RECTANGLE, {
    x: xPos, y: yPos, w: 3, h: 1.5,
    fill: { color: colors.light },
    line: { color: colors.light }
  });
  slide.addText(f.title, {
    x: xPos + 0.15, y: yPos + 0.2, w: 2.7, h: 0.4,
    fontSize: 14, bold: true, color: colors.primary
  });
  slide.addText(f.desc, {
    x: xPos + 0.15, y: yPos + 0.65, w: 2.7, h: 0.7,
    fontSize: 10, color: colors.slate
  });
});

// Slide 6: AI Clinical Summaries Deep Dive
slide = pptx.addSlide();
slide.background = { color: colors.white };
slide.addText('OpenAI-Powered Clinical Summaries', {
  x: 0.5, y: 0.4, w: '90%', h: 0.8,
  fontSize: 32, bold: true, color: colors.dark
});
slide.addText('Validated by Evidently AI Monitoring', {
  x: 0.5, y: 1.0, w: '90%', h: 0.4,
  fontSize: 14, color: colors.success
});

slide.addShape(pptx.shapes.ROUNDED_RECTANGLE, {
  x: 0.5, y: 1.3, w: 4.3, h: 3.2,
  fill: { color: colors.secondary },
  line: { color: colors.secondary }
});
slide.addText('Before', {
  x: 0.7, y: 1.5, w: 4, h: 0.4,
  fontSize: 16, bold: true, color: colors.white
});
const beforeItems = [
  'Manual review of 20+ page packets',
  '15-30 minutes per referral',
  'Key information often missed',
  'Inconsistent documentation',
];
beforeItems.forEach((item, i) => {
  slide.addText(`•  ${item}`, {
    x: 0.7, y: 2.0 + (i * 0.5), w: 4, h: 0.4,
    fontSize: 11, color: colors.white
  });
});

slide.addShape(pptx.shapes.ROUNDED_RECTANGLE, {
  x: 5.2, y: 1.3, w: 4.3, h: 3.2,
  fill: { color: colors.success },
  line: { color: colors.success }
});
slide.addText('After', {
  x: 5.4, y: 1.5, w: 4, h: 0.4,
  fontSize: 16, bold: true, color: colors.white
});
const afterItems = [
  'Instant structured summary',
  '2-3 minutes per referral',
  'Key risks auto-highlighted',
  'Standardized format every time',
];
afterItems.forEach((item, i) => {
  slide.addText(`✓  ${item}`, {
    x: 5.4, y: 2.0 + (i * 0.5), w: 4, h: 0.4,
    fontSize: 11, color: colors.white
  });
});

// Slide 7: EHR Integrations
slide = pptx.addSlide();
slide.background = { color: colors.white };
slide.addText('Seamless EHR Integration', {
  x: 0.5, y: 0.4, w: '90%', h: 0.8,
  fontSize: 32, bold: true, color: colors.dark
});
slide.addText('Pre-built connections to leading healthcare IT platforms', {
  x: 0.5, y: 1.1, w: '90%', h: 0.4,
  fontSize: 14, color: colors.slate
});

const ehrs = [
  { name: 'Epic', status: 'App Orchard Certified' },
  { name: 'Oracle Cerner', status: 'Certified Partner' },
  { name: 'Meditech', status: 'Certified' },
  { name: 'athenahealth', status: 'Integrated' },
  { name: 'Allscripts', status: 'Integrated' },
  { name: 'CPSI', status: 'Integrated' },
];

ehrs.forEach((ehr, i) => {
  const xPos = 0.5 + (i % 3) * 3.2;
  const yPos = 1.7 + Math.floor(i / 3) * 1.1;

  slide.addShape(pptx.shapes.ROUNDED_RECTANGLE, {
    x: xPos, y: yPos, w: 3, h: 0.9,
    fill: { color: colors.light },
    line: { color: colors.light }
  });
  slide.addText(ehr.name, {
    x: xPos + 0.15, y: yPos + 0.15, w: 2.7, h: 0.35,
    fontSize: 14, bold: true, color: colors.dark
  });
  slide.addText(ehr.status, {
    x: xPos + 0.15, y: yPos + 0.5, w: 2.7, h: 0.3,
    fontSize: 10, color: colors.success
  });
});

slide.addText('Standards Supported: HL7 v2.x  •  FHIR R4  •  Direct Messaging  •  CCD/C-CDA', {
  x: 0.5, y: 4.2, w: '90%', h: 0.4,
  fontSize: 12, color: colors.slate,
  align: 'center'
});

// Slide 8: Security & Compliance
slide = pptx.addSlide();
slide.background = { color: colors.dark };
slide.addText('Enterprise Security & Compliance', {
  x: 0.5, y: 0.4, w: '90%', h: 0.8,
  fontSize: 32, bold: true, color: colors.white
});

const compliance = [
  { cert: 'HIPAA', desc: 'Full compliance with federal healthcare privacy requirements' },
  { cert: 'SOC 2 Type II', desc: 'Annual third-party security audits' },
  { cert: 'HITRUST CSF', desc: 'Healthcare-specific security certification' },
  { cert: '42 CFR Part 2', desc: 'Substance abuse record compliance' },
];

compliance.forEach((c, i) => {
  const xPos = 0.5 + (i % 2) * 4.8;
  const yPos = 1.4 + Math.floor(i / 2) * 1.3;

  slide.addShape(pptx.shapes.ROUNDED_RECTANGLE, {
    x: xPos, y: yPos, w: 4.5, h: 1.1,
    fill: { color: '1E293B' },
    line: { color: '334155' }
  });
  slide.addText(c.cert, {
    x: xPos + 0.2, y: yPos + 0.15, w: 4, h: 0.4,
    fontSize: 16, bold: true, color: colors.primary
  });
  slide.addText(c.desc, {
    x: xPos + 0.2, y: yPos + 0.55, w: 4, h: 0.4,
    fontSize: 10, color: colors.light
  });
});

const security = [
  'End-to-end encryption (AES-256)',
  'Role-based access control',
  'Complete audit logging',
  '99.99% uptime SLA',
];
slide.addText('Security Features:', {
  x: 0.5, y: 4.0, w: 2, h: 0.3,
  fontSize: 12, bold: true, color: colors.white
});
security.forEach((s, i) => {
  slide.addText(`✓ ${s}`, {
    x: 0.5 + (i * 2.4), y: 4.35, w: 2.3, h: 0.3,
    fontSize: 10, color: colors.light
  });
});

// Slide 9: Case Study 1 - Metro Health
slide = pptx.addSlide();
slide.background = { color: colors.white };
slide.addText('Case Study: Metro Health System', {
  x: 0.5, y: 0.3, w: '90%', h: 0.6,
  fontSize: 28, bold: true, color: colors.dark
});
slide.addText('Large Urban Health System  •  12 Hospitals  •  3,500+ Beds', {
  x: 0.5, y: 0.9, w: '90%', h: 0.4,
  fontSize: 12, color: colors.slate
});

slide.addShape(pptx.shapes.ROUNDED_RECTANGLE, {
  x: 0.5, y: 1.4, w: 4.5, h: 1.8,
  fill: { color: colors.light },
  line: { color: colors.light }
});
slide.addText('Challenge', {
  x: 0.7, y: 1.55, w: 4, h: 0.35,
  fontSize: 14, bold: true, color: colors.secondary
});
slide.addText('8+ hour average ED boarding time. Manual phone-based transfers consuming 40+ hours of staff time weekly.', {
  x: 0.7, y: 1.9, w: 4.1, h: 1.1,
  fontSize: 11, color: colors.slate
});

slide.addShape(pptx.shapes.ROUNDED_RECTANGLE, {
  x: 5.2, y: 1.4, w: 4.5, h: 1.8,
  fill: { color: colors.light },
  line: { color: colors.light }
});
slide.addText('Solution', {
  x: 5.4, y: 1.55, w: 4, h: 0.35,
  fontSize: 14, bold: true, color: colors.success
});
slide.addText('TransferHub deployed across all 12 hospitals with unified transfer board, OpenAI-powered summaries, and real-time bed visibility.', {
  x: 5.4, y: 1.9, w: 4.1, h: 1.1,
  fontSize: 11, color: colors.slate
});

const metroResults = [
  { value: '40%', label: 'Reduction in boarding time' },
  { value: '$2.3M', label: 'Annual cost savings' },
  { value: '60%', label: 'Decrease in phone volume' },
  { value: '4.8hr', label: 'New avg placement time' },
];

metroResults.forEach((r, i) => {
  const xPos = 0.5 + (i * 2.4);
  slide.addShape(pptx.shapes.ROUNDED_RECTANGLE, {
    x: xPos, y: 3.4, w: 2.2, h: 1.2,
    fill: { color: colors.primary },
    line: { color: colors.primary }
  });
  slide.addText(r.value, {
    x: xPos, y: 3.55, w: 2.2, h: 0.5,
    fontSize: 24, bold: true, color: colors.white,
    align: 'center'
  });
  slide.addText(r.label, {
    x: xPos, y: 4.05, w: 2.2, h: 0.4,
    fontSize: 9, color: colors.white,
    align: 'center'
  });
});

// Slide 10: Case Study 2 - Regional Behavioral
slide = pptx.addSlide();
slide.background = { color: colors.white };
slide.addText('Case Study: Regional Behavioral Health', {
  x: 0.5, y: 0.3, w: '90%', h: 0.6,
  fontSize: 28, bold: true, color: colors.dark
});
slide.addText('Specialty Psychiatric Provider  •  5 Facilities  •  800 Beds', {
  x: 0.5, y: 0.9, w: '90%', h: 0.4,
  fontSize: 12, color: colors.slate
});

slide.addShape(pptx.shapes.ROUNDED_RECTANGLE, {
  x: 0.5, y: 1.4, w: 4.5, h: 1.8,
  fill: { color: colors.light },
  line: { color: colors.light }
});
slide.addText('Challenge', {
  x: 0.7, y: 1.55, w: 4, h: 0.35,
  fontSize: 14, bold: true, color: colors.secondary
});
slide.addText('Overwhelmed with faxed referrals. Staff spent hours manually reviewing packets and playing phone tag with sending facilities.', {
  x: 0.7, y: 1.9, w: 4.1, h: 1.1,
  fontSize: 11, color: colors.slate
});

slide.addShape(pptx.shapes.ROUNDED_RECTANGLE, {
  x: 5.2, y: 1.4, w: 4.5, h: 1.8,
  fill: { color: colors.light },
  line: { color: colors.light }
});
slide.addText('Solution', {
  x: 5.4, y: 1.55, w: 4, h: 0.35,
  fontSize: 14, bold: true, color: colors.success
});
slide.addText('OpenAI-powered summaries and secure messaging allowed the team to review referrals in minutes and communicate directly with ED coordinators.', {
  x: 5.4, y: 1.9, w: 4.1, h: 1.1,
  fontSize: 11, color: colors.slate
});

const regionalResults = [
  { value: '60%', label: 'Faster referral review' },
  { value: '85%', label: 'Reduction in fax volume' },
  { value: '3x', label: 'More referrals processed' },
  { value: '92%', label: 'Staff satisfaction' },
];

regionalResults.forEach((r, i) => {
  const xPos = 0.5 + (i * 2.4);
  slide.addShape(pptx.shapes.ROUNDED_RECTANGLE, {
    x: xPos, y: 3.4, w: 2.2, h: 1.2,
    fill: { color: colors.secondary },
    line: { color: colors.secondary }
  });
  slide.addText(r.value, {
    x: xPos, y: 3.55, w: 2.2, h: 0.5,
    fontSize: 24, bold: true, color: colors.white,
    align: 'center'
  });
  slide.addText(r.label, {
    x: xPos, y: 4.05, w: 2.2, h: 0.4,
    fontSize: 9, color: colors.white,
    align: 'center'
  });
});

// Slide 11: Case Study 3 - Community Network
slide = pptx.addSlide();
slide.background = { color: colors.white };
slide.addText('Case Study: Community Hospital Network', {
  x: 0.5, y: 0.3, w: '90%', h: 0.6,
  fontSize: 28, bold: true, color: colors.dark
});
slide.addText('Rural Healthcare System  •  8 Critical Access Hospitals', {
  x: 0.5, y: 0.9, w: '90%', h: 0.4,
  fontSize: 12, color: colors.slate
});

slide.addShape(pptx.shapes.ROUNDED_RECTANGLE, {
  x: 0.5, y: 1.4, w: 4.5, h: 1.8,
  fill: { color: colors.light },
  line: { color: colors.light }
});
slide.addText('Challenge', {
  x: 0.7, y: 1.55, w: 4, h: 0.35,
  fontSize: 14, bold: true, color: colors.secondary
});
slide.addText('Limited placement options. Patients held 24+ hours or transported hundreds of miles. Geographic isolation made coordination extremely difficult.', {
  x: 0.7, y: 1.9, w: 4.1, h: 1.1,
  fontSize: 11, color: colors.slate
});

slide.addShape(pptx.shapes.ROUNDED_RECTANGLE, {
  x: 5.2, y: 1.4, w: 4.5, h: 1.8,
  fill: { color: colors.light },
  line: { color: colors.light }
});
slide.addText('Solution', {
  x: 5.4, y: 1.55, w: 4, h: 0.35,
  fontSize: 14, bold: true, color: colors.success
});
slide.addText('TransferHub connected the network to regional behavioral health facilities, expanding placement options and enabling real-time coordination.', {
  x: 5.4, y: 1.9, w: 4.1, h: 1.1,
  fontSize: 11, color: colors.slate
});

const communityResults = [
  { value: '3x', label: 'More placement options' },
  { value: '45%', label: 'Shorter transport distance' },
  { value: '70%', label: 'Fewer prolonged holds' },
  { value: '$800K', label: 'Annual transport savings' },
];

communityResults.forEach((r, i) => {
  const xPos = 0.5 + (i * 2.4);
  slide.addShape(pptx.shapes.ROUNDED_RECTANGLE, {
    x: xPos, y: 3.4, w: 2.2, h: 1.2,
    fill: { color: colors.success },
    line: { color: colors.success }
  });
  slide.addText(r.value, {
    x: xPos, y: 3.55, w: 2.2, h: 0.5,
    fontSize: 24, bold: true, color: colors.white,
    align: 'center'
  });
  slide.addText(r.label, {
    x: xPos, y: 4.05, w: 2.2, h: 0.4,
    fontSize: 9, color: colors.white,
    align: 'center'
  });
});

// Slide 12: ROI Summary
slide = pptx.addSlide();
slide.background = { color: colors.white };
slide.addText('Return on Investment', {
  x: 0.5, y: 0.4, w: '90%', h: 0.8,
  fontSize: 32, bold: true, color: colors.dark
});

const roiItems = [
  { category: 'Reduced Boarding Costs', savings: '$1,500+/hour saved', detail: 'Lower ED holding costs, faster bed turnover' },
  { category: 'Staff Efficiency', savings: '40+ hours/week saved', detail: 'Eliminate phone tag, reduce paperwork' },
  { category: 'Better Outcomes', savings: '40% faster placement', detail: 'Patients reach appropriate care sooner' },
  { category: 'Network Value', savings: '3x more options', detail: 'Access to broader facility network' },
];

roiItems.forEach((item, i) => {
  const yPos = 1.3 + (i * 1.0);
  slide.addShape(pptx.shapes.ROUNDED_RECTANGLE, {
    x: 0.5, y: yPos, w: 9.2, h: 0.85,
    fill: { color: colors.light },
    line: { color: colors.light }
  });
  slide.addText(item.category, {
    x: 0.7, y: yPos + 0.15, w: 3, h: 0.35,
    fontSize: 14, bold: true, color: colors.dark
  });
  slide.addText(item.savings, {
    x: 3.7, y: yPos + 0.15, w: 2.5, h: 0.35,
    fontSize: 14, bold: true, color: colors.success
  });
  slide.addText(item.detail, {
    x: 0.7, y: yPos + 0.5, w: 8.5, h: 0.3,
    fontSize: 10, color: colors.slate
  });
});

// Slide 13: Implementation
slide = pptx.addSlide();
slide.background = { color: colors.white };
slide.addText('Implementation Process', {
  x: 0.5, y: 0.4, w: '90%', h: 0.8,
  fontSize: 32, bold: true, color: colors.dark
});

const steps = [
  { num: '1', title: 'Discovery', desc: 'Assess current workflow, identify integration requirements' },
  { num: '2', title: 'Configuration', desc: 'Set up your network, configure EHR connections' },
  { num: '3', title: 'Training', desc: 'On-site and virtual training for all user roles' },
  { num: '4', title: 'Go-Live', desc: 'Phased rollout with dedicated support team' },
  { num: '5', title: 'Optimization', desc: 'Ongoing support, analytics review, continuous improvement' },
];

steps.forEach((step, i) => {
  const xPos = 0.5 + (i * 1.9);
  slide.addShape(pptx.shapes.OVAL, {
    x: xPos + 0.6, y: 1.4, w: 0.6, h: 0.6,
    fill: { color: colors.primary },
    line: { color: colors.primary }
  });
  slide.addText(step.num, {
    x: xPos + 0.6, y: 1.5, w: 0.6, h: 0.5,
    fontSize: 18, bold: true, color: colors.white,
    align: 'center'
  });
  slide.addText(step.title, {
    x: xPos, y: 2.1, w: 1.8, h: 0.4,
    fontSize: 12, bold: true, color: colors.dark,
    align: 'center'
  });
  slide.addText(step.desc, {
    x: xPos, y: 2.5, w: 1.8, h: 0.8,
    fontSize: 9, color: colors.slate,
    align: 'center'
  });
});

slide.addText('Typical implementation: 4-8 weeks depending on scope and integrations', {
  x: 0.5, y: 3.8, w: '90%', h: 0.4,
  fontSize: 12, color: colors.slate,
  align: 'center'
});

// Slide 14: Call to Action
slide = pptx.addSlide();
slide.background = { color: colors.primary };
slide.addText('Ready to Transform Your', {
  x: 0.5, y: 1.5, w: '90%', h: 0.8,
  fontSize: 36, color: colors.white,
  align: 'center'
});
slide.addText('Transfer Workflow?', {
  x: 0.5, y: 2.2, w: '90%', h: 0.8,
  fontSize: 36, bold: true, color: colors.white,
  align: 'center'
});

slide.addShape(pptx.shapes.ROUNDED_RECTANGLE, {
  x: 2.5, y: 3.2, w: 5, h: 0.7,
  fill: { color: colors.white },
  line: { color: colors.white }
});
slide.addText('Schedule Your Demo Today', {
  x: 2.5, y: 3.35, w: 5, h: 0.5,
  fontSize: 18, bold: true, color: colors.primary,
  align: 'center'
});

slide.addText('transferhub-marketing.vercel.app/demo', {
  x: 0.5, y: 4.2, w: '90%', h: 0.4,
  fontSize: 14, color: colors.white,
  align: 'center'
});

// Slide 15: Contact
slide = pptx.addSlide();
slide.background = { color: colors.dark };
slide.addText('TransferHub', {
  x: 0.5, y: 1.8, w: '90%', h: 0.8,
  fontSize: 42, bold: true, color: colors.white,
  align: 'center'
});
slide.addText('Psychiatric Transfer Coordination Platform', {
  x: 0.5, y: 2.6, w: '90%', h: 0.5,
  fontSize: 16, color: colors.primary,
  align: 'center'
});

slide.addText('Website: transferhub-marketing.vercel.app', {
  x: 0.5, y: 3.5, w: '90%', h: 0.35,
  fontSize: 12, color: colors.light,
  align: 'center'
});
slide.addText('Demo App: transferhub-demo.vercel.app', {
  x: 0.5, y: 3.85, w: '90%', h: 0.35,
  fontSize: 12, color: colors.light,
  align: 'center'
});

slide.addText('HIPAA Compliant  •  SOC 2 Type II  •  HITRUST CSF Certified', {
  x: 0.5, y: 4.5, w: '90%', h: 0.35,
  fontSize: 10, color: colors.slate,
  align: 'center'
});

// Save the presentation
pptx.writeFile({ fileName: 'TransferHub-Sales-Presentation.pptx' })
  .then(fileName => {
    console.log(`Created: ${fileName}`);
  })
  .catch(err => {
    console.error(err);
  });
