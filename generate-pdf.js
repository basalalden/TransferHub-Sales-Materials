const PDFDocument = require('pdfkit');
const fs = require('fs');

// Create PDF document (Letter size: 612 x 792 points)
const doc = new PDFDocument({
  size: 'LETTER',
  margins: { top: 50, bottom: 50, left: 50, right: 50 },
  info: {
    Title: 'TransferHub - Product Brochure',
    Author: 'TransferHub Inc.',
    Subject: 'Psychiatric Transfer Coordination Platform',
  }
});

// Pipe to file
const stream = fs.createWriteStream('TransferHub-Brochure.pdf');
doc.pipe(stream);

// Define colors
const colors = {
  primary: '#0891B2',
  primaryDark: '#0E7490',
  secondary: '#7C3AED',
  dark: '#0F172A',
  slate: '#475569',
  slateLight: '#64748B',
  light: '#F1F5F9',
  white: '#FFFFFF',
  success: '#10B981',
};

// Helper function to draw rounded rectangle
function roundedRect(x, y, width, height, radius, fillColor) {
  doc.roundedRect(x, y, width, height, radius).fill(fillColor);
}

// Helper function to center text
function centerText(text, y, fontSize, color, fontWeight = 'Helvetica') {
  doc.font(fontWeight).fontSize(fontSize).fillColor(color);
  doc.text(text, 50, y, { width: 512, align: 'center' });
}

// ==================== PAGE 1: Cover ====================
// Header background
doc.rect(0, 0, 612, 250).fill(colors.dark);

// Logo/Title area
doc.font('Helvetica-Bold').fontSize(42).fillColor(colors.white);
doc.text('TransferHub', 50, 80, { width: 512, align: 'center' });

doc.font('Helvetica').fontSize(18).fillColor(colors.primary);
doc.text('Psychiatric Transfer Coordination Platform', 50, 135, { width: 512, align: 'center' });

// Tagline
doc.font('Helvetica-Bold').fontSize(28).fillColor(colors.dark);
doc.text('Reimagine Your Transfer Workflow', 50, 290, { width: 512, align: 'center' });

doc.font('Helvetica').fontSize(14).fillColor(colors.slate);
doc.text('Reduce ED boarding time by 40%. Connect facilities instantly. Get patients to the right care, faster.', 50, 335, { width: 512, align: 'center' });

// Stats boxes
const stats = [
  { value: '2.4M+', label: 'Transfers' },
  { value: '500+', label: 'Facilities' },
  { value: '40%', label: 'Faster' },
  { value: '50', label: 'States' },
];

stats.forEach((stat, i) => {
  const x = 60 + (i * 130);
  roundedRect(x, 400, 115, 80, 8, colors.light);
  doc.font('Helvetica-Bold').fontSize(24).fillColor(colors.primary);
  doc.text(stat.value, x, 415, { width: 115, align: 'center' });
  doc.font('Helvetica').fontSize(11).fillColor(colors.slate);
  doc.text(stat.label, x, 448, { width: 115, align: 'center' });
});

// Compliance badges
doc.font('Helvetica').fontSize(10).fillColor(colors.slateLight);
doc.text('HIPAA Compliant  |  SOC 2 Type II  |  HITRUST CSF  |  42 CFR Part 2', 50, 520, { width: 512, align: 'center' });

// Website
doc.font('Helvetica-Bold').fontSize(12).fillColor(colors.primary);
doc.text('transferhub-marketing.vercel.app', 50, 700, { width: 512, align: 'center' });

// ==================== PAGE 2: The Problem ====================
doc.addPage();

// Header
doc.font('Helvetica-Bold').fontSize(28).fillColor(colors.dark);
doc.text('The Challenge', 50, 50);

doc.font('Helvetica').fontSize(12).fillColor(colors.slate);
doc.text('Psychiatric patients in crisis deserve timely access to appropriate care. Yet too often, they wait hours or even days in emergency departments while staff make countless phone calls trying to find an available bed.', 50, 95, { width: 512 });

// Problem stats
const problems = [
  { stat: '8+ hours', desc: 'Average ED psychiatric boarding time nationwide' },
  { stat: '40+ hours', desc: 'Weekly staff time spent on manual phone-based transfers' },
  { stat: '60%', desc: 'Of transfers involve repeated faxing of clinical packets' },
  { stat: '$1,500+', desc: 'Cost per boarding hour to health systems' },
];

problems.forEach((p, i) => {
  const y = 170 + (i * 70);
  roundedRect(50, y, 512, 55, 6, colors.light);
  doc.font('Helvetica-Bold').fontSize(20).fillColor(colors.secondary);
  doc.text(p.stat, 65, y + 10, { width: 100 });
  doc.font('Helvetica').fontSize(11).fillColor(colors.slate);
  doc.text(p.desc, 180, y + 15, { width: 365 });
});

// Divider
doc.moveTo(50, 480).lineTo(562, 480).stroke(colors.light);

// Solution preview
doc.font('Helvetica-Bold').fontSize(22).fillColor(colors.primary);
doc.text('The Solution', 50, 510);

doc.font('Helvetica').fontSize(12).fillColor(colors.slate);
doc.text('TransferHub connects sending and receiving facilities in real-time, streamlines clinical communication, and uses AI to accelerate the review process—getting patients placed faster.', 50, 545, { width: 512 });

// Key benefits
const benefits = [
  'OpenAI for Healthcare powers summaries, validated by Evidently',
  'Real-time bed availability across your entire network',
  'HIPAA-compliant secure messaging between facilities',
  'Seamless EHR integration with Epic, Cerner, Meditech & more',
];

benefits.forEach((b, i) => {
  doc.font('Helvetica').fontSize(11).fillColor(colors.dark);
  doc.text('✓', 60, 605 + (i * 22));
  doc.text(b, 80, 605 + (i * 22), { width: 480 });
});

// ==================== PAGE 3: Platform Features ====================
doc.addPage();

doc.font('Helvetica-Bold').fontSize(28).fillColor(colors.dark);
doc.text('Platform Capabilities', 50, 50);

doc.font('Helvetica').fontSize(12).fillColor(colors.slate);
doc.text('Everything you need for complete transfer coordination', 50, 85);

const features = [
  { title: 'Transfer Board', desc: 'Kanban-style case management with drag-and-drop workflow. Track cases from referral to placement in one unified view with real-time status updates.' },
  { title: 'AI Clinical Summaries', desc: 'Powered by OpenAI for Healthcare, validated by Evidently. Extract key clinical information with monitored, HIPAA-compliant AI.' },
  { title: 'Smart Bed Matching', desc: 'Real-time bed availability across your network. Match patients to facilities based on acuity, service line, insurance, and location.' },
  { title: 'Secure Messaging', desc: 'Case-specific communication threads between facilities. Keep all stakeholders aligned with read receipts and full audit trail.' },
  { title: 'Document Management', desc: 'Upload, store, and share clinical documents securely. Integrated eFax capabilities for facilities that need it.' },
  { title: 'Analytics Dashboard', desc: 'Track performance metrics, identify bottlenecks, and demonstrate ROI with comprehensive reporting and custom dashboards.' },
];

features.forEach((f, i) => {
  const col = i % 2;
  const row = Math.floor(i / 2);
  const x = 50 + (col * 265);
  const y = 120 + (row * 120);

  roundedRect(x, y, 247, 105, 8, colors.light);
  doc.font('Helvetica-Bold').fontSize(13).fillColor(colors.primary);
  doc.text(f.title, x + 15, y + 15, { width: 217 });
  doc.font('Helvetica').fontSize(9).fillColor(colors.slate);
  doc.text(f.desc, x + 15, y + 35, { width: 217 });
});

// Before/After section
doc.font('Helvetica-Bold').fontSize(18).fillColor(colors.dark);
doc.text('The TransferHub Difference', 50, 500);

// Before box
roundedRect(50, 530, 240, 180, 8, '#FEE2E2');
doc.font('Helvetica-Bold').fontSize(12).fillColor('#991B1B');
doc.text('Traditional Process', 60, 545);

const beforeItems = ['Manual phone calls to multiple facilities', 'Faxing clinical packets repeatedly', 'Waiting hours for callbacks', 'No visibility into bed availability', 'Average placement: 8+ hours'];
beforeItems.forEach((item, i) => {
  doc.font('Helvetica').fontSize(9).fillColor('#7F1D1D');
  doc.text('•  ' + item, 60, 575 + (i * 18), { width: 220 });
});

// After box
roundedRect(322, 530, 240, 180, 8, '#D1FAE5');
doc.font('Helvetica-Bold').fontSize(12).fillColor('#065F46');
doc.text('With TransferHub', 332, 545);

const afterItems = ['One-click broadcast to network', 'Instant digital packet sharing', 'Real-time response notifications', 'Live bed availability dashboard', 'Average placement: Under 5 hours'];
afterItems.forEach((item, i) => {
  doc.font('Helvetica').fontSize(9).fillColor('#064E3B');
  doc.text('✓  ' + item, 332, 575 + (i * 18), { width: 220 });
});

// ==================== PAGE 4: Integrations & Security ====================
doc.addPage();

doc.font('Helvetica-Bold').fontSize(28).fillColor(colors.dark);
doc.text('EHR Integrations', 50, 50);

doc.font('Helvetica').fontSize(12).fillColor(colors.slate);
doc.text('Pre-built connections to leading healthcare IT platforms', 50, 85);

const ehrs = [
  { name: 'Epic', status: 'App Orchard Certified' },
  { name: 'Oracle Cerner', status: 'Certified Partner' },
  { name: 'Meditech Expanse', status: 'Certified' },
  { name: 'athenahealth', status: 'Integrated' },
  { name: 'Allscripts', status: 'Integrated' },
  { name: 'CPSI/TruBridge', status: 'Integrated' },
];

ehrs.forEach((ehr, i) => {
  const col = i % 3;
  const row = Math.floor(i / 3);
  const x = 50 + (col * 175);
  const y = 115 + (row * 55);

  roundedRect(x, y, 160, 45, 6, colors.light);
  doc.font('Helvetica-Bold').fontSize(12).fillColor(colors.dark);
  doc.text(ehr.name, x + 10, y + 8, { width: 140 });
  doc.font('Helvetica').fontSize(9).fillColor(colors.success);
  doc.text(ehr.status, x + 10, y + 26, { width: 140 });
});

// Standards
doc.font('Helvetica-Bold').fontSize(11).fillColor(colors.dark);
doc.text('Standards Supported:', 50, 240);
doc.font('Helvetica').fontSize(10).fillColor(colors.slate);
doc.text('HL7 v2.x  •  FHIR R4  •  Direct Messaging  •  CCD/C-CDA  •  IHE XDS.b', 170, 240);

// Security Section
doc.moveTo(50, 280).lineTo(562, 280).stroke(colors.light);

doc.font('Helvetica-Bold').fontSize(24).fillColor(colors.dark);
doc.text('Security & Compliance', 50, 305);

const compliance = [
  { cert: 'HIPAA', desc: 'Full compliance with federal healthcare privacy requirements' },
  { cert: 'SOC 2 Type II', desc: 'Annual third-party security audits verify our controls' },
  { cert: 'HITRUST CSF', desc: 'Healthcare-specific security certification' },
  { cert: '42 CFR Part 2', desc: 'Compliant with substance abuse record regulations' },
];

compliance.forEach((c, i) => {
  const col = i % 2;
  const row = Math.floor(i / 2);
  const x = 50 + (col * 265);
  const y = 345 + (row * 65);

  roundedRect(x, y, 247, 55, 6, colors.dark);
  doc.font('Helvetica-Bold').fontSize(13).fillColor(colors.primary);
  doc.text(c.cert, x + 15, y + 10, { width: 217 });
  doc.font('Helvetica').fontSize(9).fillColor(colors.light);
  doc.text(c.desc, x + 15, y + 30, { width: 217 });
});

// Security features
doc.font('Helvetica-Bold').fontSize(12).fillColor(colors.dark);
doc.text('Security Features', 50, 495);

const securityFeatures = [
  'End-to-end encryption (TLS 1.3, AES-256)',
  'Role-based access control',
  'Complete audit logging',
  'Configurable data retention',
  'Anomaly detection',
  '99.99% uptime SLA',
];

securityFeatures.forEach((f, i) => {
  const col = i % 2;
  const row = Math.floor(i / 2);
  const x = 60 + (col * 260);
  const y = 520 + (row * 22);
  doc.font('Helvetica').fontSize(10).fillColor(colors.dark);
  doc.text('✓  ' + f, x, y, { width: 240 });
});

// BAA
roundedRect(50, 600, 512, 50, 8, colors.primary);
doc.font('Helvetica-Bold').fontSize(14).fillColor(colors.white);
doc.text('Business Associate Agreements (BAA) available for all healthcare customers', 50, 618, { width: 512, align: 'center' });

// ==================== PAGE 5: Case Studies ====================
doc.addPage();

doc.font('Helvetica-Bold').fontSize(28).fillColor(colors.dark);
doc.text('Customer Success Stories', 50, 50);

// Case Study 1
roundedRect(50, 90, 512, 140, 8, colors.light);
doc.font('Helvetica-Bold').fontSize(14).fillColor(colors.primary);
doc.text('Metro Health System', 65, 105);
doc.font('Helvetica').fontSize(10).fillColor(colors.slate);
doc.text('Large Urban Health System  •  12 Hospitals  •  3,500+ Beds', 65, 125);
doc.font('Helvetica').fontSize(9).fillColor(colors.dark);
doc.text('Challenge: 8+ hour average ED boarding time. Manual phone-based transfers consuming 40+ hours weekly.', 65, 150, { width: 480 });
doc.text('Solution: TransferHub deployed across all hospitals with unified transfer board and OpenAI-powered summaries.', 65, 170, { width: 480 });

// Results row
const metro = [{ v: '40%', l: 'Faster' }, { v: '$2.3M', l: 'Saved' }, { v: '60%', l: 'Less calls' }, { v: '4.8hr', l: 'Avg time' }];
metro.forEach((r, i) => {
  doc.font('Helvetica-Bold').fontSize(16).fillColor(colors.success);
  doc.text(r.v, 75 + (i * 125), 195);
  doc.font('Helvetica').fontSize(8).fillColor(colors.slate);
  doc.text(r.l, 75 + (i * 125), 213);
});

// Case Study 2
roundedRect(50, 245, 512, 140, 8, colors.light);
doc.font('Helvetica-Bold').fontSize(14).fillColor(colors.secondary);
doc.text('Regional Behavioral Health Network', 65, 260);
doc.font('Helvetica').fontSize(10).fillColor(colors.slate);
doc.text('Specialty Psychiatric Provider  •  5 Facilities  •  800 Beds', 65, 280);
doc.font('Helvetica').fontSize(9).fillColor(colors.dark);
doc.text('Challenge: Overwhelmed with faxed referrals. Hours spent manually reviewing packets.', 65, 305, { width: 480 });
doc.text('Solution: OpenAI-powered summaries and secure messaging for minutes-long referral reviews.', 65, 325, { width: 480 });

const regional = [{ v: '60%', l: 'Faster review' }, { v: '85%', l: 'Less fax' }, { v: '3x', l: 'Throughput' }, { v: '92%', l: 'Satisfaction' }];
regional.forEach((r, i) => {
  doc.font('Helvetica-Bold').fontSize(16).fillColor(colors.success);
  doc.text(r.v, 75 + (i * 125), 350);
  doc.font('Helvetica').fontSize(8).fillColor(colors.slate);
  doc.text(r.l, 75 + (i * 125), 368);
});

// Case Study 3
roundedRect(50, 400, 512, 140, 8, colors.light);
doc.font('Helvetica-Bold').fontSize(14).fillColor(colors.success);
doc.text('Community Hospital Network', 65, 415);
doc.font('Helvetica').fontSize(10).fillColor(colors.slate);
doc.text('Rural Healthcare System  •  8 Critical Access Hospitals', 65, 435);
doc.font('Helvetica').fontSize(9).fillColor(colors.dark);
doc.text('Challenge: Limited placement options. Patients held 24+ hours or transported hundreds of miles.', 65, 460, { width: 480 });
doc.text('Solution: Connected to regional behavioral health network for expanded placement options.', 65, 480, { width: 480 });

const community = [{ v: '3x', l: 'Options' }, { v: '45%', l: 'Less distance' }, { v: '70%', l: 'Fewer holds' }, { v: '$800K', l: 'Saved' }];
community.forEach((r, i) => {
  doc.font('Helvetica-Bold').fontSize(16).fillColor(colors.success);
  doc.text(r.v, 75 + (i * 125), 505);
  doc.font('Helvetica').fontSize(8).fillColor(colors.slate);
  doc.text(r.l, 75 + (i * 125), 523);
});

// Quote
doc.font('Helvetica-Oblique').fontSize(11).fillColor(colors.slate);
doc.text('"TransferHub transformed our psychiatric transfer process. The ROI was evident within the first month."', 50, 570, { width: 512, align: 'center' });
doc.font('Helvetica').fontSize(10).fillColor(colors.dark);
doc.text('— Dr. Sarah Mitchell, CMO, Metro Health System', 50, 600, { width: 512, align: 'center' });

// ==================== PAGE 6: ROI & Implementation ====================
doc.addPage();

doc.font('Helvetica-Bold').fontSize(28).fillColor(colors.dark);
doc.text('Return on Investment', 50, 50);

const roiItems = [
  { category: 'Reduced Boarding Costs', savings: '$1,500+/hour', detail: 'Lower ED holding costs and faster bed turnover' },
  { category: 'Staff Efficiency', savings: '40+ hrs/week', detail: 'Eliminate phone tag and reduce paperwork' },
  { category: 'Better Patient Outcomes', savings: '40% faster', detail: 'Patients reach appropriate care sooner' },
  { category: 'Network Expansion', savings: '3x options', detail: 'Access to broader facility network' },
];

roiItems.forEach((item, i) => {
  const y = 90 + (i * 65);
  roundedRect(50, y, 512, 55, 6, colors.light);
  doc.font('Helvetica-Bold').fontSize(12).fillColor(colors.dark);
  doc.text(item.category, 65, y + 10, { width: 180 });
  doc.font('Helvetica-Bold').fontSize(14).fillColor(colors.success);
  doc.text(item.savings, 250, y + 10, { width: 100 });
  doc.font('Helvetica').fontSize(10).fillColor(colors.slate);
  doc.text(item.detail, 65, y + 32, { width: 480 });
});

// Implementation section
doc.moveTo(50, 370).lineTo(562, 370).stroke(colors.light);

doc.font('Helvetica-Bold').fontSize(22).fillColor(colors.dark);
doc.text('Implementation Process', 50, 395);

const steps = [
  { num: '1', title: 'Discovery', desc: 'Assess workflow & requirements' },
  { num: '2', title: 'Configure', desc: 'Set up network & EHR connections' },
  { num: '3', title: 'Train', desc: 'On-site & virtual training' },
  { num: '4', title: 'Go-Live', desc: 'Phased rollout with support' },
  { num: '5', title: 'Optimize', desc: 'Ongoing improvement' },
];

steps.forEach((step, i) => {
  const x = 50 + (i * 105);
  // Circle
  doc.circle(x + 45, 460, 20).fill(colors.primary);
  doc.font('Helvetica-Bold').fontSize(16).fillColor(colors.white);
  doc.text(step.num, x + 38, 452);
  // Labels
  doc.font('Helvetica-Bold').fontSize(10).fillColor(colors.dark);
  doc.text(step.title, x, 495, { width: 100, align: 'center' });
  doc.font('Helvetica').fontSize(8).fillColor(colors.slate);
  doc.text(step.desc, x, 510, { width: 100, align: 'center' });
});

doc.font('Helvetica').fontSize(11).fillColor(colors.slate);
doc.text('Typical implementation: 4-8 weeks depending on scope and integrations', 50, 560, { width: 512, align: 'center' });

// ==================== PAGE 7: Contact / CTA ====================
doc.addPage();

// Full page CTA background
doc.rect(0, 0, 612, 792).fill(colors.primary);

doc.font('Helvetica-Bold').fontSize(36).fillColor(colors.white);
doc.text('Ready to Transform Your', 50, 200, { width: 512, align: 'center' });
doc.text('Transfer Workflow?', 50, 250, { width: 512, align: 'center' });

doc.font('Helvetica').fontSize(16).fillColor(colors.white);
doc.text('Schedule a personalized demo to see how TransferHub can help your organization reduce boarding time, improve staff efficiency, and get patients to the right care faster.', 80, 320, { width: 452, align: 'center' });

// CTA Button
roundedRect(180, 420, 252, 50, 25, colors.white);
doc.font('Helvetica-Bold').fontSize(16).fillColor(colors.primary);
doc.text('Request Your Demo', 180, 435, { width: 252, align: 'center' });

// URLs
doc.font('Helvetica').fontSize(12).fillColor(colors.white);
doc.text('transferhub-marketing.vercel.app/demo', 50, 510, { width: 512, align: 'center' });

// Footer info
doc.font('Helvetica-Bold').fontSize(24).fillColor(colors.white);
doc.text('TransferHub', 50, 620, { width: 512, align: 'center' });

doc.font('Helvetica').fontSize(11).fillColor(colors.white);
doc.text('Psychiatric Transfer Coordination Platform', 50, 655, { width: 512, align: 'center' });

doc.font('Helvetica').fontSize(9).fillColor(colors.white);
doc.text('HIPAA Compliant  •  SOC 2 Type II  •  HITRUST CSF Certified', 50, 700, { width: 512, align: 'center' });

// Finalize
doc.end();

stream.on('finish', () => {
  console.log('Created: TransferHub-Brochure.pdf');
});
