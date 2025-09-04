import React, { useEffect, useRef,useState } from 'react'
import "./left.css"
import Modal from './modal'
import { useSelector } from 'react-redux'


//toggle is for right side rendering adn proejctclick is handlig click on project
//user fiedns is for for selecting friends on teh retaion of teh projject
const Left = ({toggle, setToggle,projectclick,user_friends,setProjectt}) => {
    let search_ref = useRef()

//getting projects 
    let [projects, setProjects] = useState([])
    let token = useSelector((state) => state.token);
    useEffect(() => {
      fetch('http://localhost:3001/get_project', {
        method: 'GET',
        credentials: 'include',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        }
      })
      .then(res => res.json())
      .then(data => {
        console.log(data);
        if (data.msg) {
          setProjects(data.projects.project);
        }
      })
      .catch(err => console.error(err));
    }, [])
    

//add and dsiplay modal
    let [modal,togglemodal]=useState(false)
    return (
        <>
            <div className="left_wrapper">
{/* this is teh search to go to a pojetc */}
                <div className='search'><input type="text" placeholder="Search" ref={search_ref} onChange={()=>{}}/></div>
                
                
{/*this is teh list of projetcs and to add prjects ue modal which lest add project adn friend also*/}
                <div className="project_list">

                    <div className="add">
                      <h6>Projects</h6>
                      <button onClick={()=>{togglemodal(true)}}>Add</button>



{/*this is for dsipaying model*/}
                      {modal && <Modal togglemodal={togglemodal} user_friends={user_friends} setProjects={setProjects} projects={projects}/>}

                    </div>

                    <ul style={{listStyleType:"none",margin:"0",padding:"0",overflowY:"auto",maxHeight:"100%"}}>
                        {projects && projects.map((project,index)=>{
                            return(
                                <li key={index} onClick={()=>{setToggle(true);projectclick(project)}}>
                                    {project.name}
                                </li>
                            )
                        })}
                    </ul>

                </div>

            </div>
        </>
    )
}

export default Left