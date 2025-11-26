const tposition_controller = require('../controllers/tposition_controller');
//const jwt = require('../admin/jwt-token');

module.exports = (app) => 
{	
    app.post('/tposition/getInfo',/*jwt.verifyToken, */tposition_controller.getInfo);    
}	
