// src/components/NoteItem/index.js
import {NoteItemContainer, NoteTitle, NoteText} from './styledComponents'

const NoteItem = props => {
  const {noteDetails} = props

  // Add safety check for noteDetails
  if (!noteDetails) {
    return null
  }

  const {title, noteText} = noteDetails

  return (
    <NoteItemContainer>
      <NoteTitle>{title}</NoteTitle>
      <NoteText>{noteText}</NoteText>
    </NoteItemContainer>
  )
}

export default NoteItem
