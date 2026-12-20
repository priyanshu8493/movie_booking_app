const movieController = require('../controllers/movie.controllers')

const routes = (app)=>{
    app.post('/mca/api/v1/movies', movieController.createMovie )
}

module.exports = routes