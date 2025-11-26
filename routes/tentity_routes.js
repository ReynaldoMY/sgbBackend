const tentity_controller = require('../controllers/tentity_controller');
const jwt = require('../admin/jwt-token');

module.exports = (app) => 
{		
    app.get('/tentity/getAll/:tcompany_id,:tworkspace_id,:tuser_id,:tperson_id,:tposition_id,:tentity_type', jwt.verifyToken, tentity_controller.getAll);
    app.get('/tentity/getInbox/:tcompany_id,:tworkspace_id,:tuser_id,:tperson_id', jwt.verifyToken, tentity_controller.getInbox);
    app.get('/tentity/getEntityData/:tcompany_id,:tworkspace_id,:tuser_id,:tperson_id,:tentity_type,:tentity_id', jwt.verifyToken, tentity_controller.getEntityData);
    app.get('/tentity/getRequestData/:tcompany_id,:tworkspace_id,:tuser_id,:tperson_id,:trequest_instance_id', jwt.verifyToken, tentity_controller.getRequestData);
    app.post('/tentity/saveRequestData/:tcompany_id,:tworkspace_id,:tuser_id,:tperson_id,:trequest_instance_id', jwt.verifyToken, tentity_controller.saveRequestData);
    app.get('/tentity/getRequestDataSingleFile/:tcompany_id,:tworkspace_id,:tuser_id,:tperson_id,:trequest_instance_id', jwt.verifyToken, tentity_controller.getRequestDataSingleFile);
    

    app.get('/tentity/sendRequestReceivers/:tcompany_id,:tworkspace_id,:tuser_id,:tperson_id,:trequest_instance_id', jwt.verifyToken, tentity_controller.sendRequestReceivers);
    app.get('/tentity/saveEntityReviserApproval/:tcompany_id,:tworkspace_id,:tuser_id,:tperson_id,:tentity_type,:tentity_id,:approval_type', jwt.verifyToken, tentity_controller.saveEntityReviserApproval);
    app.post('/tentity/saveEntityReviserData/:tcompany_id,:tworkspace_id,:tuser_id,:tperson_id,:tentity_type,:tentity_id', jwt.verifyToken, tentity_controller.saveEntityReviserData);
    app.get('/tentity/getEntityReviserData/:tcompany_id,:tworkspace_id,:tuser_id,:tperson_id,:tentity_type,:tentity_id', jwt.verifyToken, tentity_controller.getEntityReviserData);

    app.get('/tentity/getEntityS3getSignedUrl/:tcompany_id,:tworkspace_id,:tuser_id,:tperson_id,:tentity_type,:tentity_id,:bucketName', jwt.verifyToken, tentity_controller.getEntityS3getSignedUrl);
    app.get('/tentity/getRequestContentS3getSignedUrl/:tcompany_id,:tworkspace_id,:tuser_id,:tperson_id,:tentity_type,:tentity_id,:bucketName', jwt.verifyToken, tentity_controller.getRequestContentS3getSignedUrl);
    app.get('/tentity/getEntitySpecificData/:tcompany_id,:tworkspace_id,:tuser_id,:tperson_id,:tentity_type,:tentity_id', jwt.verifyToken, tentity_controller.getEntitySpecificData);
    
}	
