const scim_controller = require('../controllers/scim_controller');

module.exports = (app) => 
{   
    app.get('/scim/v2/Users', scim_controller.Users);
    app.get('/scim/v2/Users/:tuser_id', scim_controller.Users);    
    app.post('/scim/v2/Users', scim_controller.Users);    
    app.delete('/scim/v2/Users/:tuser_id', scim_controller.Users);    

    app.get('/scim/v2/Groups', scim_controller.Groups);
    app.get('/scim/v2/Groups/:tgroup_id', scim_controller.Groups);    
    app.post('/scim/v2/Groups', scim_controller.Groups);    
    app.delete('/scim/v2/Groups/:tgroup_id', scim_controller.Groups);
    app.patch('/scim/v2/Groups/:tgroup_id', scim_controller.Groups);

    app.get('/scim/v2/ServiceProviderConfig', scim_controller.Config);    
    
}
