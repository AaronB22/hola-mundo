import experss from 'express';

const app = experss();

const PORT= 3000;

app.get('/',(req,res)=>{
    res.send ("Hola, Mundo!")
})
app.listen(PORT, ()=>{
    console.log(`Server is running at
         http://localhost:${PORT}`)
})