const tcourse_controller = require('../controllers/tcourse_controller');
const jwt = require('../admin/jwt-token');

module.exports = (app) => 
{
		
    app.get('/tcourse/getEnrollmentInstance/:tcompany_id,:tworkspace_id,:tuser_id,:tperson_id,:tenrollment_instance_tcourse_id', jwt.verifyToken, tcourse_controller.getEnrollmentInstance);
    app.get('/tcourse/getEnrollmentInstanceContent/:tcompany_id,:tworkspace_id,:tuser_id,:tperson_id,:tenrollment_instance_tcourse_id', jwt.verifyToken, tcourse_controller.getEnrollmentInstanceContent);
    app.get('/tcourse/getEnrollmentInstanceContentHtml/:tcompany_id,:tworkspace_id,:tuser_id,:tperson_id,:tenrollment_instance_tcourse_id,:tcourse_content_id', jwt.verifyToken, tcourse_controller.getEnrollmentInstanceContentHtml);

    app.get('/tcourse/getCourseContentConsolidateHtmlItems/:tcompany_id,:tworkspace_id,:tuser_id,:tperson_id,:tcourse_content_id', jwt.verifyToken, tcourse_controller.getCourseContentConsolidateHtmlItems);
    app.get('/tcourse/getCourseContentS3getSignedUrl/:tcompany_id,:tworkspace_id,:tuser_id,:tperson_id,:tcourse_content_id,:bucketName', jwt.verifyToken, tcourse_controller.getCourseContentS3getSignedUrl);

    app.get('/tcourse/getEnrollmentInstanceContentItems/:tcompany_id,:tworkspace_id,:tuser_id,:tperson_id,:tenrollment_instance_tcourse_id,:tcourse_content_id', jwt.verifyToken, tcourse_controller.getEnrollmentInstanceContentItems);
    app.get('/tcourse/getEnrollmentInstanceContentItemOptions/:tcompany_id,:tworkspace_id,:tuser_id,:tperson_id,:tenrollment_instance_tcourse_id,:tcourse_content_item_id', jwt.verifyToken, tcourse_controller.getEnrollmentInstanceContentItemOptions);
    app.post('/tcourse/saveAssessmentAnswer/:tcompany_id,:tworkspace_id,:tuser_id,:tperson_id,:tenrollment_instance_tcourse_id,:tcourse_content_item_id', jwt.verifyToken, tcourse_controller.saveAssessmentAnswer);
    
    app.get('/tcourse/getCourseS3getSignedUrl/:tcompany_id,:tworkspace_id,:tuser_id,:tperson_id,:tentity_type,:tentity_id,:bucketName', jwt.verifyToken, tcourse_controller.getCourseS3getSignedUrl);    
    
}
