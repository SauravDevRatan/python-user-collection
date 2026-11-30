import { useEffect, useState } from 'react'
import Form from './Form.jsx'
import View from './View.jsx'

async function requestUsers(path, options, successMessage = 'success') {
  const response = await fetch(`/api${path}`, options)
  if (!response.ok) {
    throw new Error(`Request failed (HTTP ${response.status}).`)
  }

  const result = await response.json()
  if (result.msg !== successMessage) {
    throw new Error(result.msg === 'data not found' || result.msg === 'user not found'
      ? 'No user found with that ID.'
      : 'The server could not complete the request.')
  }

  return result.data
}

export default function Home() {
  const [users, setUsers] = useState([])
  const [form, setForm] = useState(null)
  const editing = form?.user
  const [loading, setLoading] = useState(true)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')
  const [reload, setReload] = useState(0)

  useEffect(() => {
    const controller = new AbortController()
    const { signal } = controller
    requestUsers('/view_all_data', { signal })
      .then(setUsers)
      .catch(() => {
        if (!signal.aborted) setError('Could not load users. Check that FastAPI is running and try again.')
      })
      .finally(() => {
        if (!signal.aborted) setLoading(false)
      })
    return () => controller.abort()
  }, [reload])

  async function openUser(id) {
    setBusy(true)
    setError('')
    setNotice('')
    try {
      const [user] = await requestUsers(`/retrive?user_id=${encodeURIComponent(id)}`)
      setForm({ user })
    } catch (error) {
      setError(error.message)
    } finally {
      setBusy(false)
    }
  }

  function openCreateForm() {
    setError('')
    setNotice('')
    setForm({ user: null })
  }

  async function saveUser(values) {
    setBusy(true)
    setError('')
    try {
      const path = editing ? `/update?user_id=${encodeURIComponent(editing.id)}` : '/create'
      const saved = await requestUsers(path, {
        method: editing ? 'PUT' : 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
      }, editing ? 'success' : 'Your data has been appended')
      setUsers((current) => current.some((user) => user.id === saved.id)
        ? current.map((user) => user.id === saved.id ? saved : user)
        : [...current, saved])
      setNotice(editing ? `Updated user #${saved.id}.` : `Created user #${saved.id}.`)
      setForm(null)
    } catch (error) {
      setError(error.message)
    } finally {
      setBusy(false)
    }
  }

  return (
    <main className="details-card">
      <header className="details-header">
        <h1>{form ? (editing ? 'Edit user' : 'Add user') : 'User directory'}</h1>
        <p>{editing ? `User #${editing.id}` : form ? 'Enter the new user’s details.' : 'Add a user or find an existing one.'}</p>
      </header>
      {error && <p className="feedback feedback-error" role="alert">{error}</p>}
      {notice && <p className="feedback" role="status">{notice}</p>}
      {form
        ? <Form key={editing?.id ?? 'new'} user={editing} busy={busy} onSave={saveUser} onCancel={() => {
            setError('')
            setForm(null)
          }} />
        : <View users={users} loading={loading} busy={busy} onOpen={openUser} onAdd={openCreateForm} onRefresh={() => {
            setError('')
            setNotice('')
            setLoading(true)
            setReload((value) => value + 1)
          }} />}
    </main>
  )
}
