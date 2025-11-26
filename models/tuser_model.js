const db = require('../admin/config');

const tuser = {};


tuser.getLogin = (username, password, jwt_token) =>
{
        const sql = `SELECT gb_tuser_validate_login($1, $2, $3) as tuser_id, $3 as jwt_token`;						
        return db.one(sql, 
			[
				username,
				password,
				jwt_token
			]);
}

tuser.getLoginType = (username, jwt_token) =>
	{
			const sql = `SELECT gb_tuser_validate_login_type($1, $2) as login_credentials`;						
			return db.one(sql, 
				[
					username,
					jwt_token
				]);
	}

tuser.getUser = (tuser_id) =>
{
        const sql = `
					SELECT 
							u.tcompany_id, 
							u.tworkspace_id,
							u.tuser_id,
							u.tperson_id,
							u.person_shortname,
							u.person_image,
							u.company,
							u.workspace,
							u.company_image,
							u.aws_s3_bucket,
							u.group_count_chat_pending,
							u.inbox_count_pending,							
							COALESCE(s.id, 0) as tposition_id,
							COALESCE(s.position, '') as position,
							gb_tperson_get_object_info(u.tcompany_id, u.tworkspace_id, u.tuser_id, u.tperson_id, coalesce(s.id, 0), 'PRO', 'COUNT')->'count' as entity_pro_count,
							gb_tperson_get_object_info(u.tcompany_id, u.tworkspace_id, u.tuser_id, u.tperson_id, coalesce(s.id, 0), 'POL', 'COUNT')->'count' as entity_pol_count,
							gb_tperson_get_object_info(u.tcompany_id, u.tworkspace_id, u.tuser_id, u.tperson_id, coalesce(s.id, 0), 'DOC', 'COUNT')->'count' as entity_doc_count,
							gb_tperson_get_object_info(u.tcompany_id, u.tworkspace_id, u.tuser_id, u.tperson_id, coalesce(s.id, 0), 'CRS', 'COUNT')->'count' as entity_crs_count,
							gb_tperson_get_object_info(u.tcompany_id, u.tworkspace_id, u.tuser_id, u.tperson_id, coalesce(s.id, 0), 'REQ', 'COUNT')->'count' as entity_req_count,
							gb_tperson_get_object_info(u.tcompany_id, u.tworkspace_id, u.tuser_id, u.tperson_id, coalesce(s.id, 0), 'POS', 'COUNT')->'count' as entity_pos_count				
					FROM    tuser_tperson u 
							left outer join tposition_person pp 
							on
							(
								pp.tperson_id = u.tperson_id
							AND pp.tcompany_id = u.tcompany_id
							AND pp.tworkspace_id = u.tworkspace_id
							AND pp.tperson_id = u.tperson_id
							AND pp.is_role_default = '1'			               		
							) 
							left outer join tposition s
							on (
							pp.tposition_id = s.id
							AND pp.tcompany_id = s.tcompany_id
							AND pp.tworkspace_id = s.tworkspace_id
							AND s.version_status_lk NOT IN ('VER', 'DEL')
							)		               		
					WHERE u.tuser_id = $1 						
					  AND u.tperson_id IN (
					    SELECT id 
					      FROM tperson p 
					     WHERE u.tperson_id = p.id 
					       AND version_status_lk NOT IN ('ARC','VER','DEL')
					     LIMIT 1)								
						`;						
        return db.one(sql, 
			[
				tuser_id
			]);
}

tuser.getAllCompanyWorkspace = (tuser_id) =>
{
        const sql = `
		SELECT DISTINCT c.id as tcompany_id, c.name as company, w.id as tworkspace_id, w.name as workspace
		FROM tcompany c, tworkspace w, tworkspace_tuser wu, tuser_tprofile p, tprofile f
		WHERE w.tcompany_id = c.id
		  AND w.status = '1' 
		  AND w.id = wu.tworkspace_id 
		  AND wu.tuser_id = $1
		  AND wu.tuser_id = p.tuser_id
		  AND p.tcompany_id = c.id
		  AND p.tprofile_id = f.id
		  AND f.tcompany_id = c.id
		  AND f.tworkspace_id = w.id
		
		`;						
        return db.manyOrNone(sql, 
			[
				tuser_id
			]);
}

tuser.updEnvironment = (tcompany_id, tworkspace_id, tuser_id) => 
{
	const sql = `
	SELECT gb_tuser_update_environment($1, $2, $3) as result`;

	return db.one(sql, [
        tcompany_id,
		tworkspace_id,
        tuser_id		
	]);

}

tuser.validateVersionUpdate = (tuser_id, version) => 
{
	const sql = `
				SELECT count(1) as result
				  FROM tsession_mobile m, tversion v 
				 WHERE v.version = $2
				   AND v.id = m.tversion_id
				   AND m.tuser_id = $1
				`;

	return db.one(sql, [
        tuser_id,
		version
	]);

}

module.exports = tuser
