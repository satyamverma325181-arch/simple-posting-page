const express = require("express")
const app = express();
const multer = require('multer')//ye image file ko upload karne ke liye hote hai 
const upload = multer( { dest: 'uploads/' })
const { v4: uuidv4 } = require("uuid")// yaha se hum ek id generate kar sakte hai 
uuidv4()
const port = 8080;

app.set("view engine", "ejs")//ejs ko use krne ke liye hai ye 
const path = require("path") // ye jo hai isse hum file import karte hai dusre folder se 
app.set("views", path.join(__dirname, "views"))
app.use(express.static(path.join(__dirname, "public")))


app.use('/uploads', express.static(path.join(__dirname,"uploads")))
let posts=[]

const methodOverride = require("method-override");// koi ek method ke cut kar ke dusre method ko use krne ke liye h

app.use(express.urlencoded({ extended: true })); //jo data frontend se aayege usko samjne ke liye hai ye
app.use(methodOverride("_method"));
//ye line 19-25 tak baad mein change karenge alst mein
// app.get("/", (req,res) => {
//     res.send(`sever is connected on ${port}`)
// })
app.get('/post', (req,res)=>{
    res.render('index.ejs', { posts })
} )
//////////////////////////////////////////
app.post("/post", upload.single("image"), (req,res)=>{
    let { username , content } = req.body;
    let id = uuidv4()
    let image = req.file ? "/uploads/" + req.file.filename:null
    posts.push({id, username, content, image})
    res.redirect("/post")
})

app.get("/post/new", (req,res)=>{
    res.render("blogscreate.ejs")
})

app.get("/post/:id", (req,res) => {
    let { id } = req.params;
    let post = posts.find((p) => id === p.id)
    res.render('shows.ejs', { post })
})

app.patch('/post/:id', (req,res) => {
 let { id } = req.params;
 let newcontent = req.body.content
    let post = posts.find((p) => id === p.id)
    post.content = newcontent

    res.redirect('/post')
})

app.get("/post/:id/edit", (req,res) =>{
    let { id } = req.params;
    let post = posts.find((p) => id === p.id)
    res.render("edit.ejs",{ post })
})


app.delete("/post/:id", (req, res) => {
  let { id } = req.params;
  posts = posts.filter((p) => id !== p.id);
  res.redirect("/post");
});

// app.get("/post/:id/edit", (req,res)=>{
//     let { id } =req.params;
//     let post = posts.filter( (p) => id === p.id)
//     res.render("/post")
    
// })





app.listen(port , () =>{
    console.log(`server is connected on ${port}`);
    
})