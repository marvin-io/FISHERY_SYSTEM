import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import api from '../api.js'
import { IconPrint } from '../components/Graphics.jsx'
import { SITE } from '../config.js'

const Row = ({ label, value }) => (
  <>
    <dt>{label}</dt>
    <dd>{value || <span style={{ color: 'var(--muted)' }}>Not recorded</span>}</dd>
  </>
)

const Group = ({ title, children }) => (
  <section className="fsec detail">
    <div><h2>{title}</h2></div>
    <dl>{children}</dl>
  </section>
)

export default function ViewRecord() {
  const { id } = useParams()
  const [r, setR] = useState(null)
  const [error, setError] = useState('')

  useEffect(() => {
    api.get(`/records/${id}`).then((res) => setR(res.data)).catch(() => setError('This record could not be found.'))
  }, [id])

  if (error) return <div className="alert alert-danger">{error}</div>
  if (!r) return <p>Loading...</p>

  const fullName = [r.firstName, r.middleName, r.surname].filter(Boolean).join(' ')
  const today = new Date().toLocaleDateString('en-PH', { year: 'numeric', month: 'long', day: 'numeric' })

  return (
    <>
      {/* Screen-only controls */}
      <div className="page-head no-print">
        <div>
          <h1>{r.firstName} {r.middleName} {r.surname}</h1>
          <p>Registered {r.registrationDate}</p>
        </div>
        <div className="d-flex gap-2">
          <Link className="btn btn-outline-secondary" to="/records">Back to records</Link>
          <button className="btn btn-outline-primary" onClick={() => window.print()}><IconPrint size={18} /> Print</button>
          <Link className="btn btn-primary" to={`/records/${r.id}/edit`}>Edit</Link>
        </div>
      </div>

      {/* Screen view (normal detail) */}
      <div className="form-panel no-print">
        <Group title="Fisherfolk">
          <Row label="Address" value={r.address} />
          <Row label="Contact number" value={r.contactNumber} />
          <Row label="Registration date" value={r.registrationDate} />
        </Group>
        <Group title="Permit">
          <Row label="Permit number" value={r.permitNumber} />
          <Row label="Permit expiry" value={r.permitExpiry} />
        </Group>
        <Group title="Fishing boat">
          <Row label="Boat name" value={r.boatName} />
          <Row label="Boat registration no." value={r.boatRegistrationNo} />
          <Row label="Boat type" value={r.boatType} />
        </Group>
        <Group title="Gear and activity">
          <Row label="Fishing gear" value={r.fishingGear} />
          <Row label="Fishing activity" value={r.fishingActivity} />
          <Row label="Fishing area" value={r.fishingArea} />
        </Group>
      </div>

      {/* ========== PRINT LAYOUT (RSBSA-inspired form) ========== */}
      <div className="print-form print-only">
        <div className="print-header">
          <div className="print-header-left">
            <div className="print-agency">REPUBLIC OF THE PHILIPPINES</div>
            <div className="print-dept">Department of Agriculture</div>
            <div className="print-office">Local Fishery Office — {SITE.place}</div>
            <h1 className="print-title">FISHERY REGISTRATION FORM</h1>
            <div className="print-subtitle">{SITE.name}</div>
          </div>
          <div className="print-photo-box">
            <div className="photo-placeholder">
              <span>2×2</span>
              <span>PICTURE</span>
              <span className="photo-note">within 6 months</span>
            </div>
          </div>
        </div>

        <div className="print-meta">
          <div><strong>Transaction Code:</strong> FR-{String(r.id).padStart(6, '0')}</div>
          <div><strong>Date Generated:</strong> {today}</div>
          <div><strong>Registration Date:</strong> {r.registrationDate || '—'}</div>
        </div>

        {/* PART 1 — Personal Information */}
        <div className="print-section">
          <div className="print-section-title">PART I — PERSONAL INFORMATION</div>
          <table className="print-table">
            <tbody>
              <tr>
                <td className="label">Surname</td>
                <td className="value" colSpan={2}>{r.surname || '—'}</td>
                <td className="label">First Name</td>
                <td className="value" colSpan={2}>{r.firstName || '—'}</td>
              </tr>
              <tr>
                <td className="label">Middle Name</td>
                <td className="value" colSpan={2}>{r.middleName || '—'}</td>
                <td className="label">Contact Number</td>
                <td className="value" colSpan={2}>{r.contactNumber || '—'}</td>
              </tr>
              <tr>
                <td className="label">Permanent Address</td>
                <td className="value" colSpan={5}>{r.address || '—'}</td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* PART 2 — Permit */}
        <div className="print-section">
          <div className="print-section-title">PART II — PERMIT INFORMATION</div>
          <table className="print-table">
            <tbody>
              <tr>
                <td className="label">Permit Number</td>
                <td className="value">{r.permitNumber || '—'}</td>
                <td className="label">Permit Expiry</td>
                <td className="value">{r.permitExpiry || '—'}</td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* PART 3 — Boat */}
        <div className="print-section">
          <div className="print-section-title">PART III — FISHING BOAT</div>
          <table className="print-table">
            <tbody>
              <tr>
                <td className="label">Boat Name</td>
                <td className="value">{r.boatName || '—'}</td>
                <td className="label">Registration No.</td>
                <td className="value">{r.boatRegistrationNo || '—'}</td>
              </tr>
              <tr>
                <td className="label">Boat Type</td>
                <td className="value" colSpan={3}>{r.boatType || '—'}</td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* PART 4 — Livelihood / Gear */}
        <div className="print-section">
          <div className="print-section-title">PART IV — LIVELIHOOD PROFILE (FISHER)</div>
          <table className="print-table">
            <tbody>
              <tr>
                <td className="label">Fishing Gear</td>
                <td className="value">{r.fishingGear || '—'}</td>
                <td className="label">Fishing Activity</td>
                <td className="value">{r.fishingActivity || '—'}</td>
              </tr>
              <tr>
                <td className="label">Fishing Area</td>
                <td className="value" colSpan={3}>{r.fishingArea || '—'}</td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Footer / Certification */}
        <div className="print-footer">
          <div className="print-cert">
            <p>I hereby certify that the information above is true and correct to the best of my knowledge.</p>
            <div className="sign-row">
              <div className="sign-box">
                <div className="sign-line" />
                <div>Signature of Registrant</div>
              </div>
              <div className="sign-box">
                <div className="sign-line" />
                <div>Date Signed</div>
              </div>
              <div className="sign-box">
                <div className="sign-line" />
                <div>Validated by (Fishery Personnel)</div>
              </div>
            </div>
          </div>
          <div className="print-stub">
            <strong>{SITE.short} — Client’s Copy</strong>
            <div>Name of Enrollee: {fullName}</div>
            <div>Transaction Code: FR-{String(r.id).padStart(6, '0')}</div>
            <div className="stub-note">Keep this copy. Present it when updating your record.</div>
          </div>
        </div>
      </div>
    </>
  )
}
