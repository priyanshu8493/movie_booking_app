const Movie = require('../models/movie.model')
const movieService = require('../services/movie.services')

const errorResponseBody = {
    error: {},
    data: {},
    message: 'Something went wrong, cannot process the requrest',
    success: false
}

const successResponseBody = {
    error: {},
    data: {},
    message: 'Succesfully fetched the resource ',
    success: true
}

const createMovie = async (req,res) => {
    try{

        const newMovie = await Movie.create( req.body )

        return res.status(201).json({
            success: true,
            error: {},
            data: newMovie,
            message: 'New movie created successfully !'
        })

    }
    catch(error){
        console.log(error)

        return res.status(500).json({
            success: false,
            error: error,
            data: {},
            message: 'Unexpected error'
        })
    }
}
// controller for deleting a movie by id

const deleteMovie = async ( req, res )=> {

    try{
        const response = await Movie.deleteOne({
            _id: req.params.id
        })
        return res.status(200).json({
            success: true,
            error: {},
            data: response,
            message: 'Movie deleted successfully !', 
        })
    }
    catch(error){
        console.log(error)
        return res.status(500).json({
            success: false,
            error: error,
            data: {},
            message: 'Could not delete the movie',
        })
    }
}

const getMovie = async (req,res)=>{

    try{
        const response = await movieService.getMovieById(req.params.id)

        if ( response.error ){

            errorResponseBody.error = response.error
            return res.status(respnose.code).json(errorResponseBody)
        }

        successResponseBody.data = response
        return res.status(200).json(successResponseBody)

    }catch(error){
        console.log(error)

        res.status(500).json(errorResponseBody)
    }
}

module.exports = {
    createMovie,
    deleteMovie,
    getMovie
}