import * as S from './styles'
import ContatoModel from '../../models/Contato'

type Props = {
  contato: ContatoModel
  onEditar: (contato: ContatoModel) => void
  onRemover: (id: number) => void
}

const Contato = ({ contato, onEditar, onRemover }: Props) => {
  return (
    <S.Card>
      <S.Nome>{contato.nomeCompleto}</S.Nome>
      <S.Info>📧 {contato.email}</S.Info>
      <S.Info>📞 {contato.telefone}</S.Info>
      <S.Botoes>
        <S.BotaoEditar onClick={() => onEditar(contato)}>Editar</S.BotaoEditar>
        <S.BotaoRemover onClick={() => onRemover(contato.id)}>Remover</S.BotaoRemover>
      </S.Botoes>
    </S.Card>
  )
}

export default Contato