export default function View({ users, loading, busy, onOpen, onAdd, onRefresh }) {
  function handleLookup(event) {
    event.preventDefault()
    onOpen(new FormData(event.currentTarget).get('user_id'))
  }

  return (
    <div className="details-body" aria-busy={loading || busy}>
      <form className="lookup-form" onSubmit={handleLookup}>
        <div className="field">
          <label htmlFor="user-id">User ID</label>
          <input id="user-id" name="user_id" type="number" step="1" placeholder="e.g. 1" required />
        </div>
        <button type="submit" disabled={busy || loading}>Find user</button>
      </form>
      <section aria-labelledby="users-heading">
        <div className="directory-heading">
          <h2 id="users-heading">All users</h2>
          <div className="directory-actions">
            <button type="button" className="secondary-button" disabled={busy || loading} onClick={onRefresh}>
              Refresh
            </button>
            <button type="button" disabled={busy || loading} onClick={onAdd}>Add user</button>
          </div>
        </div>
        {loading ? <p role="status">Loading users…</p> : (
          users.length === 0 ? <p>No users to display.</p> : (
            <ul className="user-list">
              {users.map((user) => (
                <li key={user.id}>
                  <div className="user-info">
                    <strong>{user.fullname}</strong>
                    <span>#{user.id} · {user.city} · Age {user.age}</span>
                    <span>{user.email}</span>
                  </div>
                  <button type="button" className="secondary-button" disabled={busy}
                    aria-label={`Edit ${user.fullname}, user ${user.id}`} onClick={() => onOpen(user.id)}>
                    Edit
                  </button>
                </li>
              ))}
            </ul>
          )
        )}
      </section>
    </div>
  )
}
