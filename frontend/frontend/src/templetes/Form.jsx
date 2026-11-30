export default function Form({ user, busy, onSave, onCancel }) {
  function handleSubmit(event) {
    event.preventDefault()
    const form = event.currentTarget
    const values = new FormData(form)
    const fullname = values.get('fullname').trim()
    const city = values.get('city').trim()

    for (const [field, value, message] of [
      ['fullname', fullname, 'Enter the full name.'],
      ['city', city, 'Enter the city.'],
    ]) {
      if (!value) {
        const input = form.elements.namedItem(field)
        input.setCustomValidity(message)
        input.reportValidity()
        return
      }
    }

    onSave({
      fullname,
      email: values.get('email').trim(),
      age: Number(values.get('age')),
      city,
    })
  }

  function clearValidation(event) {
    event.currentTarget.setCustomValidity('')
  }

  return (
    <form className="details-body" onSubmit={handleSubmit} aria-busy={busy}>
      <fieldset className="edit-fields" disabled={busy}>
        <div className="field">
          <label htmlFor="full-name">Full name</label>
          <input id="full-name" name="fullname" defaultValue={user?.fullname} onInput={clearValidation} required />
        </div>
        <div className="field">
          <label htmlFor="email">Email address</label>
          <input id="email" name="email" type="email" defaultValue={user?.email} required />
        </div>
        <div className="edit-row">
          <div className="field">
            <label htmlFor="age">Age</label>
            <input id="age" name="age" type="number" min="0" step="1" defaultValue={user?.age} required />
          </div>
          <div className="field">
            <label htmlFor="city">City</label>
            <input id="city" name="city" defaultValue={user?.city} onInput={clearValidation} required />
          </div>
        </div>
      </fieldset>
      <footer className="details-actions edit-actions">
        <button type="button" className="secondary-button" disabled={busy} onClick={onCancel}>Cancel</button>
        <button type="submit" disabled={busy}>{busy ? 'Saving…' : user ? 'Save changes' : 'Create user'}</button>
      </footer>
    </form>
  )
}
