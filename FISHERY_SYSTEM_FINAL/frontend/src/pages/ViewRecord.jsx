import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import api from '../api.js'
import { IconPrint, Bangka } from '../components/Graphics.jsx'
import { SITE } from '../config.js'

const Row = ({ label, value }) => <><dt>{label}</dt><dd>{value || <span style={{ color: 'var(--muted)' }}>Not recorded</span>}</dd></>
const Group = ({ title, children }) => <section className="fsec detail"><div><h2>{title}</h2></div><dl>{children}</dl></section>
const fullAddress = (r) => [r.street, r.municipality, r.province].filter(Boolean).join(', ') || r.address

export default function ViewRecord() {
  const { id } = useParams()
  const [r, setR] = useState(null)
  const [error, setError] = useState('')
  useEffect(() => { api.get(`/records/${id}`).then((res) => setR(res.data)).catch(() => setError('This record could not be found.')) }, [id])
  if (error) return <div className="alert alert-danger">{error}</div>
  if (!r) return <p>Loading...</p>

  const fullName = [r.firstName, r.middleName, r.surname, r.suffix].filter(Boolean).join(' ')
  const today = new Date().toLocaleDateString('en-PH', { year: 'numeric', month: 'long', day: 'numeric' })
  const address = fullAddress(r)
  return <>
    <div className="page-head no-print">
      <div><h1>{fullName}</h1><p>Registered {r.registrationDate}</p></div>
      <div className="d-flex gap-2">
        <Link className="btn btn-outline-secondary" to="/records">Back to records</Link>
        <button className="btn btn-outline-primary" onClick={() => window.print()}><IconPrint size={18} /> Print</button>
        <Link className="btn btn-primary" to={`/records/${r.id}/edit`}>Edit</Link>
      </div>
    </div>

    <div className="form-panel no-print">
      <Group title="Fisherfolk">
        <Row label="Full name" value={fullName} /><Row label="Date of birth" value={r.dateOfBirth} /><Row label="Gender" value={r.gender} />
        <Row label="Address" value={address} /><Row label="Contact number" value={r.contactNumber} />
        <Row label="Basis of income" value={r.basisOfIncome} /><Row label="Registration date" value={r.registrationDate} />
      </Group>
      <Group title="Permit"><Row label="Permit number" value={r.permitNumber} /><Row label="Permit expiry" value={r.permitExpiry} /></Group>
      <Group title="Fishing boat">
        <Row label="Boat name" value={r.boatName} /><Row label="Boat registration no." value={r.boatRegistrationNo} />
        <Row label="Boat type" value={r.boatType} /><Row label="Boat size" value={r.boatSize} />
        <Row label="Engine make / power" value={r.enginePower} /><Row label="Fishing gear" value={r.fishingGear} />
      </Group>
    </div>

    <div className="print-form print-only">
      <div className="print-header">
        <div className="print-logo"><Bangka size={64} hull="#111" accent="#111" /></div>
        <div className="print-header-left">
          <div className="print-agency">REPUBLIC OF THE PHILIPPINES</div>
          <div className="print-dept">Department of Agriculture</div>
          <div className="print-office">Local Fishery Office — {SITE.place}</div>
          <h1 className="print-title">FISHERY REGISTRATION FORM</h1>
          <div className="print-subtitle">{SITE.name}</div>
        </div>
        <div className="print-photo-box"><div className="photo-placeholder"><span>2×2</span><span>PICTURE</span><span className="photo-note">within 6 months</span></div></div>
      </div>
      <div className="print-meta">
        <div><strong>Transaction Code:</strong> FR-{String(r.id).padStart(6, '0')}</div>
        <div><strong>Date Generated:</strong> {today}</div>
        <div><strong>Registration Date:</strong> {r.registrationDate || '—'}</div>
      </div>
      <div className="print-section">
        <div className="print-section-title">PART I — PERSONAL INFORMATION</div>
        <table className="print-table"><tbody>
          <tr><td className="label">Surname</td><td className="value">{r.surname || '—'}</td><td className="label">Suffix</td><td className="value">{r.suffix || '—'}</td></tr>
          <tr><td className="label">First Name</td><td className="value">{r.firstName || '—'}</td><td className="label">Middle Name</td><td className="value">{r.middleName || '—'}</td></tr>
          <tr><td className="label">Date of Birth</td><td className="value">{r.dateOfBirth || '—'}</td><td className="label">Gender</td><td className="value">{r.gender || '—'}</td></tr>
          <tr><td className="label">Street / Sitio</td><td className="value">{r.street || r.address || '—'}</td><td className="label">Municipality</td><td className="value">{r.municipality || '—'}</td></tr>
          <tr><td className="label">Province</td><td className="value">{r.province || '—'}</td><td className="label">Contact Number</td><td className="value">{r.contactNumber || '—'}</td></tr>
          <tr><td className="label">Basis of Income</td><td className="value" colSpan={3}>{r.basisOfIncome || '—'}</td></tr>
        </tbody></table>
      </div>
      <div className="print-section">
        <div className="print-section-title">PART II — PERMIT INFORMATION</div>
        <table className="print-table"><tbody><tr><td className="label">Permit Number</td><td className="value">{r.permitNumber || '—'}</td><td className="label">Permit Expiry</td><td className="value">{r.permitExpiry || '—'}</td></tr></tbody></table>
      </div>
      <div className="print-section">
        <div className="print-section-title">PART III — FISHING BOAT AND GEAR</div>
        <table className="print-table"><tbody>
          <tr><td className="label">Boat Name</td><td className="value">{r.boatName || '—'}</td><td className="label">Registration No.</td><td className="value">{r.boatRegistrationNo || '—'}</td></tr>
          <tr><td className="label">Boat Type</td><td className="value">{r.boatType || '—'}</td><td className="label">Boat Size</td><td className="value">{r.boatSize || '—'}</td></tr>
          <tr><td className="label">Engine Make / Power</td><td className="value">{r.enginePower || '—'}</td><td className="label">Fishing Gear</td><td className="value">{r.fishingGear || '—'}</td></tr>
        </tbody></table>
      </div>
      <div className="print-footer">
        <div className="print-cert"><p>I hereby certify that the information above is true and correct to the best of my knowledge.</p>
          <div className="sign-row"><div className="sign-box"><div className="sign-line" />Signature of Registrant</div><div className="sign-box"><div className="sign-line" />Date Signed</div><div className="sign-box"><div className="sign-line" />Validated by (Fishery Personnel)</div></div>
        </div>
        <div className="print-stub"><strong>{SITE.short} — Client’s Copy</strong><div>Name of Enrollee: {fullName}</div><div>Transaction Code: FR-{String(r.id).padStart(6, '0')}</div><div className="stub-note">Keep this copy. Present it when updating your record.</div></div>
      </div>
    </div>
  </>
}