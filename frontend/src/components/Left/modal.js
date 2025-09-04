import React, { useRef, useState } from 'react'
import { useSelector } from 'react-redux';



//userfriends is to selct friend 
//togglemodal is hiddeth modal when presed  back
const Modal = ({ user_friends, togglemodal,setProjects,projects }) => {
  let addref = useRef('')
  let token = useSelector((state) => state.token);
  let selectRef=useRef()
  let [friends, setFriends] = useState([])
//toadd project
  let addproj = () => {
    console.log("adding project ane and teh finds ",addref.current.value,friends);
    fetch('http://localhost:3001/adding_project', {
      method: 'POST',
      credentials: 'include',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify({
        friends, name: addref.current.value
      })
    })
      .then(res => res.json())
      .then(data => {
        console.log(data);
        if(data.msg){
          setProjects([...projects,data.project])
        }
      })
      .catch(err => console.error(err));
  }
  return (
    <>
      <div className='modal_con'>
{/* this is for goin bck */}
        <div className='modal_head'>
          <h3>Add projects</h3>
          <button onClick={() => { togglemodal(false) }}>Back</button>
        </div>

{/* this is for typing the name of the prject */}
        <input ref={addref} type="text" />

{/* this is foraddng friendds to th protc  */}
        <div className='modal_friends'>
        {/* this is for selcting one firend at a time  */}
          <div>
            <select ref={selectRef}>
              <option value="">Select Friend</option>
              {user_friends.map((friend) => {
                console.log(friend);
                return(
                <option key={friend._id} value={JSON.stringify({id:friend.id,name:friend.name})}>
                  {friend.name}
                </option>
              )})}
            </select>

            <button onClick={()=>{
              if(friends.find((f)=>f.id===JSON.parse(selectRef.current.value).id)) return
              setFriends([...friends,JSON.parse(selectRef.current.value)])}
              }>Add Friend</button>
          </div>
        {/* renderi the friends the array that will be added tio porect and can also remov tem  */}
          <ul>
              {friends && friends.map((friend,index)=>{
                return(
                  <>
                  <li key={index}>
                    <div>
                    <p>{friend.name}</p>
                    <button onClick={()=>{setFriends(friends.filter((f)=>f!==friend))}}>Remove</button>
                    </div>
                  </li>
                  </>
              )
              })}
          </ul>
        
        </div>
{/* this is for saving in db and sen ding fetch */}
        <button onClick={() => { addproj() }}>Add Proj</button>
      </div>
    </>
  )
}

export default Modal