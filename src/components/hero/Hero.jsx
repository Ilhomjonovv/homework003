import React from 'react'
import "./Hero.scss"
import groupImg from "../../assets/Group 87.png"

const Hero = () => {
  return (
  <>
    <section className='hero'>
        <div className='container'>
            <div className='hero__wrapper'>
                <div className='hero__body'>
                    <h1>Проектирование и установка <br /> систем видеонаблюдения</h1>
                    <p>Защитите свой бизнес от неожиданных сбоев!</p>
                    <button>Узнать больше</button>
                </div>
                <div className='hero-image'>
                    <img src={groupImg} alt="" />
                </div>
            </div>
        </div>
    </section>
  </>
  )
}

export default Hero
