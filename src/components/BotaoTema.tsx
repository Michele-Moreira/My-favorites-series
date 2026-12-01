import { useTema } from '../hooks/useTema'

// Os dois ícones ficam sempre no botão; o CSS mostra um e gira o outro pra fora
function BotaoTema() {
  const { tema, alternarTema } = useTema()
  const proximo = tema === 'escuro' ? 'claro' : 'escuro'

  return (
    <button
      type="button"
      className="botao-tema"
      onClick={alternarTema}
      aria-label={`Mudar para o tema ${proximo}`}
      title={`Tema ${proximo}`}
    >
      <svg className="icone-tema icone-sol" viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
      </svg>
      <svg className="icone-tema icone-lua" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M20.5 14.5A8.5 8.5 0 0 1 9.5 3.5a8.5 8.5 0 1 0 11 11z" />
      </svg>
    </button>
  )
}

export default BotaoTema
