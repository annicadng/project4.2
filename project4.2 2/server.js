const express = require('express')
const multer = require('multer')
const parser = require('body-parser')

const path = require('path')
const nedb = require("nedb")

// DATA_DIR lets the database + uploads live on a persistent volume in
// production. Defaults to the project folder so local dev is unchanged.
const DATA_DIR = process.env.DATA_DIR || __dirname

let database = new nedb({
  filename: path.join(DATA_DIR, "database.txt"),
  autoload: true
})

const encodedParser = parser.urlencoded({extended: true})

const app = express();

const upload = multer({dest: path.join(DATA_DIR, 'uploads')})

app.use(express.static('public'))
app.use(encodedParser)
app.set('view engine', 'ejs')

app.get("/", (request, response) => {
  let query = {}
  let sortQuery = {
  timestamp: -1
  }
  database.find(query).sort(sortQuery).exec((err, data)=>{
    response.render('mystore.ejs',{posts: data})
  });
})

app.get('/search', (req, res)=>{
  let searchTerm = req.query.searchTerm
  
  let query = {
    text: new RegExp(searchTerm)
  }
  
  database.find(query, (err,searchedData)=>{
    res.render('mystore.ejs',{posts: searchedData})
  })
});

app.get('/project4.2', (req,res)=>{
    res.render('home.ejs', {})
})

app.get('/project4.2/cart', (req,res)=>{
  res.render('cart.ejs', {})
})

app.get('/project4.2/favorites', (req,res)=>{
  res.render('favorites.ejs', {})
})

app.get('/project4.2/fever', (req,res)=>{
  res.render('fever.ejs', {})
})

app.get('/project4.2/trueblue', (req,res)=>{
  res.render('trueblue.ejs', {})
})

app.get('/project4.2/shazam', (req,res)=>{
  res.render('shazam.ejs', {})
})

app.get('/project4.2/mystore', (req,res)=>{
  database.find({}).sort({timestamp: -1}).exec((err, data)=>{
    res.render('mystore.ejs', {posts: data})
  })
})

// app.get('/project3/listing', (req,res)=>{
//   res.render('listing.ejs', {})
// })


app.post('/upload', upload.single("the-image"), (req, res)=>{
  console.log(req.body)
  
  let currDate = new Date()
  
  let data = {
    text: req.body.text,
    date: currDate.toLocaleString(),
    timestamp: currDate.getTime(),
    likes: 0
  }
  
  database.insert(data, (err, newData)=>{
    console.log(newData)
    res.redirect('/')
  })
});

app.get("/post/:id", (req, res)=>{
  let id = req.params.id
    let query = {
    _id: id
  }
  
  database.findOne(query, (err, individualPost)=>{
  res.render("singlePost.ejs", {post: individualPost})
  })
});
  
  app.post('/remove', (req,res)=>{
    let removedId = req.body.postId
    
    let query = {
      _id: removedId
    }
    
    database.remove(query, (err, numRemoved)=>{
      console.log(`num removed elements ${numRemoved}`)
      res.redirect('/')
    })
  })
  
  app.post('/like', (req,res)=>{
  let postId = req.body.postId
  
  let query = {
  _id: postId
  }
  
  let update = {
  $inc: {likes:1}
  }
  
  database.update(query, update, {}, (err,numUpdated)=>{
    console.log(`updated docs: ${numUpdated}`)
    res.redirect('/')
  })
  })
  
const PORT = process.env.PORT || 4946

app.listen(PORT, ()=> {
    console.log(`server starts on port ${PORT}`)
})



