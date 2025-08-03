// src/components/Notes/styledComponents.js
import styled from 'styled-components'

export const NotesContainer = styled.div`
  min-height: 100vh;
  background-color: #4c63b6;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 20px;
`

export const AppHeading = styled.h1`
  color: #ffffff;
  font-family: 'Bree Serif', serif;
  font-size: 32px;
  margin-bottom: 40px;
  text-align: center;
  
  @media screen and (max-width: 767px) {
    font-size: 24px;
    margin-bottom: 20px;
  }
`

export const FormContainer = styled.form`
  background-color: #ffffff;
  border-radius: 8px;
  padding: 32px;
  width: 100%;
  max-width: 400px;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.1);
  margin-bottom: 40px;
  
  @media screen and (max-width: 767px) {
    padding: 20px;
    margin-bottom: 20px;
  }
`

export const TitleInput = styled.input`
  width: 100%;
  padding: 12px;
  border: 1px solid #d8d8d8;
  border-radius: 4px;
  font-size: 16px;
  font-family: 'Roboto', sans-serif;
  margin-bottom: 16px;
  outline: none;
  color: #475569;
  
  &:focus {
    border-color: #4c63b6;
  }
  
  &::placeholder {
    color: #aab8c8;
  }
`

export const NotesTextarea = styled.textarea`
  width: 100%;
  padding: 12px;
  border: 1px solid #d8d8d8;
  border-radius: 4px;
  font-size: 16px;
  font-family: 'Roboto', sans-serif;
  margin-bottom: 16px;
  outline: none;
  resize: vertical;
  min-height: 80px;
  color: #475569;
  
  &:focus {
    border-color: #4c63b6;
  }
  
  &::placeholder {
    color: #aab8c8;
  }
`

export const AddButton = styled.button`
  background-color: #4c63b6;
  color: #ffffff;
  border: none;
  border-radius: 4px;
  padding: 12px 24px;
  font-size: 16px;
  font-family: 'Roboto', sans-serif;
  cursor: pointer;
  outline: none;
  transition: background-color 0.3s ease;
  
  &:hover {
    background-color: #334155;
  }
`

export const EmptyNotesContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  flex-grow: 1;
  min-height: 300px;
`

export const EmptyNotesImage = styled.img`
  width: 120px;
  height: 120px;
  margin-bottom: 24px;
  
  @media screen and (max-width: 767px) {
    width: 100px;
    height: 100px;
  }
`

export const EmptyNotesHeading = styled.h2`
  color: #ffffff;
  font-family: 'Roboto', sans-serif;
  font-size: 24px;
  margin-bottom: 12px;
  
  @media screen and (max-width: 767px) {
    font-size: 20px;
  }
`

export const EmptyNotesDescription = styled.p`
  color: #cbd5e1;
  font-family: 'Roboto', sans-serif;
  font-size: 16px;
  margin: 0;
  
  @media screen and (max-width: 767px) {
    font-size: 14px;
  }
`

export const NotesListContainer = styled.ul`
  list-style: none;
  padding: 0;
  margin: 0;
  width: 100%;
  max-width: 800px;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 16px;
  
  @media screen and (max-width: 767px) {
    grid-template-columns: 1fr;
  }
`