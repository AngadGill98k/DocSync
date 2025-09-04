import express from "express";
import path from "path";
const app=express();
const PORT=3001


import http from "http";
const server=http.createServer(app)
import { Server } from "socket.io";

export const io = new Server(server, {
  cors: {
    origin: "http://localhost:3000",
    methods: ["GET", "POST"],
    credentials: true,
  },
});
import socketHandler from "./sockets.js";
socketHandler(io);

 


app.use(express.json());
// app.use(express.static(path.join(__dirname,"public")));










import cors from "cors";
app.use(cors({
    origin:"http://localhost:3000",
    credentials:true
}));




import {passport} from "./auth.js"
app.use(passport.initialize());



import multer from "multer";
import storage from "./multer.js";
const upload=multer({storage:storage});


app.use('/uploads', express.static('uploads'));







import {signin,signup,logout} from "./controllers/login.js"
app.post('/signin', signin);

app.post('/signup', signup);

app.post('/logout', logout);
//use this is proected routes passport.authenticate('jwt', { session: false }),


import {user,search_user,add_friend,adding_project,get_project} from "./controllers/user.js"
app.get('/user',passport.authenticate('jwt', { session: false }),user);

app.get('/get_project',passport.authenticate('jwt', { session: false }),get_project);

app.get('/search_user',passport.authenticate('jwt', { session: false }),search_user);

app.put('/add_friend',passport.authenticate('jwt', { session: false }),add_friend);

app.post('/adding_project',passport.authenticate('jwt', { session: false }),adding_project)



import { project } from "./controllers/project.js";
app.post('/project',passport.authenticate('jwt', { session: false }),project);



server.listen(PORT,()=>{
    console.log("server started");
})
