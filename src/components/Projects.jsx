import websiteImg1 from '../assets/appleclone.png'
import websiteImg2 from '../assets/greenden.png'
import websiteImg3 from '../assets/bulkmail.png'
import websiteImg4 from '../assets/movieapp.png'
import websiteImg5 from '../assets/netflix.png'
import websiteImg6 from '../assets/nostra.png'
import websiteImg7 from '../assets/trip.png'
import websiteImg8 from '../assets/udemy.png'
import websiteImg9 from '../assets/weather.png'
import websiteImg10 from '../assets/taskmanager.png'


export default function Projects () {
    const config = {
      projects : [
        {
          image: websiteImg1,
          description: 'I built an Apple Clone webpage using Vite, HTML, CSS, and javascript to replicate the sleek and modern design.',
          link: 'https://apple-vite-react-two.vercel.app/'
        },
        {
          image: websiteImg2,
          description: 'GreenDen is a modern, responsive gardening and eco-lifecycle web project built using Tailwind CSS.',
          link: 'https://deepa-1505.github.io/Greenden-Tailwindcss/'
        },
        {
          image: websiteImg3,
          description: 'This project is a Bulk Mail Sender web application built using the MERN.',
          link: 'http://bulkmail-frontend-five.vercel.app'
        },
        {
          image: websiteImg4,
          description: 'This is a responsive and dynamic Movie App built using React, powered by Vite for fast development. The Movie Database(TMDB)',
          link: 'https://movie-app-mauve-five-15.vercel.app/'
        },
        {
          image: websiteImg5,
          description: 'This is a clone of the "Netflix login page" built using "Vite + React" for the frontend and "Express + Node.js" for the backend.',
          link: 'http://loginapp-frontend-flax.vercel.app'
        },
        {
          image: websiteImg6,
          description: 'This is a simple web-based project built using HTML, CSS, and javascript.',
          link: 'https://deepa-1505.github.io/Nostra-e-commerce-application/'
        },
        {
          image: websiteImg7,
          description: 'This project is a Tripadvisor style website built using only HTML, and CSS.',
          link: 'https://deepa-1505.github.io/TripAdvisor-webpage/'
        },
        {
          image: websiteImg8,
          description: 'This is a simple Udemy Clone website built using basic HTML and CSS.',
          link: 'https://deepa-1505.github.io/Udemy-clone-updates/'
        },
        {
          image: websiteImg9,
          description: 'This is a Weather App built using Vite, React, HTML, CSS and Javascript',
          link: 'http://weather-app-sepia-one-76.vercel.app'
        },
        {
          image: websiteImg10,
          description: 'This is a Task Manager Form built using React with Vite as the build tool.',
          link: 'https://task-manager-alpha-one-16.vercel.app/'
        }
      ]
    }


    return (
    <section
  id="projects"
  className="py-20 px-5 bg-secondary text-white"
>
  <div className="flex flex-col items-center text-center mb-10">
    <h1 className="text-4xl border-b-4 border-yellow-400 mb-5 w-fit font-bold">
      Projects
    </h1>
    <p className="max-w-2xl">
      These are some of my best projects. I have built these with React,
      MERN and Vite React. Check them out.
    </p>
  </div>

 
  <div
    className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 px-5 md:px-10"
  >
    {config.projects.map((project, index) => (
      <div
        key={index}
        className="relative bg-white text-black rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition"
      >
        <img
          className="h-48 w-full object-cover"
          src={project.image}
          alt={project.title}
        />
        <div className="p-5">
          <p className="mb-4">{project.description}</p>
          <div className="flex justify-center">
            <a
              className="btn bg-yellow-400 text-black px-4 py-2 rounded-lg font-semibold hover:bg-yellow-300 transition"
              target="_blank"
              rel="noopener noreferrer"
              href={project.link}
            >
              View Project
            </a>
          </div>
        </div>
      </div>
    ))}
  </div>
</section>
)}