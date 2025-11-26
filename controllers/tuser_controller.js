const { JWT_SECRET_KEY, JWT_EXPIRES_IN } = require('../admin/jwt-token');
const tuser = require('../models/tuser_model');
const jwt = require('jsonwebtoken');

module.exports = 
	{
		async getUser(req, res, next)
		{
			try 
			{
				const tuser_id = req.params.tuser_id;
				
				const tuser_object = await tuser.getUser(tuser_id);
				console.log(`Objeto: ${tuser_object}`);
				return res.status(201).json(tuser_object);

			}
			catch (error)
			{
				console.log(`Error: ${error}`);
				return res.status(501).json({success:false, message: 'Error al obtener los datos'})
			}	
		},

		async getLoginType(req, res, next)
		{
			try 
			{
				const username = req.params.username;
				
				const gb_user = { username: username }								
				const jwt_token = jwt.sign({gb_user: gb_user}, JWT_SECRET_KEY, {expiresIn: JWT_EXPIRES_IN});				
				const tuser_object = await tuser.getLoginType(username, jwt_token);

				console.log(`Objeto: ${tuser_object}`);
				return res.status(201).json(tuser_object);

			}
			catch (error)
			{
				console.log(`Error: ${error}`);
				return res.status(501).json({success:false, message: 'Error al obtener los datos'})
			}	
		},


		async getLogin(req, res, next)
		{
			try 
			{
				const username = req.params.username;
				const password = req.params.password;			

				const gb_user = { username: username }								
				const jwt_token = jwt.sign({gb_user: gb_user}, JWT_SECRET_KEY, {expiresIn: JWT_EXPIRES_IN});
				const tuser_object = await tuser.getLogin(username, password, jwt_token);
				
				// Si es que se tiene éxito en la conexión, se crea el token.
				if (tuser_object["tuser_id"] == 0)
				{
					return res.status(404).json(tuser_object);
				}

				console.log(`Objeto: ${tuser_object}`);
				return res.status(201).json(tuser_object);

			}
			catch (error)
			{
				console.log(`Error: ${error}`);
				return res.status(501).json({success:false, message: 'Error al obtener los datos'})
			}	
		},		

		async getAllCompanyWorkspace(req, res, next)
		{
			try 
			{
				const tuser_id = req.params.tuser_id;
				
				const tuser_object = await tuser.getAllCompanyWorkspace(tuser_id);
				console.log(`Objeto: ${tuser_object}`);
				return res.status(201).json(tuser_object);

			}
			catch (error)
			{
				console.log(`Error: ${error}`);
				return res.status(501).json({success:false, message: 'Error al obtener los datos'})
			}	
		},		


		async updEnvironment(req, res, next)
		{
			try 
			{
				const tcompany_id = req.params.tcompany_id;
				const tworkspace_id = req.params.tworkspace_id;
				const tuser_id = req.params.tuser_id;
				
				const tuser_object = await tuser.updEnvironment(tcompany_id, tworkspace_id, tuser_id);
				console.log(`Objeto: ${tuser_object}`);
				return res.status(201).json(tuser_object);

			}
			catch (error)
			{
				console.log(`Error: ${error}`);
				return res.status(501).json({success:false, message: 'Error al obtener los datos'})
			}	
		},			


		async validateVersionUpdate(req, res, next)
		{
			try 
			{

				const tuser_id = req.params.tuser_id;
				const version = req.params.version;
				const tuser_object = await tuser.validateVersionUpdate(tuser_id, version);
				console.log(`Objeto: ${tuser_object}`);
				return res.status(201).json(tuser_object);

			}
			catch (error)
			{
				console.log(`Error: ${error}`);
				return res.status(501).json({success:false, message: 'Error al obtener los datos'})
			}	
		},			
	}	
