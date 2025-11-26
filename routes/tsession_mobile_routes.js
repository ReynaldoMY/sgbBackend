const tsession_mobile_controller = require('../controllers/tsession_mobile_controller');
const jwt = require('../admin/jwt-token');

module.exports = (app) => 
{	
	app.get('/tsession_mobile/getToken/:tuser_id', jwt.verifyToken, tsession_mobile_controller.getToken);
	app.post('/tsession_mobile/pushGroupNotification/', jwt.verifyToken, tsession_mobile_controller.pushGroupNotification);
	app.post('/tsession_mobile/create/', jwt.verifyToken, tsession_mobile_controller.create);
	app.post('/tsession_mobile/pushMobileNotification/', jwt.verifyToken, tsession_mobile_controller.pushMobileNotification);	

}	
