import React from "react";

const Projects = () => {
  return (
    <div className="bg-sky-800 py-20">
      <section className="max-w-6xl mx-auto px-6 ">
        
        <h2 className="text-4xl font-bold text-center mb-14">
          My Projects
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 ">

          {/* Project Card */}
          <div className="bg-white rounded-2xl shadow-xl overflow-hidden flex flex-col hover:scale-95 transition duration-300">

            {/* Top Image */}
            <img
              src="./room.png"
              alt="Project"
              className="w-full h-48 object-cover"
            />

            {/* Middle Content */}
            <div className="p-6 flex-grow">
              <h3 className="text-xl font-semibold mb-3">
                Hotel Bill Generater
              </h3>
              <p className="text-gray-600">
               I built this project using HTML for structure, CSS for styling, and JavaScript for interactivity. The website displays hotel room details with an attractive layout, responsive design, and smooth user experience.
              </p>
            </div>

            {/* Bottom Button */}
            <div className="p-4">
              <button className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition duration-300">
                Know More
              </button>
            </div>

          </div>


          {/* second */}
 <div className="bg-white rounded-2xl shadow-xl overflow-hidden flex flex-col hover:scale-95 transition duration-300">

            {/* Top Image */}
            <img
              src="./electricity.png"
              alt="Project"
              className="w-full h-48 object-cover"
            />

            {/* Middle Content */}
            <div className="p-6 flex-grow">
              <h3 className="text-xl font-semibold mb-3">
              Electricity Bill Generator
              </h3>
              <p className="text-gray-600">
              This project calculates electricity bills based on unit consumption using HTML, CSS, and JavaScript. It provides instant results with a clean and user-friendly interface.
              </p>
            </div>

            {/* Bottom Button */}
            <div className="p-4">
              <button className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition duration-300">
                Know More
              </button>
            </div>

          </div>

          {/* 3rd */}
 <div className="bg-white rounded-2xl shadow-xl overflow-hidden flex flex-col hover:scale-95 transition duration-300">

            {/* Top Image */}
            <img
              src="./exaam.png"
              alt="Project"
              className="w-full h-48 object-cover"
            />

            {/* Middle Content */}
            <div className="p-6 flex-grow">
              <h3 className="text-xl font-semibold mb-3">
               Exam Mark Calculater
              </h3>
              <p className="text-gray-600">
              This project was developed using HTML, CSS, and JavaScript. It allows users to enter subject marks and automatically calculates total marks, percentage, and grade.
              
              </p>
            </div>

            {/* Bottom Button */}
            <div className="p-4">
              <button className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition duration-300">
                Know More
              </button>
            </div>

          </div>

          {/* 4th */}
           <div className="bg-white rounded-2xl shadow-xl overflow-hidden flex flex-col hover:scale-95 transition duration-300">

            {/* Top Image */}
            <img
              src="./to.png"
              alt="Project"
              className="w-full h-48 object-cover"
            />

            {/* Middle Content */}
            <div className="p-6 flex-grow">
              <h3 className="text-xl font-semibold mb-3">
                TO-DO Application
              </h3>
              <p className="text-gray-600">
              This project is a simple and interactive task management application built using HTML, CSS, and JavaScript. Users can add, complete, and delete tasks easily with a clean and responsive interface.
              </p>
            </div>

            {/* Bottom Button */}
            <div className="p-4">
              <button className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition duration-300">
                Know More
              </button>
            </div>

          </div>

          {/* 5th */}

           <div className="bg-white rounded-2xl shadow-xl overflow-hidden flex flex-col hover:scale-95 transition duration-300">

            {/* Top Image */}
            <img
              src="./ecom.png"
              alt="Project"
              className="w-full h-48 object-cover"
            />

            {/* Middle Content */}
            <div className="p-6 flex-grow">
              <h3 className="text-xl font-semibold mb-3">
                E-Commerce Web Application
              </h3>
              <p className="text-gray-600">
              This project is a fully responsive E-Commerce website built using HTML, CSS, Bootstrap, and JavaScript. It allows users to browse products, add items to the cart, and view product details with a clean and user-friendly interface.
              </p>
            </div>

            {/* Bottom Button */}
            <div className="p-4">
              <button className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition duration-300">
                Know More
              </button>
            </div>

          </div>

          {/* 6th */}
           <div className="bg-white rounded-2xl shadow-xl overflow-hidden flex flex-col hover:scale-95 transition duration-300">

            {/* Top Image */}
            <img
              src="./food.png"
              alt="Project"
              className="w-full h-48 object-cover"
            />

            {/* Middle Content */}
            <div className="p-6 flex-grow">
              <h3 className="text-xl font-semibold mb-3">
                Foodie Website
              </h3>
              <p className="text-gray-600">
             The website is built using HTML, CSS, and Bootstrap, ensuring a responsive and visually attractive design across all devices."This is a modern foodie website designed to showcase delicious recipes in an appealing and user-friendly way.
              </p>
            </div>

            {/* Bottom Button */}
            <div className="p-4">
              <button className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition duration-300">
                Know More
              </button>
            </div>

          </div>
          {/* 7th */}
           <div className="bg-white rounded-2xl shadow-xl overflow-hidden flex flex-col hover:scale-95 transition duration-300">

            {/* Top Image */}
            <img
              src="./Group 42.png"
              alt="Project"
              className="w-full h-48 object-cover"
            />

            {/* Middle Content */}
            <div className="p-6 flex-grow">
              <h3 className="text-xl font-semibold mb-3">
                Mobile Asosories
              </h3>
              <p className="text-gray-600">
               This project is a fully responsive Mobile Asosories website built using HTML, CSS, Tailwind css, and React js. It allows users to browse products, add items to the cart, and view product details with a clean and user-friendly interface.
              </p>
            </div>

            {/* Bottom Button */}
            <div className="p-4">
              <button className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition duration-300">
                Know More
              </button>
            </div>

          </div>

        </div>
      </section>
    </div>
  );
};

export default Projects;
