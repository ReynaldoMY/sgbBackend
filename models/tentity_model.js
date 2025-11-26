const db = require('../admin/config');

const tentity = {};

tentity.getAll = (tcompany_id, tworkspace_id, tuser_id, tperson_id, tposition_id, tentity_type) =>
{
        const sql = `SELECT 
                        gb_tperson_get_object_info($1, $2, $3, $4, $5, $6, 'ENTITIES') as entity_data `;
  
        return db.manyOrNone(sql, 
			[
				tcompany_id, tworkspace_id, tuser_id, tperson_id, tposition_id, tentity_type
			]);
}

tentity.getInbox = (tcompany_id, tworkspace_id, tuser_id, tperson_id) =>
{
        const sql = `SELECT 
                        ('['||gb_navigator_get_items_reviser($1, $2, $3, $4)||']')::json as entity_data`;						
        return db.manyOrNone(sql, 
			[
				tcompany_id, tworkspace_id, tuser_id, tperson_id
			]);
}

tentity.getEntityData = (tcompany_id, tworkspace_id, tuser_id, tperson_id, tentity_type, tentity_id) =>
{
        const sql = `SELECT 
                        ('['||gb_entity_get_attributes_values($1, $2, $3, $4, $5, $6)||']')::json as entity_data`;						
        return db.manyOrNone(sql, 
			[
				tcompany_id, tworkspace_id, tuser_id, tperson_id, tentity_type, tentity_id
			]);
}

tentity.getRequestData = (tcompany_id, tworkspace_id, tuser_id, tperson_id, trequest_instance_id) =>
{
        const sql = `SELECT gb_request_generate_mobile($1, $2, $3, $4, $5) as request_data`;						
        return db.manyOrNone(sql, 
			[
				tcompany_id, tworkspace_id, tuser_id, tperson_id, trequest_instance_id
			]);
}

tentity.saveRequestData = (tcompany_id, tworkspace_id, tuser_id, tperson_id, trequest_instance_id, att_values) =>
{
        const sql = `SELECT gb_request_save_attribute_mobile($1, $2, $3, $4, $5, $6) as request_data`;						
        return db.manyOrNone(sql, 
			[
				tcompany_id, tworkspace_id, tuser_id, tperson_id, trequest_instance_id, att_values
			]);
}

tentity.getRequestDataSingleFile = (tcompany_id, tworkspace_id, tuser_id, tperson_id, trequest_instance_id) =>
{
        const sql = `
                        SELECT w.id as att_id, v.id as iiv_id, coalesce(v.attribute_value, '') as att_filename
                          FROM trequest_instance_interaction_value v, tworkflow_attribute w
                         WHERE v.tworkflow_attribute_id = w.id
                           AND w.attribute_type_lk = 'FLE'
                           AND v.trequest_instance_interaction_id IN (
                                SELECT COALESCE(MAX(i.id), 0)
                                  FROM trequest_instance_interaction i, tworkflow_interaction w
                                 WHERE i.trequest_instance_id = $5
                                   AND i.receiver_tperson_id = $4
                                   AND w.id = i.tworkflow_interaction_id
                                   AND i.is_finished = '0'
                                   AND i.version_status_lk = 'EDT'
                                )
        `;						
        return db.manyOrNone(sql, 
			[
				tcompany_id, tworkspace_id, tuser_id, tperson_id, trequest_instance_id
			]);
}

tentity.sendRequestReceivers = (tcompany_id, tworkspace_id, tuser_id, tperson_id, trequest_instance_id) =>
{
        const sql = `SELECT gb_request_generate_receivers(r.id, i.id, $4) as request_data
                       FROM trequest_instance i, trequest r
                      WHERE i.id = $5
                        AND i.trequest_id = r.id
                        AND r.tcompany_id = $1
                        AND r.tworkspace_id = $2
                    `;						
        return db.manyOrNone(sql, 
			[
				tcompany_id, tworkspace_id, tuser_id, tperson_id, trequest_instance_id
			]);
}

tentity.saveEntityReviserApproval = (tcompany_id, tworkspace_id, tuser_id, tperson_id, tentity_type, tentity_id, approval_type) =>
{
        const sql = `SELECT gb_publication_entity_approval($1, $2, gb_navigator_get_validate_decode_obj_type($5), $6, $4, $7, '0') as approval_data`;						
        return db.oneOrNone(sql, 
			[
				tcompany_id, tworkspace_id, tuser_id, tperson_id, tentity_type, tentity_id, approval_type
			]);
}


tentity.saveEntityReviserData = (tcompany_id, tworkspace_id, tuser_id, tperson_id, tentity_type, tentity_id, obs_detail) =>
{
        const sql = `UPDATE treviser 
                        SET obs_detail = $7
                      WHERE tcompany_id = $1
                        AND object_type = gb_navigator_get_validate_decode_obj_type($5)
                        AND object_id = $6
                        AND tperson_id = $4
                        AND id = gb_reviser_get_current_treviser_id(tcompany_id, object_type, object_id, tperson_id )	 
                        `;		

        return db.oneOrNone(sql, 
			[
				tcompany_id, tworkspace_id, tuser_id, tperson_id, tentity_type, tentity_id, obs_detail
			]);
}

tentity.getEntityReviserData = (tcompany_id, tworkspace_id, tuser_id, tperson_id, tentity_type, tentity_id) =>
{
        const sql = `  SELECT obs_detail
                         FROM treviser
                        WHERE tcompany_id = $1
                          AND object_type = gb_navigator_get_validate_decode_obj_type($5)
                          AND object_id = $6
                          AND tperson_id = $4
                          AND id = gb_reviser_get_current_treviser_id(tcompany_id, object_type, object_id, tperson_id )	      
        `;						
        return db.oneOrNone(sql, 
			[
				tcompany_id, tworkspace_id, tuser_id, tperson_id, tentity_type, tentity_id
			]);
}

tentity.getEntitySpecificData = (tcompany_id, tworkspace_id, tuser_id, tperson_id, tentity_type, tentity_id) =>
{
        const sql = `  SELECT gb_tperson_get_object_specific_info($1, $2, $3, $4, $5, $6) as entity_data 	      
        `;						
        return db.oneOrNone(sql, 
			[
				tcompany_id, tworkspace_id, tuser_id, tperson_id, tentity_type, tentity_id
			]);
}

module.exports = tentity
