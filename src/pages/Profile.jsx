import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useStore } from '../store/useStore'

export default function Profile() {
  const { user, profile, saveProfile } = useStore()
  const nav = useNavigate()
  const [form, setForm] = useState({
    name: profile?.name || user?.name || '',
    age: profile?.age || '',
    gender: profile?.gender || '',
    weight: profile?.weight || '',
    height: profile?.height || '',
  })

  useEffect(() => {
    if (profile) setForm(f => ({ ...f, ...profile }))
  }, [profile])

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value })

  const submit = async (e) => {
    e.preventDefault()
    try {
      await saveProfile({
        name: form.name.trim(),
        age: Number(form.age),
        gender: form.gender,
        weight: Number(form.weight),
        height: Number(form.height),
      })
      nav(profile ? '/tracker' : '/goals')
    } catch (err) {
      console.error(err)
      alert('Could not save profile. Please try again.')
    }
  }

  const valid = form.name && form.age && form.gender && form.weight && form.height

  return (
    <div className="max-w-xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold">Your profile</h1>
      <p className="text-slate-500 mt-1">We use these to personalize calorie estimates. Stored locally on your device.</p>

      <form onSubmit={submit} className="card mt-6 space-y-4">
        <div>
          <label className="label">Name</label>
          <input className="input" value={form.name} onChange={set('name')} required />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="label">Age</label>
            <input className="input" type="number" min="1" max="120" value={form.age} onChange={set('age')} required />
          </div>
          <div>
            <label className="label">Gender</label>
            <select className="input" value={form.gender} onChange={set('gender')} required>
              <option value="">Select</option>
              <option value="male">Male</option>
              <option value="female">Female</option>
              <option value="other">Other</option>
              <option value="prefer-not">Prefer not to say</option>
            </select>
          </div>
          <div>
            <label className="label">Weight (kg)</label>
            <input className="input" type="number" min="20" max="300" step="0.1" value={form.weight} onChange={set('weight')} required />
          </div>
          <div>
            <label className="label">Height (cm)</label>
            <input className="input" type="number" min="80" max="250" value={form.height} onChange={set('height')} required />
          </div>
        </div>
        <button type="submit" disabled={!valid} className="btn-primary w-full disabled:opacity-50">
          {profile ? 'Save changes' : 'Save & set goals'}
        </button>
      </form>
    </div>
  )
}
