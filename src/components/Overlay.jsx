
import { Link, Link as RouterLink, useNavigate } from "react-router-dom";

const Overlay = (props) => {

  const handleClick = () => {
    props.setOpen(false)

  };

  return (
    <nav id="site-menu" aria-label="Main navigation" onClick={handleClick} className="overlay">

      <ul>
        <li> <Link reloadDocument to="/#section0">Home</Link></li>
        <li> <Link reloadDocument to="/film/">Film</Link></li>
        <li><Link reloadDocument to="/stills/">Stills</Link></li>
        <li><Link reloadDocument to="/#aboutme">About</Link></li>
        <li><Link reloadDocument to="/#contact">Contact</Link></li>

      </ul>



    </nav>
  )
}
export default Overlay;
