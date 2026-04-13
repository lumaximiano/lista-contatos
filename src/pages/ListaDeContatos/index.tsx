import { useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { RootState } from '../../store'
import { adicionar, remover, editar } from '../../store/reducers/contatos'
import Formulario from '../../components/Formulario'
import Contato from '../../components/Contato'
import ContatoModel from '../../models/Contato'
import styled from 'styled-components'

const Titulo = styled.h1`
  text-align: center;
  margin-bottom: 20px;
  color: #333;
`

const ListaDeContatos = () => {
  const [contatoEditando, setContatoEditando] = useState<ContatoModel | null>(null)
  const contatos = useSelector((state: RootState) => state.contatos.itens)
  const dispatch = useDispatch()

  const handleSalvar = (contato: ContatoModel) => {
    if (contatoEditando) {
      dispatch(editar(contato))
      setContatoEditando(null)
    } else {
      dispatch(adicionar(contato))
    }
  }

  const handleRemover = (id: number) => {
    if (confirm('Tem certeza que deseja remover?')) {
      dispatch(remover(id))
    }
  }

  return (
    <>
      <Titulo>📒 Lista de Contatos</Titulo>
      <Formulario contatoEditando={contatoEditando} onSalvar={handleSalvar} />
      {contatos.map(contato => (
        <Contato
          key={contato.id}
          contato={contato}
          onEditar={setContatoEditando}
          onRemover={handleRemover}
        />
      ))}
      {contatos.length === 0 && (
        <p style={{ textAlign: 'center', color: '#999' }}>Nenhum contato cadastrado</p>
      )}
    </>
  )
}

export default ListaDeContatos