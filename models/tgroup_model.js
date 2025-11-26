const db = require('../admin/config');

const tgroup = {};

tgroup.create = (data) => 
{
	const sql = `
	INSERT INTO tgroup
	(tcompany_id, tworkspace_id, groupname, audit_tuser_id_ins)
	VALUES
	($1, $2, $3, $4) RETURNING id`;

	return db.oneOrNone(sql, 
		[
        data.tcompany_id,
        data.tworkspace_id,
		data.groupname,
        data.audit_tuser_id_ins
		]);
}


tgroup.updAccess = (tcompany_id, tworkspace_id, tuser_id, tperson_id, tgroup_id) => 
{
	const sql = `
	UPDATE tgroup_tperson
	   SET last_access_datetime = now()
	  WHERE tgroup_id = gb_group_get_tgroup_id($1, $5)
	    AND tperson_id = $4`;

	return db.oneOrNone(sql, 
		[
         tcompany_id,
         tworkspace_id,
		 tuser_id,
         tperson_id,
		 tgroup_id
		]);
}

tgroup.getAll = (tcompany_id, tworkspace_id, tuser_id, tperson_id) =>
{
        const sql = `SELECT g.id as id, 
							mask1||mask2 as tgroup_id,	
							g.groupname as groupname, 
		                    gb_group_get_tgroup_chat_last_message($1, $2, g.id, 'MESSAGE') as last_message,
							gb_group_get_tgroup_chat_last_message($1, $2, g.id, 'DATETIME') as last_datetime,
							g.group_image as group_image,
							gb_group_get_count_chat_pending($1, $2, $3, $4, g.id) as count_chat_pending
		               FROM tgroup g
					  WHERE g.tcompany_id = $1
					    AND g.tworkspace_id = $2
						AND g.id IN (SELECT tgroup_id FROM tgroup_tperson WHERE tperson_id = $4)
						AND g.version_status_lk NOT IN ('VER', 'DEL')`;						
        return db.manyOrNone(sql, 
			[
				tcompany_id,
				tworkspace_id,
				tuser_id, 
				tperson_id
			]);
}

tgroup.getCountChatPending = (tcompany_id, tworkspace_id, tuser_id, tperson_id) =>
{
        const sql = `SELECT gb_group_get_count_chat_pending($1, $2, $3, $4) as group_count_chat_pending`;						
        return db.manyOrNone(sql, 
			[
				tcompany_id,
				tworkspace_id,
				tuser_id, 
				tperson_id
			]);
}



tgroup.getRecord = (tcompany_id, tworkspace_id, tgroup_id) =>
{
        const sql = `SELECT g.id as id, 
							mask1||mask2 as tgroup_id,	
							g.groupname as groupname, 
		                    gb_group_get_tgroup_chat_last_message($1, $2, g.id, 'MESSAGE') as last_message,
							gb_group_get_tgroup_chat_last_message($1, $2, g.id, 'DATETIME') as last_datetime,
							g.group_image as group_image
		               FROM tgroup g
					  WHERE g.tcompany_id = $1
					    AND g.tworkspace_id = $2
						AND g.version_status_lk NOT IN ('VER', 'DEL')
						AND g.id = gb_group_get_tgroup_id($1, $3)`;						
        return db.oneOrNone(sql, 
			[
				tcompany_id,
				tworkspace_id,
				tgroup_id
			]);
}

module.exports = tgroup
