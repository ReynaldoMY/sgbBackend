const tgroup_chat = require('../models/tgroup_chat_model');

module.exports = 
	{
		async getAll(req, res, next)
		{
			try 
			{
				const tcompany_id = req.params.tcompany_id;
				const tworkspace_id = req.params.tworkspace_id;
				const tuser_id = req.params.tuser_id;
				const tperson_id = req.params.tperson_id;
				const tgroup_id = req.params.tgroup_id;
				const tgroup_chat_object = await tgroup_chat.getAll(tcompany_id, tworkspace_id, tuser_id, tperson_id, tgroup_id);
				return res.status(201).json(tgroup_chat_object);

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
				console.log(data);
				const tgroup_chat_id = await tgroup_chat.create(data);

			    return res.status(201).json({success:true, message: 'Se creó con éxito', tgroup_chat_id})                
			}
	                catch (error)
                        {
                                console.log(`Error: ${error}`);
                                return res.status(501).json({success:false, message: 'Error al obtener los datos'})
                        }
        },
		async deleteMessageChat(req, res, next)
		{
			try 
			{
				const tcompany_id = req.params.tcompany_id;
				const tgroup_id = req.params.tgroup_id;
				const tperson_id = req.params.tperson_id;
				const tgroup_chat_id = req.params.tgroup_chat_id;				
				const tgroup_chat_object = await tgroup_chat.deleteMessageChat(tcompany_id, tgroup_id, tperson_id, tgroup_chat_id);
				return res.status(201).json(tgroup_chat_object);

			}
			catch (error)
			{
				console.log(`Error: ${error}`);
				return res.status(501).json({success:false, message: 'Error al obtener los datos'})
			}	
		},	

	}	
