const express = require('express')
const mongoose = require('mongoose')
const Movie = require('./models/movie.model')

const app = express()

app.use(express.json())
app.use(express.urlencoded({extended:false}))

const port = process.env.PORT || 8000

app.listen(port, async ()=>{

    console.log(`Server started running successfully on port ${port}`)

    try{
        await mongoose.connect( process.env.DB_URL )
        console.log('Successfully connected to mongoDB server !')

        await Movie.create({
            name: "Runway 34",
            description: "This is a movie about a pilot doing risky landing",
            casts: ["Ajay Devgan", "Amitabh Bacchan"],
            trailerUrl: "NA",
            language: "Hindi",
            releaseDate: "16-04-2005",
            director: "NA",
            releaseStatus: "RELEASED"
        })
    }
    catch(error){
        console.log('Unable to connect : ', error)
    }

})