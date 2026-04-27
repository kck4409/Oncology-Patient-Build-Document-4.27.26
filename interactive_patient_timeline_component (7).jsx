import React, { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";
import { motion } from "framer-motion";

// Vitals trend
const vitalsData = [
  { time: "Initial", temp: 100.2, hr: 88, bp: 138 },
  { time: "C1", temp: 37.4, hr: 82, bp: 128 },
  { time: "C2", temp: 36.9, hr: 78, bp: 124 },
  { time: "C3", temp: 36.8, hr: 76, bp: 122 },
  { time: "C4", temp: 36.8, hr: 76, bp: 122 },
  { time: "C5", temp: 36.7, hr: 75, bp: 120 },
  { time: "C6", temp: 36.7, hr: 74, bp: 120 },
  { time: "Post-Tx", temp: 36.6, hr: 72, bp: 118 },
  { time: "6mo", temp: 36.6, hr: 72, bp: 118 },
  { time: "1yr", temp: 36.6, hr: 70, bp: 118 }
];



// Full referral note (safe separate state toggle)
const fullReferralNote = `Patient: John Davis, 62M
Chief Complaint: Swollen lymph nodes and fatigue x2 months

HPI: Progressive painless cervical lymphadenopathy with fatigue, 12 lb weight loss, fevers, night sweats.
PMH: HTN, T2DM, HLD
Social: Former smoker, lives with spouse

Exam: Cervical + axillary LAD, splenomegaly
Labs: Mild anemia, elevated LDH/ESR
Imaging: Diffuse lymphadenopathy, splenomegaly
Biopsy: CD20+ DLBCL, high Ki-67
Staging: Stage III, B symptoms, IPI intermediate risk

Plan: R-CHOP x6 cycles with interim PET`;

// Multi-lane structure
const vitalsDetails = [
  {
    time: "Initial",
    title: "Initial Vitals",
    note: "Temp: 100.2°F | BP: 138/84 | HR: 88 | RR: 16 | SpO₂: 98%"
  },
  {
    time: "C1D1",
    title: "Cycle 1 Vitals",
    note: "Temp: 37.4°C | BP: 128/76 | HR: 82 | RR: 16 | SpO₂: 98%"
  },
  {
    time: "C2D1",
    title: "Cycle 2 Vitals",
    note: "Temp: 36.9°C | BP: 124/72 | HR: 78 | stable"
  },
  {
    time: "C3D1",
    title: "Cycle 3 Vitals",
    note: "Stable vitals, HR trending down, afebrile"
  },
  {
    time: "C4D1",
    title: "Cycle 4 Vitals",
    note: "Temp: 36.8°C | BP: 122/70 | HR: 76 | SpO₂: 99%"
  },
  {
    time: "C5D1",
    title: "Cycle 5 Vitals",
    note: "Vitals stable, no abnormalities"
  },
  {
    time: "C6D1",
    title: "Final Cycle Vitals",
    note: "Vitals stable, afebrile"
  },
  {
    time: "Post-Tx",
    title: "Post-Treatment",
    note: "Vitals normalized, no acute issues"
  }
];
const lanes = {
  vitals: vitalsDetails,
  referral: [
    { time: "Initial", title: "Patient Profile", note: "John Davis, 62M, retired electrician, PMH: HTN, T2DM, HLD. Former smoker. ECOG 1." },
    { time: "Initial", title: "Chief Complaint", note: "2 months of painless cervical lymphadenopathy with fatigue." },
    { time: "Initial", title: "B Symptoms", note: "Weight loss (~12 lbs), fevers, drenching night sweats." },
    { time: "Initial", title: "Physical Exam", note: "Cervical + axillary lymphadenopathy, mild splenomegaly." },
    { time: "Initial", title: "Diagnostics", note: "Anemia, elevated LDH/ESR; CT shows diffuse lymphadenopathy and splenomegaly." },
    { time: "Initial", title: "Biopsy", note: "CD20+ DLBCL, high Ki-67; no bone marrow involvement." },
    { time: "Initial", title: "Staging", note: "Ann Arbor Stage III with B symptoms; intermediate-risk IPI." },
    { time: "Initial", title: "Initial Plan", note: "R-CHOP x6 cycles with interim PET after 2–3 cycles." },
  ],
  treatment: [
    {
      time: "C1D1",
      title: "R-CHOP Initiation",
      note: "Rituximab 375 mg/m² IV | Cyclophosphamide 750 mg/m² IV | Doxorubicin 50 mg/m² IV | Vincristine 1.4 mg/m² (max 2 mg) | Prednisone 100 mg PO Days 1–5"
    },
    {
      time: "C2D1",
      title: "Dose Reduction",
      note: "Vincristine reduced ~25–50% due to neuropathy; other agents unchanged (Rituximab, Cyclophosphamide, Doxorubicin, Prednisone standard dosing)"
    },
    {
      time: "C3D1",
      title: "Vincristine Held",
      note: "Vincristine discontinued due to Grade 2–3 CIPN; continued Rituximab 375 mg/m², Cyclophosphamide 750 mg/m², Doxorubicin 50 mg/m², Prednisone 100 mg Days 1–5"
    },
    {
      time: "C4D1",
      title: "Continue Modified Therapy",
      note: "Rituximab, Cyclophosphamide, Doxorubicin, Prednisone continued at standard dosing; vincristine omitted"
    },
    {
      time: "C5D1",
      title: "Continue Modified Therapy",
      note: "Same regimen maintained: Rituximab 375 mg/m², Cyclophosphamide 750 mg/m², Doxorubicin 50 mg/m², Prednisone 100 mg Days 1–5; vincristine held"
    },
    {
      time: "C6D1",
      title: "Final Cycle Completed",
      note: "Final cycle with Rituximab, Cyclophosphamide, Doxorubicin, Prednisone; vincristine omitted; total 6 cycles completed"
    }
  ],
  response: [
    { time: "C2D1", title: "Clinical Response", note: "B symptoms resolved, nodes shrinking." },
    { time: "C3D1", title: "CMR Achieved (Interim)", note: "PET Deauville 3." },
    { time: "C4D1", title: "Sustained Response", note: "No palpable disease." },
    { time: "C5D1", title: "Ongoing Remission", note: "Continued excellent response; no clinical evidence of disease." },
    { time: "Post-C6", title: "Complete Remission", note: "End-of-treatment PET Deauville 2 → Complete Metabolic Response." },
  ],
  toxicity: [
    { time: "C1", title: "Infusion Reaction", note: "Mild rituximab reaction." },
    { time: "C2D1", title: "CIPN Begins", note: "Grade 1–2 neuropathy." },
    { time: "C3D1", title: "CIPN Worsens", note: "Grade 2–3 neuropathy." },
    { time: "C4D1", title: "Stable CIPN", note: "No further progression." },
    { time: "C5D1", title: "Persistent CIPN", note: "Grade 2 neuropathy stable." },
    { time: "C6D1", title: "Stable CIPN", note: "Neuropathy unchanged; cumulative but non-progressive." },
  ],
  labs: [
    {
      time: "C1",
      title: "Baseline Labs",
      note: "WBC: 7.2 | ANC: 4.8 | Hgb: 12.4 | Plt: 210 | Cr: 0.9 | AST/ALT: WNL | LDH: Elevated"
    },
    {
      time: "C2",
      title: "Cycle 2 Labs",
      note: "WBC: 5.8 | ANC: 3.2 | Hgb: 11.8 | Plt: 190 | CMP: WNL → mild chemo-related decline"
    },
    {
      time: "C3",
      title: "Cycle 3 Labs",
      note: "WBC: 5.1 | ANC: 2.8 | Hgb: 11.2 | Plt: 175 | CMP: WNL → stable cytopenias"
    },
    {
      time: "C4",
      title: "Cycle 4 Labs",
      note: "WBC: 4.9 | ANC: 2.5 | Hgb: 10.9 | Plt: 168 | CMP: WNL → expected nadir trend"
    },
    {
      time: "C5",
      title: "Cycle 5 Labs",
      note: "WBC: 4.6 | ANC: 2.3 | Hgb: 10.6 | Plt: 160 | CMP: WNL → stable, no severe cytopenias"
    },
    {
      time: "C6",
      title: "End-of-Therapy Labs",
      note: "WBC: 4.3 | ANC: 2.1 | Hgb: 10.2 | Plt: 150 | CMP: WNL → recovery expected post-treatment"
    }
  ],
  milestones: [
    { time: "C3", title: "Interim PET", note: "Deauville 3 → Complete Metabolic Response." },
    { time: "C6", title: "Final Cycle", note: "Completion of planned 6 cycles." },
    { time: "Post-C6", title: "End-of-Treatment PET", note: "Deauville 2 → Complete remission confirmed." },
    { time: "Surveillance", title: "Transition to Follow-Up", note: "H&P + labs every 3–6 months; no further therapy indicated." },
  ],
  survivorship: [
    { time: "0–2 yrs", title: "High-Risk Surveillance", note: "Visits q3–4 mo with H&P, CBC/CMP ± LDH; image only if indicated." },
    { time: "3–5 yrs", title: "Reduced Surveillance", note: "Visits q6 months; symptom-driven imaging." },
    { time: ">5 yrs", title: "Long-Term Follow-Up", note: "Annual visits or transition to primary care." },
    { time: "Cardiac", title: "Cardiotoxicity Monitoring", note: "Echo at 6–12 months post-therapy; monitor for HF symptoms; optimize BP/lipids/exercise." },
    { time: "Heme", title: "Secondary Malignancy Vigilance", note: "CBC monitoring for t-MDS/AML (2–5 yrs); age-appropriate cancer screening." },
    { time: "Neuro", title: "CIPN Recovery", note: "Gradual improvement over 6–12+ months; continue duloxetine; PT/OT; safety counseling." },
    { time: "Immune", title: "Immune Recovery", note: "Recovery over 3–12 months; resume influenza/COVID vaccines; avoid live vaccines until cleared." },
    { time: "QoL", title: "Psychosocial & Lifestyle", note: "Screen for anxiety/depression; encourage ≥150 min/week activity; Mediterranean diet; avoid tobacco/excess alcohol." },
    { time: "Relapse", title: "Relapse Awareness", note: "Highest risk in first 2 yrs; report B symptoms or new lymphadenopathy promptly." },
  ],
};

export default function PatientTimeline() {
  const treatmentProgress = [
    { label: "C1", completed: true },
    { label: "C2", completed: true },
    { label: "C3", completed: true },
    { label: "C4", completed: true },
    { label: "C5", completed: true },
    { label: "C6", completed: true },
    { label: "Post-Tx", completed: true }
  ];
  const [openKey, setOpenKey] = useState(null);
  const [showReferralFull, setShowReferralFull] = useState(false);

  const renderLane = (laneKey, title) => (
    <Card className="rounded-2xl shadow-md">
      <CardContent className="p-4">
        <div className="flex justify-between items-center mb-3">
          <h2 className="text-lg font-semibold">{title}</h2>
          {laneKey === "referral" && (
            <Button size="sm" variant="secondary" onClick={() => setShowReferralFull(!showReferralFull)}>
              {showReferralFull ? "Hide Full Note" : "View Full Note"}
            </Button>
          )}
        </div>

        {laneKey === "referral" && showReferralFull && (
          <div className="mb-4 p-3 border rounded-lg bg-gray-50 text-sm whitespace-pre-line">
            {fullReferralNote}
          </div>
        )}
        <div className="space-y-3">
          {lanes[laneKey].map((item, index) => {
            const key = `${laneKey}-${index}`;
            return (
              <motion.div key={key} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
                <div className="flex justify-between items-center border-b pb-2">
                  <div>
                    <p className="text-sm text-gray-500">{item.time}</p>
                    <p className="font-medium">{item.title}</p>
                  </div>
                  <Button
                    variant="outline"
                    onClick={() => setOpenKey(openKey === key ? null : key)}
                  >
                    {openKey === key ? "Hide" : "View"}
                  </Button>
                </div>
                {openKey === key && (
                  <motion.div className="mt-2 text-sm text-gray-700" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                    {item.note}
                  </motion.div>
                )}
              </motion.div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-bold">Oncology Timeline – Multi-Lane View</h1>

      {/* Vitals */}
      <Card className="shadow-lg rounded-2xl">
        <CardContent className="p-4">
          <h2 className="text-lg font-semibold mb-2">Vitals & Longitudinal Course (Treatment → Survivorship)</h2>
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={vitalsData}>
              
              <XAxis dataKey="time" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="temp" strokeWidth={2} />
              <Line type="monotone" dataKey="hr" strokeWidth={2} />
              <Line type="monotone" dataKey="bp" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Treatment Progress Bar */}
      <Card className="shadow-lg rounded-2xl">
        <CardContent className="p-4">
          <h2 className="text-lg font-semibold mb-3">Treatment Progress</h2>
          <div className="flex items-center gap-2">
            {treatmentProgress.map((step, index) => (
              <div key={index} className="flex items-center w-full">
                <div className={`px-3 py-1 rounded-full text-xs font-medium ${step.completed ? "bg-green-500 text-white" : "bg-gray-200"}`}>
                  {step.label}
                </div>
                {index < treatmentProgress.length - 1 && (
                  <div className={`flex-1 h-1 ${step.completed ? "bg-green-500" : "bg-gray-200"}`} />
                )}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Lanes */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {renderLane("referral", "Initial Referral & Diagnosis")}
        {renderLane("vitals", "Detailed Vitals")}
        {renderLane("treatment", "Treatment")}
        {renderLane("response", "Response")}
        {renderLane("toxicity", "Toxicity")}
        {renderLane("labs", "Labs")}
        {renderLane("milestones", "Milestones")}
        {renderLane("survivorship", "Survivorship")}
      </div>
    </div>
  );
}
