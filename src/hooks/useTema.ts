import { useContext } from 'react'
import { TemaContext } from '../contexts/temaContext'

export function useTema() {
  const contexto = useContext(TemaContext)
  // Se alguém usar fora do TemaProvider, o erro aparece na hora, com o motivo
  if (!contexto) throw new Error('useTema precisa estar dentro do TemaProvider')
  return contexto
}
