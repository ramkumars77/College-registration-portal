import { useEffect, useState } from 'react'

const emptyCollege = {
  cname: '',
  ccode: '',
  ctype: 'ENGINEERING',
  address: '',
  city: '',
  state: '',
  email: '',
  number: ''
}

const navigation = [
  { id: 'dashboard', label: 'Dashboard', icon: '⌂' },
  { id: 'register', label: 'College Form', icon: '+' },
  { id: 'colleges', label: 'Registered Colleges', icon: '▤' }
]

function App() {
  const [college, setCollege] = useState(emptyCollege)
  const [colleges, setColleges] = useState([])
  const [editingId, setEditingId] = useState(null)
  const [activePage, setActivePage] = useState('dashboard')
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  useEffect(() => {
    loadColleges()
  }, [])

  useEffect(() => {
    document.documentElement.classList.toggle('hide-page-scrollbar', activePage === 'register' || activePage === 'colleges')
    return () => document.documentElement.classList.remove('hide-page-scrollbar')
  }, [activePage])

  async function loadColleges() {
    try {
      const response = await fetch('/api/colleges')
      if (!response.ok) throw new Error('Unable to load colleges')
      setColleges(await response.json())
      setError('')
    } catch (err) {
      setError(err.message)
    }
  }

  function updateField(event) {
    const { name, value } = event.target
    setCollege((current) => ({ ...current, [name]: value }))
    setSuccess('')
  }

  async function saveCollege(event) {
    event.preventDefault()
    setError('')
    setSuccess('')
    const savedCollege = {
      collegeName: college.cname.trim(),
      collegeCode: college.ccode.trim(),
      collegeType: college.ctype,
      address: college.address.trim(),
      city: college.city.trim(),
      state: college.state.trim(),
      email: college.email.trim(),
      contactNumber: college.number.trim()
    }

    try {
      const response = await fetch(
        editingId === null ? '/api/colleges' : `/api/colleges/${editingId}`,
        {
          method: editingId === null ? 'POST' : 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(savedCollege)
        }
      )

      if (!response.ok) {
        const message = await response.text()
        throw new Error(message || 'Unable to save college')
      }

      const wasEditing = editingId !== null
      setCollege(emptyCollege)
      setEditingId(null)
      setActivePage('colleges')
      await loadColleges()
      setSuccess(wasEditing ? 'College updated successfully!' : 'College registered successfully!')
    } catch (err) {
      setError(err.message)
    }
  }

  function editCollege(item) {
    setSuccess('')
    setEditingId(item.id)
    setCollege({
      cname: item.collegeName,
      ccode: item.collegeCode,
      ctype: item.collegeType,
      address: item.address,
      city: item.city,
      state: item.state,
      email: item.email,
      number: item.contactNumber
    })
    setActivePage('register')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  function cancelEdit() {
    setEditingId(null)
    setCollege(emptyCollege)
    setSuccess('')
    setActivePage('colleges')
  }

  async function deleteCollege(id) {
    if (!window.confirm('Delete this record?')) return
    try {
      const response = await fetch(`/api/colleges/${id}`, { method: 'DELETE' })
      if (!response.ok) throw new Error('Unable to delete college')
      await loadColleges()
      if (editingId === id) {
        setEditingId(null)
        setCollege(emptyCollege)
      }
      setSuccess('College deleted successfully!')
    } catch (err) {
      setError(err.message)
    }
  }

  const registrationForm = (
    <form onSubmit={saveCollege} className="registration-form">
      <div className="form-grid">
        <FormField label="COLLEGE NAME:" name="cname" value={college.cname} onChange={updateField} placeholder="ENTER COLLEGE NAME" required />
        <FormField label="COLLEGE CODE:" name="ccode" value={college.ccode} onChange={updateField} placeholder="ENTER COLLEGE CODE" required />

        <div className="field">
          <label htmlFor="ctype">COLLEGE TYPE:</label>
          <select id="ctype" name="ctype" value={college.ctype} onChange={updateField}>
            <option value="ENGINEERING">ENGINEERING</option>
            <option value="ARTS">ARTS</option>
            <option value="MEDICAL">MEDICAL</option>
          </select>
        </div>

        <div className="field">
          <label htmlFor="address">ADDRESS:</label>
          <textarea id="address" name="address" rows="3" value={college.address} onChange={updateField} placeholder="ENTER COLLEGE ADDRESS" />
        </div>

        <FormField label="CITY:" name="city" value={college.city} onChange={updateField} placeholder="ENTER CITY" />
        <FormField label="STATE:" name="state" value={college.state} onChange={updateField} placeholder="ENTER STATE" />
        <FormField label="COLLEGE E-MAIL:" name="email" type="email" value={college.email} onChange={updateField} placeholder="ENTER COLLEGE E-MAIL" required />
        <FormField label="CONTACT NUMBER:" name="number" type="tel" value={college.number} onChange={updateField} placeholder="ENTER CONTACT NUMBER" required />
      </div>

      <div className="actions">
        <button type="submit">{editingId ? 'UPDATE COLLEGE' : 'REGISTER COLLEGE'}</button>
        {editingId && <button type="button" className="cancel-button" onClick={cancelEdit}>Cancel</button>}
      </div>
    </form>
  )

  const collegeTypeCounts = [
    { label: 'Engineering', type: 'ENGINEERING', color: 'engineering' },
    { label: 'Arts', type: 'ARTS', color: 'arts' },
    { label: 'Medical', type: 'MEDICAL', color: 'medical' }
  ].map((type) => ({
    ...type,
    count: colleges.filter((item) => item.collegeType === type.type).length
  }))
  const maximumTypeCount = Math.max(...collegeTypeCounts.map((type) => type.count), 0)

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <a className="brand" href="#" onClick={(event) => { event.preventDefault(); setActivePage('dashboard') }}>
          <span className="brand-mark">C</span>
          <span>College<span className="brand-light">Portal</span></span>
        </a>

        <p className="nav-caption">WORKSPACE</p>
        <nav className="sidebar-nav" aria-label="Main navigation">
          {navigation.map((item) => (
            <button
              key={item.id}
              type="button"
              className={activePage === item.id ? 'nav-item active' : 'nav-item'}
              aria-current={activePage === item.id ? 'page' : undefined}
              onClick={() => {
                setActivePage(item.id)
                setError('')
                setSuccess('')
              }}
            >
              <span className="nav-icon" aria-hidden="true">{item.icon}</span>
              {item.label}
              {item.id === 'colleges' && <span className="nav-count">{colleges.length}</span>}
            </button>
          ))}
        </nav>

        <div className="sidebar-footer">
          <span className="status-indicator" />
          College management
        </div>
      </aside>

      <main className="main-panel">
        <header className="topbar">
          <div>
            <p className="eyebrow">COLLEGE MANAGEMENT</p>
            <h1>{activePage === 'colleges' ? 'Registered Colleges' : activePage === 'register' ? (editingId ? 'Edit College' : 'College Form') : 'Dashboard'}</h1>
          </div>
          {activePage === 'register' ? (
            <button type="button" className="topbar-action" onClick={() => setActivePage('colleges')}>
              Registered Colleges
            </button>
          ) : (
            <button type="button" className="topbar-action" onClick={() => { setCollege(emptyCollege); setEditingId(null); setActivePage('register') }}>
              <span aria-hidden="true">+</span> Add college
            </button>
          )}
        </header>

        {error && <div className="error-message" role="alert">{error}</div>}
        {success && <div className="success-message" role="status">{success}</div>}

        {activePage === 'dashboard' && (
          <>
            <section className="welcome-panel">
              <div>
                <p className="eyebrow">OVERVIEW</p>
                <h2>Welcome to your dashboard</h2>
                <p>Review college registrations by type and manage your college directory.</p>
              </div>
              <button type="button" className="outline-button" onClick={() => setActivePage('colleges')}>
                View college directory <span aria-hidden="true">→</span>
              </button>
            </section>

            <section className="stats-grid" aria-label="College statistics">
              <article className="stat-card">
                <span className="stat-icon blue">▤</span>
                <div><p>Total colleges</p><strong>{colleges.length}</strong></div>
              </article>
              <article className="stat-card">
                <span className="stat-icon green">E</span>
                <div><p>Engineering</p><strong>{colleges.filter((item) => item.collegeType === 'ENGINEERING').length}</strong></div>
              </article>
              <article className="stat-card">
                <span className="stat-icon purple">A</span>
                <div><p>Arts</p><strong>{colleges.filter((item) => item.collegeType === 'ARTS').length}</strong></div>
              </article>
              <article className="stat-card">
                <span className="stat-icon green">M</span>
                <div><p>Medical</p><strong>{colleges.filter((item) => item.collegeType === 'MEDICAL').length}</strong></div>
              </article>
            </section>

            <section className="content-card chart-card" aria-labelledby="college-type-chart-title">
              <div className="section-heading">
                <div>
                  <p className="eyebrow">REGISTRATION SUMMARY</p>
                  <h2 id="college-type-chart-title">Colleges by type</h2>
                  <p>Number of registered colleges in each category.</p>
                </div>
              </div>
              <div className="bar-chart" role="list">
                {collegeTypeCounts.map((type) => (
                  <div className="bar-row" role="listitem" key={type.type}>
                    <span className="bar-label">{type.label}</span>
                    <div className="bar-track" aria-hidden="true">
                      <div
                        className={`bar-fill ${type.color}`}
                        style={{ width: `${maximumTypeCount === 0 ? 0 : (type.count / maximumTypeCount) * 100}%` }}
                      />
                    </div>
                    <strong className="bar-value">{type.count}</strong>
                  </div>
                ))}
              </div>
            </section>
          </>
        )}

        {activePage === 'register' && (
          <section className="content-card">
            <div className="section-heading">
              <div>
                <p className="eyebrow">{editingId ? 'UPDATE RECORD' : 'NEW ENTRY'}</p>
                <h2>{editingId ? 'Edit college details' : 'College registration form'}</h2>
                <p>Complete the details below to {editingId ? 'update this college.' : 'register a college.'}</p>
              </div>
            </div>
            {registrationForm}
          </section>
        )}

        {activePage === 'colleges' && (
          <section className="content-card table-card">
            <div className="section-heading">
              <div>
                <p className="eyebrow">DIRECTORY</p>
                <h2>All registered colleges</h2>
                <p>{colleges.length} {colleges.length === 1 ? 'college' : 'colleges'} in your directory</p>
              </div>
            </div>
            <div className="table-scroll">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>College Name</th><th>Code</th><th>Type</th><th>Address</th>
                    <th>City</th><th>State</th><th>Email</th><th>Contact</th><th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {colleges.map((item) => (
                    <tr key={item.id}>
                      <td className="col-name">{item.collegeName}</td>
                      <td>{item.collegeCode}</td>
                      <td><span className="type-badge">{item.collegeType}</span></td>
                      <td className="col-address">{item.address}</td>
                      <td>{item.city}</td>
                      <td>{item.state}</td>
                      <td className="col-email">{item.email}</td>
                      <td className="col-contact">{item.contactNumber}</td>
                      <td className="col-actions">
                        <button type="button" className="btn-edit" onClick={() => editCollege(item)}>Edit</button>
                        <button type="button" className="btn-delete" onClick={() => deleteCollege(item.id)}>Delete</button>
                      </td>
                    </tr>
                  ))}
                  {colleges.length === 0 && (
                    <tr><td colSpan="9" className="empty-state">No colleges have been registered yet.</td></tr>
                  )}
                </tbody>
              </table>
            </div>
          </section>
        )}
      </main>
    </div>
  )
}

function FormField({ label, name, type = 'text', value, onChange, placeholder, required = false }) {
  return (
    <div className="field">
      <label htmlFor={name}>{label}</label>
      <input id={name} name={name} type={type} value={value} onChange={onChange} placeholder={placeholder} required={required} />
    </div>
  )
}

export default App
