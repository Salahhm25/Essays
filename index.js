import ejs from "ejs"
import express from "express"
import methodOverride from "method-override";
import readlinesync from "readline-sync";

const app = express()

app.use(express.urlencoded({extended:true}))

app.use(express.static('public'))
app.use(methodOverride('_methode'))

const year= new Date().getFullYear()


app.get('/',(req,res)=>{
    res.render('index.ejs',{year:year})
})
app.get('/Home',(req,res)=>{
    res.render('index.ejs',{year:year})
})
let essays=[]
app.post("/submit",(req,res)=>{
    const {title,essay} =req.body
    essays.push({ title, essay })
    res.render('index.ejs',{essays,year})
})

app.get('/essays/:title',(req,res)=>{
    const title= req.params.title;
    const essay = essays.find(e => e.title === title);
    res.render(`Essays.ejs`, { title:essay.title, text:essay.essay});
})

app.get('/essays/:title/Delete',(req,res)=>{
    const title =req.params.title;
    const indexessay= essays.findIndex(e =>e.title===title);
    const essay = essays.find(e => e.title === title);
    if (indexessay!==-1){
        essays.splice(indexessay,1)
    }
    res.render('index.ejs',{essays,year})
})

app.get('/essays/:title/Edit',(req,res)=>{
    const title =req.params.title;
    const essay= essays.find(e => e.title ===title);
    const indexessay=essays.findIndex(e => e.title ===title);
    console.log(essays)
    if (indexessay !==-1){
        const editedtitle= readlinesync.question('put your new title:');
        const editedessay= readlinesync.question("write your new essay! ")
        console.log(essay.essay, title)
        essays[indexessay]={title:editedtitle,essay:editedessay}
        console.log(essay.essay, title)
    }
    console.log(essays)
    res.render('index.ejs',{
        essays,year})
})

app.listen(3000, (req,res)=>{
    console.log('The server is running on port 3000')
})
