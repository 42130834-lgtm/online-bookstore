import { useState } from 'react'
import '../styles/PasswordInput.css'

// A password box with a Show / Hide button. It takes the same props as <input>.
export default function PasswordInput(props) {
  const [visible, setVisible] = useState(false)

  return (
    <div className="password-box">
      <input {...props} type={visible ? 'text' : 'password'} />
      <button
        type="button"
        aria-label={visible ? 'Hide password' : 'Show password'}
        onClick={() => setVisible(!visible)}
      >
        {visible ? 'Hide' : 'Show'}
      </button>
    </div>
  )
}
