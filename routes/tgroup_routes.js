const tgroup_controller = require('../controllers/tgroup_controller');
const jwt = require('../admin/jwt-token');

module.exports = (app) => 
{	
	app.get('/tgroup/getAll/:tcompany_id,:tworkspace_id,:tuser_id,:tperson_id', jwt.verifyToken, tgroup_controller.getAll);
	app.get('/tgroup/getRecord/:tcompany_id,:tworkspace_id,:tgroup_id', jwt.verifyToken, tgroup_controller.getRecord);
	app.post('/tgroup/updAccess/:tcompany_id,:tworkspace_id,:tuser_id,:tperson_id,:tgroup_id', jwt.verifyToken, tgroup_controller.updAccess);
	app.get('/tgroup/getCountChatPending/:tcompany_id,:tworkspace_id,:tuser_id,:tperson_id', jwt.verifyToken, tgroup_controller.getCountChatPending);
	
}	
