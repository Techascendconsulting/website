import { useEffect, useState } from 'react';
import { CheckCircle2, FileText, Play, RotateCcw, ScanLine, UserCheck } from 'lucide-react';
import './automation-robot.css';

const steps = [
  { label: 'Read', icon: FileText },
  { label: 'Check', icon: ScanLine },
  { label: 'Route', icon: UserCheck },
];

const samples = {
  complete: { label: 'Matching invoice', reference: 'INV-301', order: 'PO-1048', total: 48000 },
  missing: { label: 'Missing purchase order', reference: 'INV-302', order: '', total: 48000 },
  mismatch: { label: 'Amount exceeds purchase order', reference: 'INV-303', order: 'PO-1048', total: 54000 },
};

const pounds = new Intl.NumberFormat('en-GB', { style: 'currency', currency: 'GBP' });
const money = (pence: number) => pounds.format(pence / 100);
const purchaseOrders: Partial<Record<string, number>> = { 'PO-1048': 48000 };

export default function AutomationRobot() {
  const [sample, setSample] = useState<keyof typeof samples>('missing');
  const [step, setStep] = useState(-1);
  const running = step >= 0 && step < steps.length;
  const finished = step === steps.length;
  const invoice = samples[sample];
  const orderTotal = purchaseOrders[invoice.order];
  const issue = !invoice.order ? 'The invoice has no purchase order reference.'
    : orderTotal === undefined ? 'The purchase order reference could not be matched.'
    : invoice.total !== orderTotal ? `The invoice total differs from the purchase order by ${money(Math.abs(invoice.total - orderTotal))}.`
    : '';
  const messages = [
    `Reading ${invoice.reference} and extracting the purchase order reference and invoice total.`,
    issue || `Matched ${invoice.order}. Both totals are ${money(invoice.total)}.`,
    issue ? 'Routing the invoice to accounts payable for review.' : 'Routing the matched invoice to the routine processing queue.',
  ];

  useEffect(() => {
    if (!running) return;
    const timer = window.setTimeout(() => setStep(step + 1), 1250);
    return () => window.clearTimeout(timer);
  }, [running, step]);

  return (
    <section className="automation-demo" data-step={step} aria-labelledby="automation-demo-title">
      <header>
        <h3 id="automation-demo-title">Watch the robot process an invoice</h3>
        <p>Simulation using sample invoices and a purchase order register.</p>
      </header>
      <div className="automation-demo__stage" aria-hidden="true">
        <div className="automation-demo__robot"><i /><div className="automation-demo__face"><b /><b /></div><div className="automation-demo__body"><b /></div><div className="automation-demo__arm" /></div>
        <div className="automation-demo__document"><FileText size={21} /><i /><i /><i /><span /></div>
        <div className="automation-demo__track"><i /><i /><i /></div>
      </div>
      <label className="automation-demo__sample">Sample invoice
        <select value={sample} disabled={running} onChange={(event) => {
          const value = event.target.value;
          if (value === 'complete' || value === 'missing' || value === 'mismatch') setSample(value);
          setStep(-1);
        }}>
          {Object.entries(samples).map(([key, { label }]) => <option key={key} value={key}>{label}</option>)}
        </select>
      </label>
      <dl className="automation-demo__facts">
        <div><dt>Invoice number</dt><dd>{invoice.reference}</dd></div>
        <div><dt>Invoice total</dt><dd>{money(invoice.total)}</dd></div>
        <div><dt>Purchase order on invoice</dt><dd>{invoice.order || 'Missing'}</dd></div>
        <div><dt>Registered purchase order total</dt><dd>{step < 1 ? 'Awaiting check' : orderTotal === undefined ? 'No match' : money(orderTotal)}</dd></div>
      </dl>
      <ol className="automation-demo__steps" aria-label="Workflow steps">
        {steps.map(({ label, icon: Icon }, index) => (
          <li key={label} data-complete={step > index} aria-current={step === index ? 'step' : undefined}>
            {step > index ? <CheckCircle2 aria-hidden="true" size={16} /> : <Icon aria-hidden="true" size={16} />}{label}
          </li>
        ))}
      </ol>
      <div className="automation-demo__status" role="status" aria-atomic="true">
        {finished ? <>
          <strong>{issue ? 'Sent for human review' : 'Sent to routine processing'}</strong>
          <p>{issue ? `${issue} Accounts payable must verify it before it can proceed.` : `Purchase order ${invoice.order} matches the invoice total of ${money(invoice.total)}. Payment approval stays with the authorised team.`}</p>
        </> : running ? <p>{messages[step]}</p> : <p>Run the workflow to check the invoice against the sample purchase order register.</p>}
      </div>
      <button type="button" aria-disabled={running} onClick={() => { if (!running) setStep(0); }}>
        {finished ? <RotateCcw size={18} aria-hidden="true" /> : <Play size={18} aria-hidden="true" />}
        {finished ? 'Run again' : 'Run workflow'}
      </button>
    </section>
  );
}
