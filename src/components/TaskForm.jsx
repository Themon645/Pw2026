import { useState } from 'react'

function TaskForm({ onAddTask }) {
  const [title, setTitle] = useState('')
  const [priority, setPriority] = useState('Sedang')

  const terlaluPanjang = title.length > 60
  const tidakValid = title.trim() === '' || terlaluPanjang

  const handleSubmit = (event) => {
    event.preventDefault()
    if (tidakValid) return

    onAddTask({
      id: Date.now(),
      title: title.trim(),
      priority,
      completed: false,
    })

    setTitle('')
    setPriority('Sedang')
  }

  return (
    <form onSubmit={handleSubmit}>
      <div className="baris">
        <input
          className="input"
          type="text"
          aria-label="Judul tugas"
          placeholder="Tulis tugas baru (maks. 60 karakter)..."
          value={title}
          onChange={(event) => setTitle(event.target.value)}
        />
        <select
          className="select"
          aria-label="Prioritas tugas"
          value={priority}
          onChange={(event) => setPriority(event.target.value)}
        >
          <option value="Rendah">Rendah</option>
          <option value="Sedang">Sedang</option>
          <option value="Tinggi">Tinggi</option>
        </select>
        <button className="tombol" type="submit" disabled={tidakValid}>
          Tambah
        </button>
      </div>
      {terlaluPanjang && (
        <p className="galat">Judul tugas maksimal 60 karakter ({title.length}/60).</p>
      )}
    </form>
  )
}

export default TaskForm
