import logo from './logo.svg';
import './App.css';
import { useEffect, useRef, useState } from 'react';
import { io } from 'socket.io-client';
import Navbar from './components/Navabar/Navbar';
import Left from './components/Left/Left';
import Right from './components/Right/Right';
import { useSelector } from 'react-redux';

function App() {

  let [socket, setSocket] = useState(null);
  let token = useSelector((state) => state.token);
  useEffect(() => {
  const newSocket = io("http://localhost:3001");
  setSocket(newSocket);

  console.log("user info being received");
  console.log("toekn being sent",token);
  const fetchData = async () => {
    try {
      const res = await fetch('http://localhost:3001/user', {
        method: 'GET',
        credentials: 'include',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        }
      });
      const data = await res.json();
      console.log(data);
      if (data.msg) {
        setFriends(data.user.friend);
        setProject(data.user.project);
      }
    } catch (err) {
      console.error(err);
    }
  };

  fetchData();


  newSocket.on("connect", () => {
        console.log("✅ Connected to socket:", newSocket.id);
      });

      newSocket.on("disconnect", () => {
        console.log("❌ Disconnected from socket");
      });


  return () => {
    if (newSocket) {
      newSocket.disconnect(); // cleanup
    }
  };
}, []);

  // useEffect(() => {
  //   if (socket) {

      
  //   }
  // }, [socket]);

//this is when user clciks on prioject rigt side remder 
  let [toggle, setToggle] = useState(false);
//this is for getting friends list of the ser not project
  let [friends, setFriends] = useState([]);
//this is seeting te project after teh user clicks
  let [project, setProject] = useState({});
  let projectclick=(project)=>{
    console.log(project);
    fetch('http://localhost:3001/project', {
      method: 'POST',
      credentials: 'include',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify({ project })
    })
    .then(res => res.json())
    .then(data => {
      console.log(data);
      if(data.msg){
        setProject(data.project);
        setFriends(data.user.friends);
      }
    })
    .catch(err => console.error(err));
  }
  return (
    <>
      <div className="app_con">

            <div style={{ width: "100%", height: "5vh" }}><Navbar friends={friends} setFriends={setFriends} /></div>

            <div style={{height:"95vh",width:"100%", display:"flex",flexDirection:"row",boxSizing:"border-box"}}>
                    {/* this is the left side of the screen it shows teh list of projects */}
                    <div className="left_con">
                          <Left toggle={toggle} setToggle={setToggle} projectclick={projectclick} user_friends={friends} />
                    </div>

                    {/* this is teh right side f teh screen it shows teh current project */}
                    {toggle && <div className="right_con">
                          <Right project={project}  socket={socket}/>
                    </div>}
            </div>

      </div>

    </>
  );
}

export default App;
