// src/components/Notes/index.js
import {useState} from 'react'
import NoteItem from '../NoteItem'
import {
  NotesContainer,
  AppHeading,
  FormContainer,
  TitleInput,
  NotesTextarea,
  AddButton,
  EmptyNotesContainer,
  EmptyNotesImage,
  EmptyNotesHeading,
  EmptyNotesDescription,
  NotesListContainer,
} from './styledComponents'

const Notes = () => {
  const [title, setTitle] = useState('')
  const [note, setNote] = useState('')
  const [notesList, setNotesList] = useState([])

  const onChangeTitle = event => {
    setTitle(event.target.value)
  }

  const onChangeNote = event => {
    setNote(event.target.value)
  }

  const onAddNote = event => {
    event.preventDefault()
    if (title.trim() !== '' && note.trim() !== '') {
      const newNote = {
        id: Date.now().toString(),
        title: title.trim(),
        noteText: note.trim(),
      }
      setNotesList(prevNotesList => [...prevNotesList, newNote])
      setTitle('')
      setNote('')
    }
  }

  const renderEmptyNotesView = () => (
    <EmptyNotesContainer>
      <EmptyNotesImage
        src="https://assets.ccbp.in/frontend/hooks/empty-notes-img.png"
        alt="notes empty"
      />
      <EmptyNotesHeading>No Notes Yet</EmptyNotesHeading>
      <EmptyNotesDescription>
        Notes you add will appear here
      </EmptyNotesDescription>
    </EmptyNotesContainer>
  )

  const renderNotesList = () => (
    <NotesListContainer>
      {notesList.map(eachNote => (
        <NoteItem key={eachNote.id} noteDetails={eachNote} />
      ))}
    </NotesListContainer>
  )

  return (
    <NotesContainer>
      <AppHeading>Notes</AppHeading>
      <FormContainer onSubmit={onAddNote}>
        <TitleInput
          type="text"
          placeholder="Title"
          value={title}
          onChange={onChangeTitle}
        />
        <NotesTextarea
          placeholder="Take a Note..."
          value={note}
          onChange={onChangeNote}
          rows="4"
        />
        <AddButton type="submit">Add</AddButton>
      </FormContainer>
      {notesList.length === 0 ? renderEmptyNotesView() : renderNotesList()}
    </NotesContainer>
  )
}

export default Notes