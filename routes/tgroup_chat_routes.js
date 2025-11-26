const tgroup_chat_controller = require('../controllers/tgroup_chat_controller');
const jwt = require('../admin/jwt-token');

module.exports = (app) => 
{
	
	app.get('/tgroup_chat/getAll/:tcompany_id,:tworkspace_id,:tuser_id,:tperson_id,:tgroup_id', jwt.verifyToken, tgroup_chat_controller.getAll);
	app.post('/tgroup_chat/deleteMessageChat/:tcompany_id,:tgroup_id,:tperson_id,:tgroup_chat_id', jwt.verifyToken, tgroup_chat_controller.deleteMessageChat);
	app.post('/tgroup_chat/create', jwt.verifyToken, tgroup_chat_controller.create);
}	
