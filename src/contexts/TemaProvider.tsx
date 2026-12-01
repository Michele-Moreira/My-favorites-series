import { useEffect, useState } from 'react'
import type { ReactNode } from 'react'
import { TemaContext } from './temaContext'
import type { Tema } from './temaContext'

const CHAVE = 'tema'

// Na primeira visita, segue o tema do sistema da pessoa; depois, a última escolha dela
function temaInicial(): Tema {
  const salvo = localStorage.getItem(CHAVE)
  if (salvo === 'claro' || salvo === 'escuro') return salvo
  return window.matchMedia('(prefers-color-scheme: light)').matches ? 'claro' : 'escuro'
}

type Props = {
  children: ReactNode
}

function TemaProvider({ children }: Props) {
  const [tema, setTema] = useState<Tema>(temaInicial)

  // O CSS troca as cores olhando o atributo data-tema do <html>
  useEffect(() => {
    document.documentElement.dataset.tema = tema
    localStorage.setItem(CHAVE, tema)
  }, [tema])

  function alternarTema() {
    setTema((atual) => (atual === 'claro' ? 'escuro' : 'claro'))
  }

  return (
    <TemaContext value={{ tema, alternarTema }}>
      {children}
    </TemaContext>
  )
}

export default TemaProvider
