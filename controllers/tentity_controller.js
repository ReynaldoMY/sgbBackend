const tentity = require('../models/tentity_model');
var crypto = require('crypto');
const { S3Client, GetObjectCommand } = require("@aws-sdk/client-s3");
const { getSignedUrl } = require("@aws-sdk/s3-request-presigner");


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
                const tposition_id = req.params.tposition_id;
                const tentity_type = req.params.tentity_type;
				
				const tentity_object = await tentity.getAll(tcompany_id, tworkspace_id, tuser_id, tperson_id, tposition_id, tentity_type);
				console.log(`Mensajes: ${tentity_object}`);
				return res.status(201).json(tentity_object);

			}
			catch (error)
			{
				console.log(`Error: ${error}`);
				return res.status(501).json({success:false, message: 'Error al obtener los datos'})
			}	
		},
		async getInbox(req, res, next)
		{
			try 
			{
				console.log(req);
				const tcompany_id = req.params.tcompany_id;
				const tworkspace_id = req.params.tworkspace_id;
				const tuser_id = req.params.tuser_id;
				const tperson_id = req.params.tperson_id;
                
				const tentity_object = await tentity.getInbox(tcompany_id, tworkspace_id, tuser_id, tperson_id);
				console.log(`Mensajes: ${tentity_object}`);
				return res.status(201).json(tentity_object);

			}
			catch (error)
			{
				console.log(`Error: ${error}`);
				return res.status(501).json({success:false, message: 'Error al obtener los datos'})
			}	
		},		
		async getEntityData(req, res, next)
		{
			try 
			{
				console.log(req);
				const tcompany_id = req.params.tcompany_id;
				const tworkspace_id = req.params.tworkspace_id;
				const tuser_id = req.params.tuser_id;
				const tperson_id = req.params.tperson_id;
				const tentity_type = req.params.tentity_type;
				const tentity_id = req.params.tentity_id;
                
				const tentity_object = await tentity.getEntityData(tcompany_id, tworkspace_id, tuser_id, tperson_id, tentity_type, tentity_id);
				console.log(`Mensajes: ${tentity_object}`);
				return res.status(201).json(tentity_object);

			}
			catch (error)
			{
				console.log(`Error: ${error}`);
				return res.status(501).json({success:false, message: 'Error al obtener los datos'})
			}	
		},		
		async getRequestData(req, res, next)
		{
			try 
			{
				console.log(req);
				const tcompany_id = req.params.tcompany_id;
				const tworkspace_id = req.params.tworkspace_id;
				const tuser_id = req.params.tuser_id;
				const tperson_id = req.params.tperson_id;
				const trequest_instance_id = req.params.trequest_instance_id;
                
				const trequest_object = await tentity.getRequestData(tcompany_id, tworkspace_id, tuser_id, tperson_id, trequest_instance_id);
				console.log(`Mensajes: ${trequest_object}`);
				return res.status(201).json(trequest_object);

			}
			catch (error)
			{
				console.log(`Error: ${error}`);
				return res.status(501).json({success:false, message: 'Error al obtener los datos'})
			}	
		},		
		async saveRequestData(req, res, next)
		{
			try 
			{
				console.log(req);
				
				const tcompany_id = req.params.tcompany_id;
				const tworkspace_id = req.params.tworkspace_id;
				const tuser_id = req.params.tuser_id;
				const tperson_id = req.params.tperson_id;
				const trequest_instance_id = req.params.trequest_instance_id;
				const att_values = req.body;

				console.log(att_values);
				const trequest_object = await tentity.saveRequestData(tcompany_id, tworkspace_id, tuser_id, tperson_id, trequest_instance_id, att_values);
				console.log(`Mensajes: ${trequest_object}`);
				return res.status(201).json(trequest_object);								

			}
			catch (error)
			{
				console.log(`Error: ${error}`);
				return res.status(501).json({success:false, message: 'Error al obtener los datos'})
			}	
		},			

		async getRequestDataSingleFile(req, res, next)
		{
			try 
			{
				console.log(req);
				
				const tcompany_id = req.params.tcompany_id;
				const tworkspace_id = req.params.tworkspace_id;
				const tuser_id = req.params.tuser_id;
				const tperson_id = req.params.tperson_id;
				const trequest_instance_id = req.params.trequest_instance_id;
	
				const trequest_object = await tentity.getRequestDataSingleFile(tcompany_id, tworkspace_id, tuser_id, tperson_id, trequest_instance_id);
				console.log(`Mensajes: ${trequest_object}`);
				return res.status(201).json(trequest_object);								

			}
			catch (error)
			{
				console.log(`Error: ${error}`);
				return res.status(501).json({success:false, message: 'Error al obtener los datos'})
			}	
		},		
		
		
		async sendRequestReceivers(req, res, next)
		{
			try 
			{
				console.log(req);
				const tcompany_id = req.params.tcompany_id;
				const tworkspace_id = req.params.tworkspace_id;
				const tuser_id = req.params.tuser_id;
				const tperson_id = req.params.tperson_id;
				const trequest_instance_id = req.params.trequest_instance_id;
                
				const trequest_object = await tentity.sendRequestReceivers(tcompany_id, tworkspace_id, tuser_id, tperson_id, trequest_instance_id);
				console.log(`Mensajes: ${trequest_object}`);
				return res.status(201).json(trequest_object);

			}
			catch (error)
			{
				console.log(`Error: ${error}`);
				return res.status(501).json({success:false, message: 'Error al obtener los datos'})
			}	
		},				
		async saveEntityReviserApproval(req, res, next)
		{
			try 
			{
				console.log(req);
				const tcompany_id = req.params.tcompany_id;
				const tworkspace_id = req.params.tworkspace_id;
				const tuser_id = req.params.tuser_id;
				const tperson_id = req.params.tperson_id;
				const tentity_type = req.params.tentity_type;
				const tentity_id = req.params.tentity_id;				
                const approval_type = req.params.approval_type;				
                
				const trequest_object = await tentity.saveEntityReviserApproval(tcompany_id, tworkspace_id, tuser_id, tperson_id, tentity_type, tentity_id, approval_type);
				console.log(`Mensajes: ${trequest_object}`);
				return res.status(201).json(trequest_object);

			}
			catch (error)
			{
				console.log(`Error: ${error}`);
				return res.status(501).json({success:false, message: 'Error al obtener los datos'})
			}	
		},		
		async saveEntityReviserData(req, res, next)
		{
			try 
			{
				console.log(req);
				const tcompany_id = req.params.tcompany_id;
				const tworkspace_id = req.params.tworkspace_id;
				const tuser_id = req.params.tuser_id;
				const tperson_id = req.params.tperson_id;
				const tentity_type = req.params.tentity_type;
				const tentity_id = req.params.tentity_id;
				const obs_detail = req.body.obs_detail;
                
				const trequest_object = await tentity.saveEntityReviserData(tcompany_id, tworkspace_id, tuser_id, tperson_id, tentity_type, tentity_id, obs_detail);
				console.log(`Mensajes: ${trequest_object}`);
				return res.status(201).json(trequest_object);

			}
			catch (error)
			{
				console.log(`Error: ${error}`);
				return res.status(501).json({success:false, message: 'Error al obtener los datos'})
			}	
		},			
		async getEntityReviserData(req, res, next)
		{
			try 
			{
				console.log(req);
				const tcompany_id = req.params.tcompany_id;
				const tworkspace_id = req.params.tworkspace_id;
				const tuser_id = req.params.tuser_id;
				const tperson_id = req.params.tperson_id;
				const tentity_type = req.params.tentity_type;
				const tentity_id = req.params.tentity_id;				
                
                
				const trequest_object = await tentity.getEntityReviserData(tcompany_id, tworkspace_id, tuser_id, tperson_id, tentity_type, tentity_id);
				console.log(`Mensajes: ${trequest_object}`);
				return res.status(201).json(trequest_object);

			}
			catch (error)
			{
				console.log(`Error: ${error}`);
				return res.status(501).json({success:false, message: 'Error al obtener los datos'})
			}	
		},	
		async getEntityS3getSignedUrl(req, res, next)
		{
			try 
			{
				const s3Client = new S3Client({
					region: 'sa-east-1',
					//Asumir que existen credenciales validas
				  });  

				const tcompany_id = req.params.tcompany_id;
				const tworkspace_id = req.params.tworkspace_id;
				const tuser_id = req.params.tuser_id;
				const tperson_id = req.params.tperson_id;
                const tentity_type = req.params.tentity_type + '-PUB';     
				const tentity_id = req.params.tentity_id;     
				const bucketName = req.params.bucketName;        
								
				
				const file_md5 = crypto.createHash('md5').update( tentity_type + ':' + tentity_id).digest("hex");
				const aws_bucket_filepath = 'doc' + tcompany_id + '/' + file_md5;				
				const objectKey = aws_bucket_filepath;

				const expirationTime = 60; // Tiempo de expiración en segundos
				
				const params = {
				  Bucket: bucketName,
				  Key: objectKey,
				  Expires: expirationTime,
				};
				
				const presignedUrl = await getSignedUrl(s3Client, new GetObjectCommand(params), { expiresIn: expirationTime });
				
				console.log('Presigned URL:', presignedUrl);				

			    return res.status(201).json({success:true, message: 'Ok', presignedUrl: presignedUrl });
			}
			catch (error)
			{
				console.log(`Error: ${error}`);
				return res.status(501).json({success:false, message: 'Error al obtener los datos'})
			}	
		},		

		async getRequestContentS3getSignedUrl(req, res, next)
		{
			try 
			{
				const s3Client = new S3Client({
					region: 'sa-east-1',
					//Asumir que existen credenciales validas
				  });  

				const tcompany_id = req.params.tcompany_id;
				const tworkspace_id = req.params.tworkspace_id;
				const tuser_id = req.params.tuser_id;
				const tperson_id = req.params.tperson_id;
				const tentity_type = req.params.tentity_type;   
                const tentity_id = req.params.tentity_id;     
				const bucketName = req.params.bucketName;        
								
				
				const file_md5 = crypto.createHash('md5').update( tentity_type + ':' + tentity_id).digest("hex");
				const aws_bucket_filepath = 'doc' + tcompany_id + '/' + file_md5;				
				const objectKey = aws_bucket_filepath;
				console.log(aws_bucket_filepath);

				const expirationTime = 60; // Tiempo de expiración en segundos
				
				const params = {
				  Bucket: bucketName,
				  Key: objectKey,
				  Expires: expirationTime,
				};
				
				const presignedUrl = await getSignedUrl(s3Client, new GetObjectCommand(params), { expiresIn: expirationTime });
				
				console.log('Presigned URL:', presignedUrl);				

			    return res.status(201).json({success:true, message: 'Ok', presignedUrl: presignedUrl });
			}
			catch (error)
			{
				console.log(`Error: ${error}`);
				return res.status(501).json({success:false, message: 'Error al obtener los datos'})
			}	
		},
		async getEntitySpecificData(req, res, next)
		{
			try 
			{
				console.log(req);
				const tcompany_id = req.params.tcompany_id;
				const tworkspace_id = req.params.tworkspace_id;
				const tuser_id = req.params.tuser_id;
				const tperson_id = req.params.tperson_id;
				const tentity_type = req.params.tentity_type;
				const tentity_id = req.params.tentity_id;
                
				const tentity_object = await tentity.getEntitySpecificData(tcompany_id, tworkspace_id, tuser_id, tperson_id, tentity_type, tentity_id);
				console.log(`Mensajes: ${tentity_object}`);
				return res.status(201).json(tentity_object);

			}
			catch (error)
			{
				console.log(`Error: ${error}`);
				return res.status(501).json({success:false, message: 'Error al obtener los datos'})
			}	
		},				

	}	
