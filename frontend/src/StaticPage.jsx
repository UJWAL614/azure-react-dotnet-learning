import { useState } from 'react'
import './StaticPage.css'

function StaticPage() {
  const [submittedName, setSubmittedName] = useState('')

  function handleSubmit(event) {
    event.preventDefault()
    const form = event.currentTarget
    setSubmittedName(new FormData(form).get('name'))
    form.reset()
  }

  return (
    <section id="center">
      <h1>Application is running</h1>

      <form className="form" onSubmit={handleSubmit}>
        <label>
          Name
          <input name="name" type="text" autoComplete="name" required />
        </label>
        <label>
          Email
          <input name="email" type="email" autoComplete="email" required />
        </label>
        <label>
          Message
          <textarea name="message" rows="4" required />
        </label>
        <button type="submit">Submit</button>
      </form>

      {submittedName && <p role="status">Thanks, {submittedName}!</p>}
    </section>
  )
}

export default StaticPage
