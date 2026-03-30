import { useEffect, useState } from "react"
import Navbar from "./components/Navbar"
import Notes from "./components/Notes"
import editIcon from '/public/images/edit.svg'
import Modal from "./components/Modal"
import NotesContext from "./context"
import { t } from "i18next"


function App() {


  const setLocalStorage = () => localStorage.notes = JSON.stringify(notes)
  const getLocalStorage = () => localStorage.notes ? JSON.parse(localStorage.notes) : []
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [notes, setNotes] = useState(getLocalStorage)
  const [isEdit, setIsEdit] = useState(false)
  const [currentNote, setCurrentNote] = useState(null)
  const [searchValue, setSearchValue] = useState('')
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false)
  const [noteToDelete, setNoteToDelete] = useState(null)
  
  const notesBySearchValue = notes.filter((note) => note.title.toLowerCase().includes(searchValue.toLowerCase()))


  
  const openModal = () => {
    setIsModalOpen(true)
  }

  const closeModal = () => {
    setIsModalOpen(false)
    setIsEdit(false)
    setCurrentNote(null)
  }
  
  const confirmDelete = () => {
    setNotes(notes.filter((item) => item.id != noteToDelete))
    setIsDeleteModalOpen(false)
    setNoteToDelete(null)
  }
  
  const cancelDelete = () => {
    setIsDeleteModalOpen(false)
    setNoteToDelete(null)
  }

  const addNoteOrChangeHandler = (note) => {
    if(currentNote?.id) {
        const updatedNotes = notes.map((item) => {
          if(item.id == note.id) {
            return note
          }
          return item
        })
        setNotes(updatedNotes)
    }else {
      setNotes([...notes, note])
    }
    
  }

  const deleteNoteHandler = (id) => {
    setNoteToDelete(id)
    setIsDeleteModalOpen(true)
  }

  const editNoteHandler = (note) => {
    setCurrentNote(note)
    setIsEdit(true)
    openModal()
  }


  useEffect(() => {
    setLocalStorage()
  }, [notes])


  return (
    <NotesContext.Provider value={{
      deleteNoteHandler,
      editNoteHandler
    }}>
      <Navbar searchValue={searchValue} setSearchValue={setSearchValue} />
      <Notes notes={notesBySearchValue} />
      {isModalOpen && <Modal
        currentNote={currentNote}
        isEdit={isEdit}
        addNoteOrChangeHandler={addNoteOrChangeHandler}
        closeModal={closeModal}
      />}
      {isDeleteModalOpen && (
        <div className="modal">
            <div className="modal__box">
              <h2>{t('deleteNote')}</h2>
              <div className="modal__box-buttons">
                <button 
                  className="modal__box-button color2" 
                  onClick={cancelDelete}>{t('cancel')}
                </button>
                <button 
                  className="modal__box-button color" 
                  onClick={confirmDelete}>{t('delete')}
                </button>
              </div>
            </div>
          </div>
      )}
      <button className="add" onClick={() => openModal()}>
        <img src={editIcon} alt="" />
      </button>
    </NotesContext.Provider>
  )
}

export default App
