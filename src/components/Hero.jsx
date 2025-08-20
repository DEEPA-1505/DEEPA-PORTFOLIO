import HeroImg from '../assets/hero.png'
import { FaLinkedin,FaGithub,FaInstagram, } from "react-icons/fa";

export default function Hero() {
      const config = {
        subtitle: 'Im a Full-Stack developer',
        social: {
          linkedin: 'https://www.linkedin.com/in/deepa-r-239666264/',
          github: 'https://github.com/DEEPA-1505',
          instagram: 'https://www.instagram.com/accounts/login/?hl=en'
        }
      }


    return <section className='flex flex-col md:flex-row px-5 py-32 bg-secondary justify-center'>
        <div className='md:w-1/2 flex flex-col'>
             <h1 className=' text-7xl text-white '>Hi, <br/> Im<span className='text-rose-600'> Deepa</span> 
             <p className='text-3xl'>{config.subtitle}</p>
             </h1>
             <div className='flex py-10'>
                <a href={config.social.linkedin} className='pr-5 hover:text-blue-600'><FaLinkedin size={40} /></a>
                <a href={config.social.github} className='pr-5  hover:text-white'><FaGithub size={40}/></a>
                <a href={config.social.instagram} className=' hover:text-pink-700'><FaInstagram size={40}/></a>
                
                
             </div>
        </div>
           
        <img className='md:w-1/3' src={HeroImg} />
    </section>
}