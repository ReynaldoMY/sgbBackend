const db = require('../admin/config');

const tgroup_chat = {};

tgroup_chat.create = (data) => 
{
	const sql = `
	INSERT INTO tgroup_chat
	(tgroup_id, tperson_id, message, audit_date_ins, parent_id)
	VALUES
	(gb_group_get_tgroup_id($2, $1), $3, $4, now(), $5) RETURNING id`;

	return db.oneOrNone(sql, [
        data.tgroup_id,
        data.tcompany_id,
		data.tperson_id,
        data.message,
		data.parent_id
	]);
}


tgroup_chat.getAll = (tcompany_id, tworkspace_id, tuser_id, tperson_id, tgroup_id) =>
{
        const sql = `SELECT  
						c.tgroup_id as tgroup_id, 
						c.tperson_id as tperson_id, 
						coalesce(c.message, '') as message, 
						to_char(c.audit_date_ins, 'DD/MM HH:MI') as audit_date_ins,
						CASE c.tperson_id WHEN $4 THEN '1' ELSE '0' END as is_owner, 
						p.shortname as person_shortname, 
						p.person_image as person_image,
						g.tcompany_id as tcompany_id,
						c.id as id,
						c.parent_id as parent_id 
					FROM tgroup_chat c, tgroup g, tperson p
					WHERE c.tgroup_id = g.id
						AND g.tcompany_id = $1
						AND g.tworkspace_id = $2
						AND c.tgroup_id = gb_group_get_tgroup_id($1, $5)
						AND p.id = c.tperson_id
						AND p.tcompany_id = $1 
						ORDER BY c.id `;
        return db.manyOrNone(sql, [
			tcompany_id,
			tworkspace_id,	
			tuser_id, 		
			tperson_id,
			tgroup_id
		]);
}


tgroup_chat.deleteMessageChat = (tcompany_id, tgroup_id, tperson_id, tgroup_chat_id) => 
{
	const sql = `
	DELETE FROM tgroup_chat	
	 WHERE tgroup_id =  $2
	   AND tperson_id = $3
	   AND tgroup_id IN (SELECT id FROM tgroup WHERE tcompany_id = $1)
	   AND id = $4
	   `;

	return db.oneOrNone(sql, [
        tcompany_id,
		tgroup_id,
		tperson_id,
        tgroup_chat_id
	]);

}

module.exports = tgroup_chat
