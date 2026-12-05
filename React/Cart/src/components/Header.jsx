import { Link } from 'react-router-dom'
const Header = () => {
    return (
        <nav id='navbar'>
            <Link to="/">Produits</Link>
            <Link to="/cart">Panier(TODO : Afficher la taille du panier)</Link>
        </nav>
    )
};

export default Header;