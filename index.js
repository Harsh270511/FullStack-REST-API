  const express= require("express");
  const app=express();
  const path= require("path");
  const port = 8080;
  const { v4: uuidv4 }= require('uuid');
  const methodOverride= require("method-override");

  app.use(express.urlencoded({extended: true}));
  app.use(methodOverride("_method"));

  app.set("view engine","ejs");
  app.set("views", path.join(__dirname,"views"));
  app.use(express.static(path.join(__dirname,"public"))); 

  let posts=[
    {
      id: uuidv4(),
      username:"Harsh Maurya",
      content:"I love coding"
    },
    {
      id: uuidv4(),
      username:"Yash Maurya",
      content:"I love my Country",
    },  
    {
      id:uuidv4(),
      username:"Akansha Maurya",
      content:"I love India"
    },
  ];

  // All Paths
  app.get("/posts/new", (req, res)=>{
    res.render("new.ejs");
  });

  //form path
  app.get("/posts",(req,res)=>{
    res.render("index.ejs", {posts});
  });

  //submittion path
  app.post("/posts", (req, res)=>{
    let {username, content}= req.body;
    let id = uuidv4();
    posts.push({id, username, content});
    // res.send("post request working");
    res.redirect("/posts");
  });

  //Create form for update (Edit route)
  app.get("/posts/:id/edit",(req,res)=>{
    let {id}= req.params;
    let post = posts.find((p)=> id===p.id);
    res.render("edit.ejs",{post});
  });

  //implement: GET /posts/:id
  app.get("/posts/:id", (req,res)=>{
    let {id}=req.params;
    let post = posts.find((p)=> id===p.id);
    console.log(post);
    res.render("show.ejs",{post});
  });


  //Implement: PATCH 
  app.patch("/posts/:id",(req,res)=>{
    let {id}= req.params;
    let newContent= req.body.content;
    let post = posts.find((p)=> id===p.id);
    post.content= newContent;
    console.log(post);
    res.redirect("/posts");
  });
  
  //Implement: DELETE
  app.delete("/posts/:id",(req, res)=>{
    let {id}= req.params;
    posts= posts.filter((p)=> id !== p.id);
    res.redirect("/posts");
  });
  app.listen(port, ()=>{
    console.log(`port is listining at : ${port}`);
  });

