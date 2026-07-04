import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { createItem } from '../api'

function ItemForm() {
  const navigate = useNavigate()
  const [name, setName] = useState('')
  const [description, setDescription] = useState('')
  const [nameError, setNameError] = useState<string | null>(null)
  const [submitError, setSubmitError] = useState<string | null>(null)
  const [submitting, setSubmitting] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    // Prevent the default form submission behavior.
    e.preventDefault()

    setSubmitError(null)

    // Client-side validation: name is required.
    if (!name.trim()) {
      setNameError('Name is required')
      return
    }
    setNameError(null)

    setSubmitting(true)
    try {
      await createItem({
        name: name.trim(),
        description: description.trim() || undefined,
      })
      // Navigate back to the list, which re-fetches on mount.
      navigate('/')
    } catch (err) {
      setSubmitError((err as Error).message)
      setSubmitting(false)
    }
  }

  return (
    <section>
      <header>
        <h1 style={{ display: 'flex' }}>New Item</h1>
      </header>

      <form onSubmit={handleSubmit} style={{ display: 'grid', gap: '1rem', maxWidth: 400 }}>
        <label style={{ display: 'flex', flexDirection: 'column', textAlign: 'left'  }}>
          Name
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            aria-invalid={nameError ? true : undefined}
          />
          {nameError && (
            <span style={{ color: 'crimson', fontSize: '0.85rem' }}>{nameError}</span>
          )}
        </label>

        <label style={{ display: 'flex', flexDirection: 'column', textAlign: 'left' }}>
          Description
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={3}
          />
        </label>

        {submitError && <p style={{ color: 'crimson', textAlign: 'left' }}>Error: {submitError}</p>}

        <div style={{ display: 'flex', gap: '0.5rem' }}>
          <button type="submit" disabled={submitting}>
            {submitting ? 'Saving...' : 'Save'}
          </button>
          <button type="button" onClick={() => navigate('/')} disabled={submitting}>
            Cancel
          </button>
        </div>
      </form>
    </section>
  )
}

export default ItemForm
