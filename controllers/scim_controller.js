const scim = require('../models/scim_model');


module.exports = 
    {

       async Config(req, res, next)
        {
            try 	
            {
                var scim_object = await scim.config();    
                var result = scim_object[0].result;
                return res.status(201).json(result);
            }
            catch (error)
            {
                console.log(`Error: ${error}`);
                return res.status(501).json({success:false, message: 'Error al obtener los datos'})
            }            
        },

        async Users(req, res, next)
        {
            try 	
            {
                const authHeader = req.headers['authorization'];
                const token = authHeader && authHeader.split(' ')[1]; // "Bearer <token>"
                console.log(`Scim Object token: ${token}`);

                if (!token) {
                    return res.status(401).json({ error: 'Missing Bearer token' });
                }                

                //console.log(`Scim req: ${JSON.stringify(req)}`);

                // Captura el filtro si existe
                var filtro_json = {};
                const filter = req.query.filter;
                console.log("filter:", req.query.filter);
                console.log("query:", req.query);
                console.log("body:", req.body);
                console.log("params:", req.params);
                console.log("url:", req.url);


                if (filter) {
                    // Ejemplo: filter = 'userName eq "user@domain.com"'
                    const match = filter.match(/(\w+)\s+eq\s+"([^"]+)"/);
                    if (!match) {
                        return res.status(400).json({ error: "Invalid filter syntax" });
                    }

                    const filter_field = match[1]; // 'userName'
                    //console.log(`filter_field: ${filter_field}`);
                    const filter_value = match[2]; // 'user@domain.com'
                    //console.log(`filter_value: ${filter_value}`);

                    filtro_json = JSON.stringify({ [filter_field]: filter_value });
                    console.log(`filtro_json: ${filtro_json}`);
                }

                switch (req.method)
                {
                    case 'POST':
                                // Si existen parámtros de body, se procede a crear.
                                var data = JSON.stringify(req.body);
                                console.log(`data: ${data}`);
                                if (data)
                                {
                                    var scim_object = await scim.createUser(token, data);
                                    console.log(`Scim Object: ${JSON.stringify(scim_object)}`);
                                    
                                    // return res.status(201).json(scim_object);

                                    var result = scim_object[0].result;
                                    return res.status(201).json(result);
                                }
                                break;

                    case 'DELETE':
                                var tuser_id = req.params.tuser_id;
                                var scim_object = await scim.deleteUser(token, tuser_id);
                                if (scim_object)
                                {
                                    console.log(`Scim Object: ${JSON.stringify(scim_object)}`);
                                    // return res.status(201).json(scim_object);  

                                    var result = scim_object[0].result;
                                    return res.status(201).json(result);
                                }
                                break;                                

                    case 'GET' :
                                var tuser_id = req.params.tuser_id;
                                var scim_object = await scim.Users(token, tuser_id, filtro_json);
                                if (scim_object)
                                {
                                    console.log(`Scim Object: ${JSON.stringify(scim_object)}`);
                                    // return res.status(201).json(scim_object);  

                                    var result = scim_object[0].result;
                                    return res.status(201).json(result);
                                }
                                break;                      

                }

            }
            catch (error)
            {
                console.log(`Error: ${error}`);
                return res.status(501).json({success:false, message: 'Error al obtener los datos'})
            }	
        },

        async Groups(req, res, next)
        {
            try 	
            {
                const authHeader = req.headers['authorization'];
                const token = authHeader && authHeader.split(' ')[1]; // "Bearer <token>"
                console.log(`Scim Object token: ${token}`);

                if (!token) {
                    return res.status(401).json({ error: 'Missing Bearer token' });
                }                

                //console.log(`Scim req: ${JSON.stringify(req)}`);

                // Captura el filtro si existe
                var filtro_json = {};
                const filter = req.query.filter;
                console.log("filter:", req.query.filter);
                console.log("query:", req.query);
                console.log("body:", req.body);
                console.log("params:", req.params);
                console.log("url:", req.url);


                if (filter) {
                    // Ejemplo: filter = 'userName eq "user@domain.com"'
                    const match = filter.match(/(\w+)\s+eq\s+"([^"]+)"/);
                    if (!match) {
                        return res.status(400).json({ error: "Invalid filter syntax" });
                    }

                    const filter_field = match[1]; // 'userName'
                    //console.log(`filter_field: ${filter_field}`);
                    const filter_value = match[2]; // 'user@domain.com'
                    //console.log(`filter_value: ${filter_value}`);

                    filtro_json = JSON.stringify({ [filter_field]: filter_value });
                    console.log(`filtro_json: ${filtro_json}`);
                }

                switch (req.method)
                {
                    case 'POST':
                                // Si existen parámtros de body, se procede a crear.
                                var data = JSON.stringify(req.body);
                                console.log(`data: ${data}`);
                                if (data)
                                {
                                    var scim_object = await scim.createGroup(token, data);
                                    console.log(`Scim Object: ${JSON.stringify(scim_object)}`);
                                    
                                    // return res.status(201).json(scim_object);

                                    var result = scim_object[0].result;
                                    return res.status(201).json(result);
                                }
                                break;

                    case 'DELETE':
                                var tgroup_id = req.params.tgroup_id;
                                var scim_object = await scim.deleteGroup(token, tgroup_id);
                                if (scim_object)
                                {
                                    console.log(`Scim Object: ${JSON.stringify(scim_object)}`);
                                    // return res.status(201).json(scim_object);  

                                    var result = scim_object[0].result;
                                    return res.status(201).json(result);
                                }
                                break;                                

                    case 'GET' :
                                var tgroup_id = req.params.tgroup_id;
                                console.log("tgroup_id:", tgroup_id);
                                var scim_object = await scim.Groups(token, tgroup_id, filtro_json);
                                if (scim_object)
                                {
                                    console.log(`Scim Object: ${JSON.stringify(scim_object)}`);
                                    // return res.status(201).json(scim_object);  

                                    var result = scim_object[0].result;
                                    return res.status(200).json(result);
                                }
                                break;     
                                
                    case 'PATCH' :
                                var tgroup_id = req.params.tgroup_id;
                                var data = JSON.stringify(req.body);
                                console.log("data:", data);
                                var scim_object = await scim.updateGroup(token, tgroup_id, data);
                                if (scim_object)
                                {
                                    console.log(`Scim Object: ${JSON.stringify(scim_object)}`);
                                    // return res.status(201).json(scim_object);  

                                    var result = scim_object[0].result;
                                    return res.status(200).json(result);
                                }
                                break;     

                }

            }
            catch (error)
            {
                console.log(`Error: ${error}`);
                return res.status(501).json({success:false, message: 'Error al obtener los datos'})
            }	
        },
    }	
