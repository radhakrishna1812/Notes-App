// src/components/NoteItem/styledComponents.js
import styled from 'styled-components'

export const NoteItemContainer = styled.li`
  background-color: #ffffff;
  border-radius: 8px;
  padding: 16px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  margin-bottom: 16px;
  transition: transform 0.2s ease;
  
  &:hover {
    transform: translateY(-2px);
  }
`

export const NoteTitle = styled.h1`
  color: #1e293b;
  font-family: 'Roboto', sans-serif;
  font-size: 18px;
  font-weight: 500;
  margin-bottom: 8px;
  margin-top: 0;
  word-wrap: break-word;
`

export const NoteText = styled.p`
  color: #475569;
  font-family: 'Roboto', sans-serif;
  font-size: 14px;
  line-height: 1.5;
  margin: 0;
  word-wrap: break-word;
  white-space: pre-wrap;
`