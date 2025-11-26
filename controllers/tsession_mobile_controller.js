const tsession_mobile = require('../models/tsession_mobile_model');

var admin = require('firebase-admin');
var crypto = require('crypto');
var serviceAccount = require('/gb/server/sgbBackend/certs/goldenbelt-942ae-firebase-adminsdk-6b3hf-a1c01bf5bb.json');

const { message } = require('statuses');

admin.initializeApp({
	credential: admin.credential.cert(serviceAccount)
})


module.exports = 
	{
        async create(req, res, next)
        {
            try
            {
                const data = req.body;
				const tsession_mobile_id = await tsession_mobile.create(data);

			    return res.status(201).json({success:true, message: 'Se creó con éxito', tsession_mobile_id})                
			}
	                catch (error)
                        {
                                console.log(`Error: ${error}`);
                                return res.status(501).json({success:false, message: 'Error al obtener los datos'})
                        }
        },		
		async getToken(req, res, next)
		{
			try 
			{
				const tuser_id = req.params.tuser_id;
				const token = await tsession_mobile.getToken(tuser_id);
				
				console.log(`Objeto: ${token}`);
				return res.status(201).json(token);

			}
			catch (error)
			{
				console.log(`Error: ${error}`);
				return res.status(501).json({success:false, message: 'Error al obtener los datos'})
			}	
		},
		async pushGroupNotification(req, res, next)
		{
			try 
			{
				const data = req.body;

				// Se obtiene el grupo para proceder a la validación de token y despliegue de mensajes.
				const lo_tgroup = await tsession_mobile.getGroupUsers(data.tcompany_id, data.tgroup_id, data.tperson_id);

				// Se obtienen los datos del grupo.
				lo_tgroup.forEach((item) =>
				{
					var lv_message = gb_decrypted(data.message, data.tgroup_id);
					if (item.token != '')
					{
						const message = 
						{
							notification: 
							{ 	title: item.groupname, 
								body: lv_message
							},
							token: item.token,
							data:
							{
								notification_type: "MOBILE_GROUP_CHAT",
								tentity_type: "GRP",
								tentity_id: data.tgroup_id,
								tgroup_id: data.tgroup_id,
								group_image: item.group_image,
								groupname: item.groupname,
								last_datetime: item.last_datetime
							}
						}
						
						admin.messaging()
							.send(message)
							.then((response)=> 
							{
								//return res.status(200).json({message:"Successfully sent message"})
							})
							.catch((error) => 
							{
								console.log(`Error: ${error}`)
								
								//res.send(error);
								return res.status(400);;
							})
					}

				});

				return res.status(201).json(lo_tgroup);

			}
			catch (error)
			{
				console.log(`Error: ${error}`);
				return res.status(501).json({success:false, message: 'Error al obtener los datos'})
			}	
		},
		async pushMobileNotification(req, res, next)
		{
			try 
			{
				const data = req.body;

				if (data.token != '')
				{
					const message = 
					{
						notification: 
						{ 	title: data.msg_subject, 
							body: data.msg_body
						},
						token: data.token,
						data:
						{
							notification_type: data.mail_template,
							tentity_type: data.tentity_type,
							tentity_id: data.tentity_id.toString(),
							tgroup_id: "0",
							group_image: "",
							groupname: "",
							last_datetime: ""
						}
					}
					
					admin.messaging()
						.send(message)
						.then((response)=> 
						{
							//return res.status(200).json({message:"Successfully sent message"})
						})
						.catch((error) => 
						{
							console.log(`Error: ${error}`)
							
							//res.send(error);
							return res.status(400);;
						})
				};

				return res.status(201).json(data);

			}
			catch (error)
			{
				console.log(`Error: ${error}`);
				return res.status(501).json({success:false, message: 'Error al obtener los datos'})
			}
		}		

	}	

	function gb_decrypted(pv_encrypted, pv_token)
	{
		const keyBytes = crypto.pbkdf2Sync(pv_token, pv_token, 1000, 32, 'sha1');
		const ivBytes = crypto.pbkdf2Sync(pv_token, pv_token, 1000, 16, 'sha1');
		let iv = Buffer.from(ivBytes, 'hex');
		let decipher = crypto.createDecipheriv('aes-256-cbc', Buffer.from(keyBytes), iv);
		let decrypted = decipher.update( pv_encrypted, 'base64');
		decrypted = Buffer.concat([decrypted, decipher.final()]);

		return decrypted.toString();
	}