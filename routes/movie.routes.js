const movieController = require('../controllers/movie.controllers')

const routes = (app)=>{
    app.post('/mca/api/v1/movies', movieController.createMovie )

    app.delete('/mca/api/v1/movies/:id', movieController.deleteMovie)

    app.get('/mca/api/v1/movies/:id', movieController.getMovie)
}

module.exports = routes