import { useState, useEffect } from 'react'
import * as S from './styles'
import ContatoModel from '../../models/Contato'

type Props = {
  contatoEditando: ContatoModel | null
  onSalvar: (contato: ContatoModel) => void
}

const Formulario = ({ contatoEditando, onSalvar }: Props) => {
  const [nome, setNome] = useState('')
  const [email, setEmail] = useState('')
  const [telefone, setTelefone] = useState('')

  useEffect(() => {
    if (contatoEditando) {
      setNome(contatoEditando.nomeCompleto)
      setEmail(contatoEditando.email)
      setTelefone(contatoEditando.telefone)
    } else {
      setNome('')
      setEmail('')
      setTelefone('')
    }
  }, [contatoEditando])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!nome || !email || !telefone) {
      alert('Preencha todos os campos')
      return
    }

    onSalvar({
      id: contatoEditando?.id || Date.now(),
      nomeCompleto: nome,
      email,
      telefone
    })

    if (!contatoEditando) {
      setNome('')
      setEmail('')
      setTelefone('')
    }
  }

  return (
    <S.Form onSubmit={handleSubmit}>
      <S.Input
        type="text"
        placeholder="Nome completo"
        value={nome}
        onChange={e => setNome(e.target.value)}
      />
      <S.Input
        type="email"
        placeholder="E-mail"
        value={email}
        onChange={e => setEmail(e.target.value)}
      />
      <S.Input
        type="tel"
        placeholder="Telefone"
        value={telefone}
        onChange={e => setTelefone(e.target.value)}
      />
      <S.Botao type="submit">
        {contatoEditando ? 'Atualizar' : 'Cadastrar'}
      </S.Botao>
    </S.Form>
  )
}

export default Formulario