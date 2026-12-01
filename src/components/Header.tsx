import { Link } from 'react-router'
import BotaoTema from './BotaoTema'

function Header() {
  return (
    <header>
      <div className="texto-negrito">
        <Link to="/" className="texto-negrito">MINHAS SÉRIES FAVORITAS</Link>
      </div>

      <div className="menu-direita">
        <BotaoTema />
      </div>
    </header>
  )
}

export default Header
