import {Link} from 'react-router-dom'

function Header() {
  return (
    <>

  

     <section className="min-h-screen bg-gradient-to-r from-sky-600 to-indigo-700 
flex flex-col items-center justify-center px-6 gap-10">

     

        {/* <div className="photo w-[300px] h-[300px] bg-gray-300  rounded-[50%]  overflow-hidden ">
 
      <img  className="w-full h-full object-cover object-top" src="./photo.png"></img>
      </div> */}
<div style={{boxShadow:"10px 10px 10px black"}} className=" photo relative w-[200px] h-[200px] md:w-[300px] md:h-[300px] 
rounded-full overflow-hidden shadow-xl">

  <img 
    src="./photo.png" 
    alt="profile"
    className="absolute top-[-20px] left-0 w-full h-auto"
  />

</div>

      
      <div className="text-center text-white max-w-3xl">
        
        {/* Heading */}
        <h1 className="text-4xl md:text-6xl font-bold mb-6">
          Hi, I'm <span className="text-yellow-300">Jitendra Das</span> 👋
        </h1>

        {/* Subheading */}
        <p className="text-lg md:text-xl mb-8 text-gray-200">
          A Passionate Frontend Developer building modern and responsive web applications using React & Tailwind CSS.
        </p>

        {/* Buttons */}
        <div className="flex justify-center gap-4 flex-wrap">

        <Link to={"/projects"}>  <button  className="bg-white text-sky-700 px-6 py-3 rounded-full font-semibold hover:bg-gray-200 transition duration-300"> View Projects </button>  </Link>

         

          <a 
            href="/resume"
            className="border-2 border-white px-6 py-3 rounded-full font-semibold hover:bg-white hover:text-sky-700 transition duration-300"
          >
            Download Resume
          </a>
        </div>

      </div>

    </section>

    </>
  )
}

export default Header
