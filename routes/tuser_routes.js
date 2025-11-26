const tuser_controller = require('../controllers/tuser_controller');
const jwt = require('../admin/jwt-token');

module.exports = (app) => 
{	
	app.get('/tuser/getUser/:tuser_id', jwt.verifyToken, tuser_controller.getUser);
    app.get('/tuser/getLogin/:username,:password',  tuser_controller.getLogin);
    app.get('/tuser/getLoginType/:username',  tuser_controller.getLoginType);    
    app.get('/tuser/getAllCompanyWorkspace/:tuser_id', jwt.verifyToken, tuser_controller.getAllCompanyWorkspace);
    app.get('/tuser/updEnvironment/:tcompany_id,:tworkspace_id,:tuser_id', jwt.verifyToken, tuser_controller.updEnvironment);
    app.get('/tuser/validateVersionUpdate/:tuser_id,:version', jwt.verifyToken, tuser_controller.validateVersionUpdate);

    
}	
