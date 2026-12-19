const express = require('express')
const mongoose = require('mongoose')

const app = express()

app.use(express.json())
app.use(express.urlencoded({extended:false}))

const port = process.env.PORT || 8000

app.listen(port, async ()=>{
    console.log(`Server started running successfully on port ${port}`)

    try{
        await mongoose.connect( process.env.DB_URL )
        console.log('Successfully connected to mongoDB server !')
    }
    catch(error){
        console.log('Unable to connect : ', error)
    }

})