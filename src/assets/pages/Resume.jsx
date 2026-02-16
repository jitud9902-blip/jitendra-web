import { useState } from "react";
import { FaLinkedin, FaInstagram, FaFacebook } from "react-icons/fa";

function Resume() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(formData);
    alert("Message Sent Successfully ✅");
  }

  return (
    <div className='bg-sky-500'>
      <div className=' h-screen  flex items-center justify-center' >
        <div>
          <img className="w-[500px]" src='./resume.png'></img>
          <a href='./resume.pdf' download>  <button className='bg-red-500 ml-[150px] mt-[10px] rounded-xl p-2 hover:scale-55 transition-transform duration-300 '> DownLoad </button></a>
        </div>
      </div>


    
<div className="min-h-screen bg-gray-700 flex justify-center items-center p-6">
  <div className="bg-white shadow-xl rounded-2xl p-8 w-full max-w-md">

    <h2 className="text-2xl font-bold text-center mb-6 text-gray-800">
      Contact Me
    </h2>

    <form onSubmit={handleSubmit} className="space-y-5">

      {/* Name */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Name
        </label>
        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          required
          className="w-full border border-gray-300 rounded-lg px-4 py-2
                     focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      {/* Email */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Email
        </label>
        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          required
          className="w-full border border-gray-300 rounded-lg px-4 py-2
                     focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      {/* Message */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Message
        </label>
        <textarea
          name="message"
          rows="4"
          value={formData.message}
          onChange={handleChange}
          required
          className="w-full border border-gray-300 rounded-lg px-4 py-2
                     focus:outline-none focus:ring-2 focus:ring-blue-500"
        ></textarea>
      </div>

      {/* Button */}
      <button
        type="submit"
        className="w-full bg-blue-600 text-white py-2.5 rounded-lg
                   hover:bg-blue-700 transition duration-300"
      >
        Send Message
      </button>

    </form>

    {/* Social Icons Section */}
    <div className="mt-8 flex justify-center space-x-6 text-2xl">

      <a 
        href="https://linkedin.com/in/yourprofile" 
        target="_blank" 
        rel="noopener noreferrer"
        className="text-gray-600 hover:text-blue-600 transition duration-300"
      >
        <FaLinkedin />
      </a>

      <a 
        href="https://instagram.com/yourprofile" 
        target="_blank" 
        rel="noopener noreferrer"
        className="text-gray-600 hover:text-pink-500 transition duration-300"
      >
        <FaInstagram />
      </a>

      <a 
        href="https://facebook.com/yourprofile" 
        target="_blank" 
        rel="noopener noreferrer"
        className="text-gray-600 hover:text-blue-500 transition duration-300"
      >
        <FaFacebook />
      </a>

    </div>

  </div>
</div>




   


    </div>



  )
}

export default Resume