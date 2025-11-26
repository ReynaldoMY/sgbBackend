const db = require('../admin/config');


const tsession_mobile = {};

tsession_mobile.create = (data) => 
{
	const sql = `
	SELECT gb_tsession_mobile_create($1, $2, $3, $4) as id `;

	return db.oneOrNone(sql, [
        data.tcompany_id,
		data.tuser_id,
        data.token_mobile,
		data.version		
	]);

}


// Se obtiene el Token del Usuario conectado.
tsession_mobile.getToken = (tuser_id) =>
{
        const sql = `SELECT token
		               FROM tsession_mobile
					  WHERE tuser_id = $1`;						
        return db.manyOrNone(sql, 
			[
				tuser_id, 
			]);
}

// Se obtiene el Token del Usuario conectado.
tsession_mobile.getGroupUsers = (tcompany_id, tgroup_id, sender_tperson_id) =>
{
        const sql = `SELECT s.token, g.groupname, g.group_image, 
		                    gb_group_get_tgroup_chat_last_message(g.tcompany_id, g.tworkspace_id, g.id, 'DATETIME') as last_datetime 
		               FROM tgroup_tperson gp, tperson p, tgroup g, tsession_mobile s
					  WHERE gp.tgroup_id = gb_group_get_tgroup_id($1, $2)
					    AND gp.tperson_id = p.id
						AND gp.tgroup_id = g.id
						AND gp.tperson_id <> $3
						AND s.tuser_id = p.tuser_id
					  `;									  					  
        return db.manyOrNone(sql, 
			[	tcompany_id,
				tgroup_id, 
				sender_tperson_id
			]);
}

module.exports = tsession_mobile
