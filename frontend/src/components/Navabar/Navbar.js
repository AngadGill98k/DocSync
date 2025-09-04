import React, { useRef, useState } from 'react'

import "./nav.css"
import { useSelector } from "react-redux";
//user friensd are user friend appendingf for no widrectyl o req syste 
const Navbar = ({ friends, setFriends }) => {
  let token = useSelector((state) => state.token);
  let [toggle, setToggle] = useState(false);
  let searchref = useRef()
  let [results, setResults] = useState([])
  let [msg, setmsg] = useState('')
  let search = () => {
    console.log(searchref.current.value);
    console.log("token beig sent ", token);
    let query = encodeURIComponent(searchref.current.value);
    fetch(`http://localhost:3001/search_user?name=${query}`, {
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
          setResults([data.user]);
        }
      })
      .catch(err => console.error(err));
  }


  function handle_friend_add(user) {
    console.log(user);
    let checking = friends.find(friend => friend.id === user._id);

    if (checking) {
      setmsg("already friend");
      console.log("already friend");
      return; 
    }
    fetch('http://localhost:3001/add_friend', {
      method: 'PUT',
      credentials: 'include',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify({ friend: user })
    })
      .then(res => res.json())
      .then(data => {
        console.log(data);
        if (data.msg) {
          setmsg("friend added")
          setFriends([...friends, user])
        }
      })
      .catch(err => console.error(err));
  }
  return (
    <>
      <div className="nav_con">
        {/* this is logo for app*/}
        <span >this is for logo</span>



        {/* this is adding friends*/}
        <button onClick={() => { setToggle(!toggle) }}>friedns logo</button>
        {toggle && (<>
          <div>
            <input ref={searchref} type="text" placeholder='enter friend name' />
            <button onClick={() => { search() }}>Search</button>
          </div>
          <div>
            {results.map((user, index) => {
              return (
                <div key={index}>
                  <p>{user.name}</p>
                  <button onClick={() => { handle_friend_add(user) }}>add</button>
                  <span>{msg}</span>
                </div>
              )
            })}
          </div>
        </>)}
      </div>
    </>
  )
}

export default Navbar