import styled from 'styled-components'

export const Card = styled.div`
  background: white;
  padding: 15px;
  border-radius: 8px;
  margin-bottom: 10px;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
`

export const Nome = styled.h3`
  margin-bottom: 8px;
  color: #333;
`

export const Info = styled.p`
  color: #666;
  margin-bottom: 5px;
`

export const Botoes = styled.div`
  display: flex;
  gap: 10px;
  margin-top: 10px;
`

export const BotaoEditar = styled.button`
  padding: 5px 10px;
  background-color: #ffc107;
  border: none;
  border-radius: 4px;
  cursor: pointer;
`

export const BotaoRemover = styled.button`
  padding: 5px 10px;
  background-color: #dc3545;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  color: white;
`