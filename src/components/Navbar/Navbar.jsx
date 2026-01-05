import React,{useState} from 'react';
import Logo from '../../assets/Logo.png'

const navbarLink = [
    {
        id:1,
        title:"Inicio",
        Link:"/"
    },
    {
        id:2,
        title:"Nosotros",
        Link:"#"
    },
    {
        id:3,
        title:"Contacto",
        Link:"#"
    },
    {
        id:4,
        title:"Soporte",
        Link:"#"
    }
];

const navbarRedes = [
    {
        id:1,
        title:"Instagram",
        Link:"https://www.instagram.com/chikilin_guzman/",
        icon:'bi bi-instagram'
    },
    {
        id:2,
        title:"Facebook",
        Link:"https://www.facebook.com/AngelTeodoroGuzmanGarcia",
        icon:'bi bi-facebook'
    }
]

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const toggleMenu = () => {
        setIsOpen(!isOpen);
    }
  return (
    <nav className='fixed top-0 left-0 bg-purple-900 w-full bg-opacity-30 backdrop-blur-md z-50'>
     <div className='flex justify-between items-center sm:px-12 sm:py-6 px-4 py-3'>
{/* Logo navbar  */}
        <div>
            <img src={Logo} alt="Logo del sitio" className='w-[100px]' />
        </div>
        {/* Boton de amburguesa */}
        <button className='md:hidden text-white' onClick={toggleMenu}>
            <svg
            className='w-6 h-6'
            fill='none'
            stroke='currentColor'
            viewBox='0 0 24 24'
            >
                {isOpen 
                ? (
                <path
                strokeLinecap='round'
                strokeLinejoin='round'
                strokeWidth={2}
                d='M6 18L18 6M6 6l12 12'
                />)
                : (
                <path
                strokeLinecap='round'
                strokeLinejoin='round'
                strokeWidth={2}
                d='M4 6h16M4 12h16M4 18h16'
                />)}
                

                
            </svg>
        </button>

{/* Navegacion desktop */}
         <div className='hidden md:block'>
            <ul className='flex sm:space-x-8 space-x-4'>
                {navbarLink.map((link) => (
                    <li key={link.id}>
                        <a 
                        className='text-white sm:text-sm hover:text-sky-200 transition-transform hover:scale-110
                        transport inline-block'
                         href={link.Link}>
                            {link.title}</a>
                        </li>
                ))}
            </ul>
        </div>
{/* Navegacion desktop redes */}
        <div className='hidden md:block'>
            <ul className='flex space-x-4'>
                {navbarRedes.map((red) => (
                    <li key={red.id}>
                        <a
                        target='_blank'
                        rel='noopener noreferrer'
                        className='inline-block transition-transform duration-300 transform hover:scale-125'
                         href={red.Link}>
                            <i className={`${red.icon} sm:text-2xl text-lg text-white hover:text-sky-200 transition-all`}>
                                </i></a>
                    </li>
                ))}
            </ul>
        </div>
     </div>

     {/* Menu movil */}
<div className={`md:hidden absolute w-full bg-purple-950 transition-all duration-300 ${isOpen ? "opacity-100 visible": "opacity-0 invisible"}`}>
    <ul className='flex flex-col px-4 py-2'>
                {navbarLink.map((link) => (
                    <li key={link.id} className='py-2 text-center'>
                        <a 
                        className='text-white hover:text-sky-200'
                         href={link.Link} onClick={() => setIsOpen(false)}>
                            {link.title}</a>
                        </li>
                ))}
            </ul>

            {/* Menu movil redes */}
            <ul className='flex space-x-4 px-4 py-2 border-t border-purple-700 justify-center'>
                {navbarRedes.map((red) => (
                    <li key={red.id}>
                        <a
                        target='_blank'
                        rel='noopener noreferrer'
                        className='inline-block'
                         href={red.Link} 
                         onClick={() => setIsOpen(false)}>
                            <i className={`${red.icon} text-lg text-white hover:text-sky-200`}>
                                </i></a>
                    </li>
                ))}
            </ul>
</div>
    </nav>
  );
}

export default Navbar;
