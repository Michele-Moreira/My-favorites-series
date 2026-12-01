import { Link } from 'react-router'
import { useTema } from '../hooks/useTema'

function Header() {
  const { tema, alternarTema } = useTema()
  const proximo = tema === 'escuro' ? 'claro' : 'escuro'

  return (
    <header>
      <div className="texto-negrito">
        <Link to="/" className="texto-negrito">MINHAS SÉRIES FAVORITAS</Link>
      </div>

      <div className="menu-direita">
        <button
          type="button"
          className="botao-tema"
          onClick={alternarTema}
          aria-label={`Mudar para o tema ${proximo}`}
        >
          {tema === 'escuro' ? '☀️ CLARO' : '🌙 ESCURO'}
        </button>
      </div>
    </header>
  )
}

export default Header
