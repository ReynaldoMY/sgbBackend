const tcourse = require('../models/tcourse_model');
var crypto = require('crypto');

const { S3Client, GetObjectCommand } = require("@aws-sdk/client-s3");
const { getSignedUrl } = require("@aws-sdk/s3-request-presigner");


module.exports = 
	{

		async getEnrollmentInstance(req, res, next)
		{
			try 	
			{
                const tcompany_id = req.params.tcompany_id;
				const tworkspace_id = req.params.tworkspace_id;
				const tuser_id = req.params.tuser_id;
				const tperson_id = req.params.tperson_id;
                const tenrollment_instance_tcourse_id = req.params.tenrollment_instance_tcourse_id;            
				
				const tentity_object = await tcourse.getEnrollmentInstance(tcompany_id, tworkspace_id, tuser_id, tperson_id, tenrollment_instance_tcourse_id);
				console.log(`Data Object: ${tentity_object}`);
				return res.status(201).json(tentity_object);

			}
			catch (error)
			{
                console.log(`Error: ${error}`);
				return res.status(501).json({success:false, message: 'Error al obtener los datos'})
			}	
		},
		async getEnrollmentInstanceContent(req, res, next)
		{
			try 
			{
				console.log(req);
				const tcompany_id = req.params.tcompany_id;
				const tworkspace_id = req.params.tworkspace_id;
				const tuser_id = req.params.tuser_id;
				const tperson_id = req.params.tperson_id;
                const tenrollment_instance_tcourse_id = req.params.tenrollment_instance_tcourse_id;            
				
				const tentity_object = await tcourse.getEnrollmentInstanceContent(tcompany_id, tworkspace_id, tuser_id, tperson_id, tenrollment_instance_tcourse_id);
				console.log(`Data Object: ${tentity_object}`);
				return res.status(201).json(tentity_object);

			}
			catch (error)
			{
				console.log(`Error: ${error}`);
				return res.status(501).json({success:false, message: 'Error al obtener los datos'})
			}	
		},			
		async getEnrollmentInstanceContentHtml(req, res, next)
		{
			try 
			{
				console.log(req);
				const tcompany_id = req.params.tcompany_id;
				const tworkspace_id = req.params.tworkspace_id;
				const tuser_id = req.params.tuser_id;
				const tperson_id = req.params.tperson_id;
                const tenrollment_instance_tcourse_id = req.params.tenrollment_instance_tcourse_id;    
				const tcourse_content_id = req.params.tcourse_content_id;        
				
				const tentity_object = await tcourse.getEnrollmentInstanceContentHtml(tcompany_id, tworkspace_id, tuser_id, tperson_id, tenrollment_instance_tcourse_id, tcourse_content_id);
				console.log(`Data Object: ${tentity_object}`);
				return res.status(201).json(tentity_object);

			}
			catch (error)
			{
				console.log(`Error: ${error}`);
				return res.status(501).json({success:false, message: 'Error al obtener los datos'})
			}	
		},			
        async getCourseContentConsolidateHtmlItems(req, res, next)
		{
			try 
			{
				console.log(req);
				const tcompany_id = req.params.tcompany_id;
				const tworkspace_id = req.params.tworkspace_id;
				const tuser_id = req.params.tuser_id;
				const tperson_id = req.params.tperson_id;
                const tcourse_content_id = req.params.tcourse_content_id;            

				const tentity_object = await tcourse.getCourseContentConsolidateHtmlItems(tcompany_id, tworkspace_id, tuser_id, tperson_id, tcourse_content_id);
				console.log(`Data Object: ${tentity_object}`);
				return res.status(201).json(tentity_object);

			}
			catch (error)
			{
				console.log(`Error: ${error}`);
				return res.status(501).json({success:false, message: 'Error al obtener los datos'})
			}	
		},    
		async getCourseContentS3getSignedUrl(req, res, next)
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
                const tcourse_content_id = req.params.tcourse_content_id;            
				const bucketName = req.params.bucketName;            
				
				const file_md5 = crypto.createHash('md5').update('CRS-EDT:' + tcourse_content_id).digest("hex");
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
        async getEnrollmentInstanceContentItems(req, res, next)
		{
			try 
			{
				const tcompany_id = req.params.tcompany_id;
				const tworkspace_id = req.params.tworkspace_id;
				const tuser_id = req.params.tuser_id;
				const tperson_id = req.params.tperson_id;
				const tenrollment_instance_tcourse_id = req.params.tenrollment_instance_tcourse_id;            
                const tcourse_content_id = req.params.tcourse_content_id;            
				
				const tentity_object = await tcourse.getEnrollmentInstanceContentItems(tcompany_id, tworkspace_id, tuser_id, tperson_id, tenrollment_instance_tcourse_id, tcourse_content_id);
				console.log(`Data Object: ${tentity_object}`);
				return res.status(201).json(tentity_object);

			}
			catch (error)
			{
				console.log(`Error: ${error}`);
				return res.status(501).json({success:false, message: 'Error al obtener los datos'})
			}	
		}, 
        async getEnrollmentInstanceContentItemOptions(req, res, next)
		{
			try 
			{
				const tcompany_id = req.params.tcompany_id;
				const tworkspace_id = req.params.tworkspace_id;
				const tuser_id = req.params.tuser_id;
				const tperson_id = req.params.tperson_id;
				const tenrollment_instance_tcourse_id = req.params.tenrollment_instance_tcourse_id;            
                const tcourse_content_item_id = req.params.tcourse_content_item_id;            
				
				const tentity_object = await tcourse.getEnrollmentInstanceContentItemOptions(tcompany_id, tworkspace_id, tuser_id, tperson_id, tenrollment_instance_tcourse_id, tcourse_content_item_id);
				console.log(`Data Object: ${tentity_object}`);
				return res.status(201).json(tentity_object);

			}
			catch (error)
			{
				console.log(`Error: ${error}`);
				return res.status(501).json({success:false, message: 'Error al obtener los datos'})
			}	
		}, 		
        async saveAssessmentAnswer(req, res, next)
		{
			try 
			{
                const data = req.body;

				const tcompany_id = req.params.tcompany_id;
				const tworkspace_id = req.params.tworkspace_id;
				const tuser_id = req.params.tuser_id;
				const tperson_id = req.params.tperson_id;
				const tenrollment_instance_tcourse_id = req.params.tenrollment_instance_tcourse_id;            
                const tcourse_content_item_id = req.params.tcourse_content_item_id;            
				
				const tentity_object = await tcourse.saveAssessmentAnswer(tcompany_id, tworkspace_id, tuser_id, tperson_id, tenrollment_instance_tcourse_id, tcourse_content_item_id, data.answer);
				
				console.log(`Data Object: ${tentity_object}`);
				return res.status(201).json(tentity_object);

			}
			catch (error)
			{
				console.log(`Error: ${error}`);
				return res.status(501).json({success:false, message: 'Error al obtener los datos'})
			}	
		}, 		
		
		async getCourseS3getSignedUrl(req, res, next)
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
	}	
