import React from 'react'
import "./Header.scss"
import headerLogo from "../../assets/IMAGE (6).svg"

const Header = () => {
  return (
    <header className='header'>
        <div className='container'>
            <nav className='navbar'>
                    <div className='navbar-logo'>
                        <img src={headerLogo} alt="" />
                    </div>
                    <ul className='navbar-collection'>
                        <li className='navbar-collection__item'>
                            <a href="#">Наши услуги</a>
                        </li>
                        <li className='navbar-collection__item'>
                            <a href="#">Статьи</a>
                        </li>
                        <li className='navbar-collection__item'>
                            <a href="#">Информация</a>
                        </li>
                        <li className='navbar-collection__item'>
                            <a href="#">О нас</a>
                        </li>
                        <li className='navbar-collection__item'>
                            <a href="#">Контакты</a>
                        </li>
                        <div className='btns'>
                            <button>Отправить заявку</button>
                            <select className='select' name="" id="">
                                <option value="">Eng</option>
                                <option value="">Uzb</option>
                                <option value="">Rus</option>
                            </select>
                        </div>
                    </ul>
            </nav>
        </div>
    </header>
  )
}

export default Header