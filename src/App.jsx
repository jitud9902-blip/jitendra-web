import Nav from './assets/components/Nav'
import {Routes,Route} from 'react-router-dom'
import Home from './assets/pages/Home'
import Education from './assets/pages/Education'
import Skill from './assets/pages/Skill'
import Resume from './assets/pages/Resume'
import Projects from './assets/pages/Projects'
import './App.css'

function App() {
 

  return (
    <>
<Nav/>

<Routes>
<Route path='/' element={<Home/>}/>
<Route path='/edu' element={<Education/>}/>
<Route path='/skill' element={<Skill/>}/>
<Route path='/resume' element={<Resume/>}/>
<Route path='/projects' element={<Projects/>}/>
 

</Routes>
      
    </>
  )
}

export default App
