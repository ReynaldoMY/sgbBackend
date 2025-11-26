const tgroup = require('../models/tgroup_model');

module.exports = 
	{
		async getAll(req, res, next)
		{
			try 
			{
				console.log(req);
				const tcompany_id = req.params.tcompany_id;
				const tworkspace_id = req.params.tworkspace_id;
				const tuser_id = req.params.tuser_id;
				const tperson_id = req.params.tperson_id;
				const tgroup_object = await tgroup.getAll(tcompany_id, tworkspace_id, tuser_id, tperson_id);
				console.log(`Mensajes: ${tgroup_object}`);
				return res.status(201).json(tgroup_object);

			}
			catch (error)
			{
				console.log(`Error: ${error}`);
				return res.status(501).json({success:false, message: 'Error al obtener los datos'})
			}	
		},

		async getCountChatPending(req, res, next)
		{
			try 
			{
				console.log(req);
				const tcompany_id = req.params.tcompany_id;
				const tworkspace_id = req.params.tworkspace_id;
				const tuser_id = req.params.tuser_id;
				const tperson_id = req.params.tperson_id;
				const count = await tgroup.getCountChatPending(tcompany_id, tworkspace_id, tuser_id, tperson_id);
				console.log(`Mensajes: ${count}`);
				return res.status(201).json(count);

			}
			catch (error)
			{
				console.log(`Error: ${error}`);
				return res.status(501).json({success:false, message: 'Error al obtener los datos'})
			}	
		},		

		async getRecord(req, res, next)
		{
			try 
			{
				console.log(req);
				const tcompany_id = req.params.tcompany_id;
				const tworkspace_id = req.params.tworkspace_id;
				const tgroup_id = req.params.tgroup_id;
				const tgroup_object = await tgroup.getAll(tcompany_id, tworkspace_id, tgroup_id);
				console.log(`Mensajes: ${tgroup_object}`);
				return res.status(201).json(tgroup_object);

			}
			catch (error)
			{
				console.log(`Error: ${error}`);
				return res.status(501).json({success:false, message: 'Error al obtener los datos'})
			}	
		},		

        async create(req, res, next)
        {
            try
            {
                const data = req.body;
				const tgroup_id = await tgroup.create(data);

			    return res.status(201).json({success:true, message: 'Se creó con éxito', tgroup_id})                
			}
	                catch (error)
                        {
                                console.log(`Error: ${error}`);
                                return res.status(501).json({success:false, message: 'Error al obtener los datos'})
                        }
        },

		async updAccess(req, res, next)
        {
            try
            {
                console.log(req);
				const tcompany_id = req.params.tcompany_id;
				const tworkspace_id = req.params.tworkspace_id;
				const tuser_id = req.params.tuser_id;
				const tperson_id = req.params.tperson_id;
				const tgroup_id = req.params.tgroup_id;
				await tgroup.updAccess(tcompany_id, tworkspace_id, tuser_id, tperson_id, tgroup_id);
				
				return res.status(201).json({success:true, message: 'Se actualizó con éxito'})                
			}
	                catch (error)
                        {
                                console.log(`Error: ${error}`);
                                return res.status(501).json({success:false, message: 'Error al obtener los datos'})
                        }
        }
	}	
