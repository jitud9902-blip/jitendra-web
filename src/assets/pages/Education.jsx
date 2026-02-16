import React from 'react'

function Education() {
         const totalMarks = 750;
  const obtainedMarks = 539;
  const percentage = Math.round((obtainedMarks / totalMarks) * 100);

  const To_mark =  700;
  const obimark = 480;
  const parcent = Math.round((obimark / To_mark ) * 100);

const Ten_mark = 600;
const Ten_obi = 388;
const Parcen = Math.round((Ten_obi / Ten_mark) * 100) ;


  return (
    <div style={{borderTop:"8px solid black"}}>


      <section className="px-6 md:px-16 py-12 bg-gray-100">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-10 hover:scale-95 transition-transform duration-300
 ">

          {/* Image Side */}
          <div className="md:w-1/2">
            <img
              src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3"
              alt="Course"
              className="w-full rounded-xl shadow-lg"
            />
          </div>

          {/* Content Side */}
          <div className="md:w-1/2">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800">
              Full Stack Web development
            </h2>
            <h3> Skyy Skill Academy,Patia,Kiit TBI, Bhubaneswer   (Continue) </h3>
            <p className="mt-4 text-gray-600 leading-relaxed">
         In the Full Stack Web Development course, we got the opportunity to learn HTML, CSS, JavaScript, Bootstrap, Tailwind CSS, React, Python, and MySQL. At Sky skill Academy
            </p>

            <ul className="mt-6 space-y-2 text-gray-700">
              <li>✔ Live Projects</li>
              <li>✔ Beginner Friendly</li>
              <li>✔ Certificate on Completion</li>
            </ul>

            <button className="mt-6 px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition">
              Enroll Now
            </button>
          </div>

        </div>
      </section>
         

    {/* diploma */}


      <section className="px-6 md:px-16 py-12 bg-gray-100 hover:scale-95 transition-transform duration-300
">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-10">

         

          {/* Content Side */}
          <div className="md:w-1/2">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800">
              Computer Science And Eng.
            </h2>
              <h3 className='text-blue-500'> Soro School of Engineering, Soro, Balasore,Odisha </h3>
            <p className="mt-4 text-gray-600 leading-relaxed">
              
      I strengthened my theoretical knowledge during my Diploma in Engineering, building a solid foundation in core technical concepts and principles. The program helped me develop a strong understanding of fundamental engineering subjects along with practical problem-solving skills.
            </p>

            <ul className="mt-6 space-y-2 text-gray-700">
              <li>✔ theory With practical</li>
              <li>✔ Regular Student </li>
              <li>✔75% Atendance </li>
            </ul>
    
  
    {/* st */}
    <div className="w-full max-w-md p-4 bg-white rounded-xl shadow-md">
      <div className="flex justify-between mb-2">
        <span className="font-semibold text-gray-700">Marks</span>
        <span className="text-gray-600">
          {obtainedMarks} / {totalMarks}
        </span>
      </div>

      <div className="w-full bg-gray-200 h-4 rounded-full overflow-hidden">
        <div
          className="h-4 bg-blue-600 rounded-full text-xs text-white flex items-center justify-center"
          style={{ width: `${percentage}%` }}
        >
          {percentage}%
        </div>
      </div>
    </div>
    {/* end */}
            <button className="mt-6 px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition">
              Enroll Now
            </button>
          </div>

           {/* Image Side */}
          <div className=" w-[300px]">
            <img
              src="./photo.png"
              alt="Course"
              className="w-full rounded-2xl bg-blue-600 shadow-lg"
            />
          </div>

        </div>
      </section>
         
         {/* iti */}

         
      <section className="px-6 md:px-16 py-12 bg-gray-100 hover:scale-95 transition-transform duration-300
">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-10">

          {/* Image Side */}
          <div className="md:w-1/2">
            <img
              src="./ITI.png"
              alt="Course"
              className="w-full rounded-xl shadow-lg"
            />
          </div>

          {/* Content Side */}
          <div className="md:w-1/2">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800">
              ITI (NSQF)
            </h2>
            <h3> Ayodhya Indurstial Training Institute,Soro,Balasore,Odisha </h3>
            <p className="mt-4 text-gray-600 leading-relaxed">
         I have successfully completed my ITI course, which provided me with strong technical knowledge and practical skills. ITI focuses mainly on hands-on training, helping students understand real industrial work environments. Through my training, I learned how to operate tools and machines safely and efficiently. ITI has helped me become more confident, disciplined, and job-ready for technical roles in various industries
            </p>

            <ul className="mt-6 space-y-2 text-gray-700">
              <li>✔ Theory With Practical</li>
              
              <li>✔ Certificate on Completion</li>
            </ul>
             <div className="w-full max-w-md p-4 bg-white rounded-xl shadow-md">
      <div className="flex justify-between mb-2">
        <span className="font-semibold text-gray-700">Marks</span>
        <span className="text-gray-600">
          {obimark} / {To_mark}
        </span>
      </div>

      <div className="w-full bg-gray-200 h-4 rounded-full overflow-hidden">
        <div
          className="h-4 bg-blue-600 rounded-full text-xs text-white flex items-center justify-center"
          style={{ width: `${parcent}%` }}
        >
          {parcent}%
        </div>
      </div>
    </div>

            <button className="mt-6 px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition">
              Enroll Now
            </button>
          </div>

        </div>
      </section>

      {/* !0th */}

      
      <section className="px-6 md:px-16 py-12 bg-gray-100 hover:scale-95 transition-transform duration-300
">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-10">

         

          {/* Content Side */}
          <div className="md:w-1/2">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800">
              Matriculation
            </h2>
         <h3> Nilambar Govt. high school,Tudigadia,Khaira,Balasore,Odisha   </h3>

            <p className="mt-4 text-gray-600 leading-relaxed">
            
    In my 10th standard, I maintained more than 80% attendance and was very regular in attending classes. I was a disciplined and focused student throughout the academic year. My favorite subject was Information Technology (IT) because I was very interested in computers and technology. I always enjoyed learning new IT concepts and practical skills, which helped me improve my knowledge and confidence.
            </p>

            <ul className="mt-6 space-y-2 text-gray-700">
              <li>✔ High Rank IN IT ( Information Technology) </li>
              <li>✔ Regular Student </li>
              <li>✔80% Atendance </li>
            </ul>
    
  
    {/* st */}
    <div className="w-full max-w-md p-4 bg-white rounded-xl shadow-md">
      <div className="flex justify-between mb-2">
        <span className="font-semibold text-gray-700">Marks</span>
        <span className="text-gray-600">
          {Ten_obi} / {Ten_mark}
        </span>
      </div>

      <div className="w-full bg-gray-200 h-4 rounded-full overflow-hidden">
        <div
          className="h-4 bg-blue-600 rounded-full text-xs text-white flex items-center justify-center"
          style={{ width: `${Parcen}%` }}
        >
          {Parcen}%
        </div>
      </div>
    </div>
    {/* end */}
            <button className="mt-6 px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition">
              Enroll Now
            </button>
          </div>

           {/* Image Side */}
          <div  className=" w-[300px]">
            <img
              src="./photo.png"
              alt="Course"
              className="w-full rounded-2xl bg-blue-600 shadow-lg"
            />
          </div>

        </div>
      </section>






    </div>
  )
}

export default Education