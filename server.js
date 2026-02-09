const express=require('express');
const cors= require('cors')
const app= express();
const port=3000;
app.use(cors());
app.use(express.json());
app.use('/api/tokens' , require('./routes/tokens'));
app.use('/api/doctorsType/by-type' , require('./routes/doctorsType') );
app.use('/api/doctors', require('./routes/doctors'));
app.use('/api/patients ' , require('./routes/patients'));
app.get('/',(req,res)=>{
    console.log('API IS RUNNING');
    res.send('API IS RUNNING');

})

app.listen(port,()=>

{
    console.log(`Server is running on port ${port}`);
}
);