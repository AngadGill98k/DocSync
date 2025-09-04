import React, { useEffect } from 'react'
import ReactQuill from "react-quill";
import "react-quill/dist/quill.snow.css";
import "./right.css"
const Right = ({project,socket}) => {

    useEffect(() => {
      
      socket.emit("join_room", project._id);
      socket.on("receive_message", (deltaObj) => {
        console.log("reciving delta obj",deltaObj);
      })

      return () => {
        socket.emit("leave_room", project._id);
      }
    }, [])
    
    let handlechange=(content,deltaObj,source,editor)=>{
      console.log("Delta of this change:", deltaObj);
      socket.emit("send_message", {deltaObj,roomid:project._id});
    }
  return (
    <>
        <div className="right_con">
{/* to add people to proj and see current members */}
            <div className="sub_nav">

            </div>


{/* workspace */}
            <div className="main">
                <ReactQuill 
      theme="snow" 
      onChange={handlechange} 
      style={{ height: "400px" }} // or any height
  />
            </div>
        </div>
    </>
  )
}

export default Right


// When you do:

// <ReactQuill onChange={(content, delta, source, editor) => {}} />


// You get four arguments:

// 1. content

// Type: string

// What it is: The current editor content as HTML.

// Use case: If you just want to save HTML version of the document.

// console.log(content); // "<p>Hello <strong>world</strong></p>"

// 2. delta (sometimes called deltaObj)

// Type: Delta (Quill delta object)

// What it is: Represents only the change that just happened.

// Use case: If you want incremental updates for collaboration.

// Example delta for typing “Hello”:

// {
//   "ops": [
//     { "insert": "Hello" }
//   ]
// }


// You can send this over WebSocket/Socket.IO to sync edits with other users.

// 3. source

// Type: string

// Values: "user", "api", or "silent"

// What it is: Tells where the change came from.

// Value	Meaning
// "user"	User typed or interacted with editor
// "api"	Programmatically changed by your code
// "silent"	Programmatic change that should not trigger events

// Use case: Avoid loops in collaborative apps:

// if (source === "user") {
//   socket.emit("editDocument", delta);
// }

// 4. editor

// Type: Quill instance

// What it is: Full Quill editor object.

// Use case: Lets you access methods like:

// editor.getContents(); // full delta of entire document
// editor.getText();     // plain text
// editor.getHTML();     // HTML content


// Needed when you want the whole document state, not just the latest change.

// Example: Using all four
// const handleChange = (content, delta, source, editor) => {
//   console.log("HTML:", content);
//   console.log("Delta (change only):", delta);
//   console.log("Source:", source);
//   console.log("Full delta:", editor.getContents());
// };


// content → save HTML

// delta → send incremental changes to other users

// source → check if change is user-typed

// editor.getContents() → save full document as delta in DB

// If you want, I can make a diagram showing how content, delta, source, and editor flow in real-time collaborative editing — it makes it super clear.