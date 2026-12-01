import { createContext } from 'react'

export type Tema = 'claro' | 'escuro'

type TemaContextType = {
  tema: Tema
  alternarTema: () => void
}

// Começa com null: só dentro do TemaProvider é que existe um tema de verdade
export const TemaContext = createContext<TemaContextType | null>(null)
