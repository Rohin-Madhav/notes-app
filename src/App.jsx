import React, { useEffect, useState } from 'react'

function App() {
  const [title, setTitle] = useState("")
  const [notes, setNotes] = useState("")
  const [notesData, setNotesData] = useState([])
  const [showForm, setShowForm] = useState(false)
  const [editTitle, setEditTitle] = useState("")
  const [editNotes, setEditNotes] = useState("")
  const [editingNote, setEditingNote] = useState(false)


  useEffect(() => {
    const fetchNotes = () => {
      const savedData = localStorage.getItem("allnotes")
      if (savedData) {
        try {
          const parseNotes = JSON.parse(savedData)
          setNotesData(parseNotes)
          console.log(parseNotes);
        } catch (error) {
          console.log("err fetching data", error);

        }
      }

    }
    fetchNotes()
  }, [])

  const handleDelete = (id) => {
    const deleteData = notesData.filter(note => note.id !== id)
    setNotesData(deleteData)
    localStorage.setItem("allnotes", JSON.stringify(deleteData))
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    const newNotes = {
      title: title,
      notes: notes,
      id: Date.now()
    }
    const existingNotesData = localStorage.getItem("allnotes")
    let existingNotes = []

    if (existingNotesData) {
      try {
        const parseData = JSON.parse(existingNotesData)
        if (Array.isArray(parseData)) {
          existingNotes = parseData
        } else {
          console.warn(
            "Data in localStorage was not an array, overwriting with new list."
          );
        }
      } catch (error) {
        console.error("Error parsing localStorage data:", error);
      }
    }
    existingNotes.push(newNotes)
    localStorage.setItem("allnotes", JSON.stringify(existingNotes))
    console.log(newNotes);
    setNotes("")
    setTitle("")
    setShowForm(false)
  }
const handleEdit = (noteToEdit) => {
  setEditingNote(noteToEdit); // ✅ Show modal
  setEditTitle(noteToEdit.title);
  setEditNotes(noteToEdit.notes);
};

const handleSaveEdit = (e) => {
  e.preventDefault();

  const updatedNotes = notesData.map((n) => {
    if (n.id === editingNote.id) {
      return {
        ...n,
        title: editTitle,
        notes: editNotes,
      };
    }
    return n; // ✅ Correct variable
  });

  setNotesData(updatedNotes);
  localStorage.setItem("allnotes", JSON.stringify(updatedNotes)); // ✅ Fixed name
  setEditingNote(null); // ✅ Close modal
};


  return (
    <div className="min-h-screen bg-slate-50">
      <div className="border-b border-slate-200 bg-white">
        <div className="max-w-6xl mx-auto px-6 py-8">
          <h1 className="text-5xl font-bold text-slate-900 mb-2">
            Keep Your Notes!
          </h1>
          <div>
            <h3 className="text-slate-600 text-lg">
              Showing All Notes
            </h3>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 py-8">
        <div className="mb-8">
          <button
            onClick={() => setShowForm(true)}
            className="px-6 py-3 bg-slate-900 text-white rounded-lg font-medium hover:bg-slate-800 transition-colors duration-200"
          >
            <span className="flex items-center gap-2">
              <span>➕</span>
              Add Notes
            </span>
          </button>

          {showForm && (
            <div className="mt-6 bg-white rounded-xl p-6 border border-slate-200 shadow-sm">
              <div className="space-y-5">
                <div>
                  <label className="block text-slate-700 font-medium mb-2 text-sm">
                    Title
                  </label>
                  <input
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="w-full px-4 py-2.5 bg-white border border-slate-300 rounded-lg text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-slate-900 focus:border-transparent transition-all"
                    placeholder="Enter title..."
                  />
                </div>

                <div>
                  <label className="block text-slate-700 font-medium mb-2 text-sm">
                    Notes
                  </label>
                  <textarea
                    name="notes"
                    cols={50}
                    rows={5}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    className="w-full px-4 py-2.5 bg-white border border-slate-300 rounded-lg text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-slate-900 focus:border-transparent transition-all resize-none"
                    placeholder="Write your notes..."
                  />
                </div>

                <button
                  type='submit'
                  onClick={handleSubmit}
                  className="w-full px-6 py-2.5 bg-slate-900 text-white rounded-lg font-medium hover:bg-slate-800 transition-colors duration-200"
                >
                  Submit
                </button>
              </div>
            </div>
          )}
        </div>

        {/* allnotes */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {notesData.map((n) => (
            <div
              key={n.id}
              className="group bg-white rounded-xl p-5 border border-slate-200 hover:border-slate-300 shadow-sm hover:shadow-md transition-all duration-200"
            >
              <div className="mb-4">
                <h2 className="text-xl font-semibold text-slate-900 mb-1 line-clamp-1">
                  {n.title}
                </h2>
                <div className="h-0.5 w-8 bg-slate-900"></div>
              </div>

              <p className="text-slate-600 mb-5 line-clamp-4 min-h-[6rem] text-sm leading-relaxed">
                {n.notes}
              </p>

              <div className="flex gap-2">
                <button onClick={() => handleEdit(n)} className="flex-1 px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg text-sm font-medium transition-colors duration-200">
                  Edit
                </button>
                {/* Edit Form Modal */}
                {editingNote && (
                  <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50 p-4">
                    <div className="bg-white rounded-xl p-8 w-full max-w-md shadow-xl">
                      <h2 className="text-2xl font-semibold text-slate-900 mb-6">
                        Edit Note: {editingNote.title}
                      </h2>

                      <div className="space-y-5">
                        <div>
                          <label className="block text-slate-700 font-medium mb-2 text-sm">
                            Title
                          </label>
                          <input
                            type="text"
                            value={editTitle}
                            onChange={(e) => setEditTitle(e.target.value)}
                            className="w-full px-4 py-2.5 bg-white border border-slate-300 rounded-lg text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-slate-900 focus:border-transparent transition-all"
                          />
                        </div>

                        <div>
                          <label className="block text-slate-700 font-medium mb-2 text-sm">
                            Notes
                          </label>
                          <textarea
                            cols={40}
                            rows={5}
                            value={editNotes}
                            onChange={(e) => setEditNotes(e.target.value)}
                            className="w-full px-4 py-2.5 bg-white border border-slate-300 rounded-lg text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-slate-900 focus:border-transparent transition-all resize-none"
                          />
                        </div>

                        <div className="flex gap-3 pt-2">
                          <button
                            type='button'
                            onClick={handleSaveEdit}
                            className="flex-1 px-6 py-2.5 bg-slate-900 text-white rounded-lg font-medium hover:bg-slate-800 transition-colors duration-200"
                          >
                            Save Changes
                          </button>
                          <button
                            type='button'
                            onClick={() => setEditingNote(null)}
                            className="flex-1 px-6 py-2.5 bg-slate-100 text-slate-700 rounded-lg font-medium hover:bg-slate-200 transition-colors duration-200"
                          >
                            Cancel
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
                <button onClick={() => handleDelete(n.id)} className="flex-1 px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg text-sm font-medium transition-colors duration-200">
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default App
