import { createSlice, PayloadAction } from '@reduxjs/toolkit'
import Contato from '../../models/Contato'

type ContatosState = {
  itens: Contato[]
}

const initialState: ContatosState = {
  itens: []
}

const contatosSlice = createSlice({
  name: 'contatos',
  initialState,
  reducers: {
    adicionar: (state, action: PayloadAction<Contato>) => {
      const emailExiste = state.itens.some(c => c.email === action.payload.email)
      const nomeExiste = state.itens.some(c => c.nomeCompleto === action.payload.nomeCompleto)
      const telefoneExiste = state.itens.some(c => c.telefone === action.payload.telefone)

      if (emailExiste) {
        alert('Email já cadastrado!')
        return
      }
      if (nomeExiste) {
        alert('Nome já cadastrado!')
        return
      }
      if (telefoneExiste) {
        alert('Telefone já cadastrado!')
        return
      }

      state.itens.push(action.payload)
    },
    remover: (state, action: PayloadAction<number>) => {
      state.itens = state.itens.filter(c => c.id !== action.payload)
    },
    editar: (state, action: PayloadAction<Contato>) => {
      const index = state.itens.findIndex(c => c.id === action.payload.id)
      
      const emailPertenceAOutro = state.itens.some(
        c => c.id !== action.payload.id && c.email === action.payload.email
      )
      const nomePertenceAOutro = state.itens.some(
        c => c.id !== action.payload.id && c.nomeCompleto === action.payload.nomeCompleto
      )
      const telefonePertenceAOutro = state.itens.some(
        c => c.id !== action.payload.id && c.telefone === action.payload.telefone
      )

      if (emailPertenceAOutro) {
        alert('Email já cadastrado em outro contato!')
        return
      }
      if (nomePertenceAOutro) {
        alert('Nome já cadastrado em outro contato!')
        return
      }
      if (telefonePertenceAOutro) {
        alert('Telefone já cadastrado em outro contato!')
        return
      }

      if (index >= 0) {
        state.itens[index] = action.payload
      }
    }
  }
})

export const { adicionar, remover, editar } = contatosSlice.actions
export default contatosSlice.reducer