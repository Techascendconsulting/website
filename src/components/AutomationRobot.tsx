import { useEffect, useState } from 'react';
import { CheckCircle2, FileText, Play, RotateCcw, ScanLine, UserCheck } from 'lucide-react';
import './automation-robot.css';

const steps = [
  { label: 'Read', icon: FileText, description: 'Reading a sample invoice and extracting its reference and total.' },
  { label: 'Check', icon: ScanLine, description: 'Checking whether the required purchase order reference is present.' },
  { label: 'Route', icon: UserCheck, description: 'Sending the invoice to the appropriate queue.' },
];

const samples = {
  complete: { label: 'Complete invoice', order: 'PO-1048', result: 'Sent to routine processing', explanation: 'The required reference is present. The invoice is queued for routine processing. Payment approval stays with the authorised team.' },
  missing: { label: 'Missing purchase order', order: 'Missing', result: 'Sent for human review', explanation: 'The purchase order reference is missing. A person needs to verify the invoice before it can proceed.' },
};

export default function AutomationRobot() {
  const [sample, setSample] = useState<keyof typeof samples>('missing');
  const [step, setStep] = useState(-1);
  const running = step >= 0 && step < steps.length;
  const finished = step === steps.length;
  const data = samples[sample];

  useEffect(() => {
    if (!running) return;
    const timer = window.setTimeout(() => setStep(step + 1), 850);
    return () => window.clearTimeout(timer);
  }, [running, step]);

  return (
    <section className="automation-demo" data-step={step} aria-labelledby="automation-demo-title">
      <header>
        <h3 id="automation-demo-title">Watch the robot process an invoice</h3>
        <p>Interactive simulation using sample data.</p>
      </header>
      <div className="automation-demo__stage" aria-hidden="true">
        <div className="automation-demo__robot"><i /><div className="automation-demo__face"><b /><b /></div><div className="automation-demo__body"><b /></div><div className="automation-demo__arm" /></div>
        <div className="automation-demo__document"><FileText size={21} /><i /><i /><i /><span /></div>
        <div className="automation-demo__track"><i /><i /><i /></div>
      </div>
      <label className="automation-demo__sample">Sample invoice
        <select value={sample} disabled={running} onChange={(event) => {
          setSample(event.target.value === 'complete' ? 'complete' : 'missing');
          setStep(-1);
        }}>
          {Object.entries(samples).map(([key, { label }]) => <option key={key} value={key}>{label}</option>)}
        </select>
      </label>
      <ol className="automation-demo__steps" aria-label="Workflow steps">
        {steps.map(({ label, icon: Icon }, index) => (
          <li key={label} data-complete={step > index} aria-current={step === index ? 'step' : undefined}>
            {step > index ? <CheckCircle2 aria-hidden="true" size={16} /> : <Icon aria-hidden="true" size={16} />}{label}
          </li>
        ))}
      </ol>
      <div className="automation-demo__status" role="status" aria-atomic="true">
        {finished ? <><strong>{data.result}</strong><p>{data.explanation}</p></>
          : running ? <p>{steps[step].description}{step === 1 && <> Reference: {data.order}.</>}</p>
            : <p>Select an invoice, then run the workflow to see how it is routed.</p>}
      </div>
      <button type="button" aria-disabled={running} onClick={() => { if (!running) setStep(0); }}>
        {finished ? <RotateCcw size={18} aria-hidden="true" /> : <Play size={18} aria-hidden="true" />}
        {finished ? 'Run again' : 'Run workflow'}
      </button>
    </section>
  );
}
