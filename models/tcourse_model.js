const db = require('../admin/config');

const tcourse = {};

tcourse.getEnrollmentInstance = (tcompany_id, tworkspace_id, tuser_id, tperson_id, tenrollment_instance_tcourse_id) =>
{
        
        const sql = `SELECT
                            i.id as tenrollment_instance_tcourse_id,
                            c.id as tcourse_id,
                            c.course as course,
                            c.description as description,
                            c.code as code,
                            i.start_date as start_date,
                            i.finish_date as finish_date,
                            i.is_finished as is_finished
                        FROM
                            "public".tcourse c,  tenrollment_instance_tcourse i
                        WHERE 
                            c.tcompany_id = $1
                        AND c.tworkspace_id = $2
                        AND c.version_status_lk NOT IN ('VER', 'DEL', 'ARC')  
                        AND c.id = i.tcourse_id
                        AND i.parent_id = $5 `;
                        console.log(sql);
        return db.manyOrNone(sql, 
			[
				tcompany_id, tworkspace_id, tuser_id, tperson_id, tenrollment_instance_tcourse_id
			]);
}

tcourse.getEnrollmentInstanceContent = (tcompany_id, tworkspace_id, tuser_id, tperson_id, tenrollment_instance_tcourse_id) =>
{
                    const sql = `SELECT
                                        c.id tcourse_content_id,    
                                        c.tcourse_id,
                                        t.course_content as course_title,
                                        c.course_content as course_content,
                                        c.course_content_type_lk,
                                        c.content_html,
                                        c.parent_id,
                                        c.filetype,
                                        c.filesize,
                                        ct.is_finished
                                    FROM 
                                    "public".tcourse_content c, tcourse_content t, tenrollment_instance_tcourse i, tenrollment_instance_tcourse_content ct
                    WHERE 
                        c.tcourse_id = i.tcourse_id
                    AND i.id = $5
                    AND c.course_content_type_lk <> 'TIT' 
                    AND c.parent_id = t.id
                    AND ct.tenrollment_instance_id = i.tenrollment_instance_id
                    AND ct.tcourse_content_id = c.id
                    ORDER BY c.refcode, c.course_content `;
            return db.manyOrNone(sql, 
                [
                    tcompany_id, tworkspace_id, tuser_id, tperson_id, tenrollment_instance_tcourse_id
                ]);
}

tcourse.getEnrollmentInstanceContentHtml = (tcompany_id, tworkspace_id, tuser_id, tperson_id, tenrollment_instance_tcourse_id, tcourse_content_id) =>
{
                    const sql = `SELECT
                                        gb_course_content_html_consolidate_item($1, $2, $3, $4, $6) as content_html_consolidated
                                    FROM 
                                    "public".tcourse_content c, tcourse_content t, tenrollment_instance_tcourse i
                    WHERE 
                        c.tcourse_id = i.tcourse_id
                    AND i.id = $5
                    AND c.course_content_type_lk <> 'TIT' 
                    AND c.parent_id = t.id
                    AND c.id = $6
                    ORDER BY c.refcode, c.course_content `;
            return db.manyOrNone(sql, 
                [
                    tcompany_id, tworkspace_id, tuser_id, tperson_id, tenrollment_instance_tcourse_id, tcourse_content_id
                ]);
}

tcourse.getCourseContentConsolidateHtmlItems = (tcompany_id, tworkspace_id, tuser_id, tperson_id, tcourse_content_id) =>
{
                const sql = `SELECT gb_course_content_html_consolidate_item($1, $2, $3, $4, $5) `;

            return db.oneOrNone(sql, 
                [
                    tcompany_id, tworkspace_id, tuser_id, tperson_id, tcourse_content_id
                ]);
}

// Se traen los Elementos de un Contenido.
tcourse.getEnrollmentInstanceContentItems = (tcompany_id, tworkspace_id, tuser_id, tperson_id, tenrollment_instance_tcourse_id, tcourse_content_id) =>
{
                    const sql = `
                                SELECT c.id as tcourse_content_item_id,
                                       c.course_content_item,
                                       c.course_assessment_option_type_lk,
                                       i.is_sent,
                                       i.is_closed,
                                       to_char(i.date_is_sent, 'DD/MM/YYYY HH:MIPM') as date_is_sent,
                                       i.answer,
                                       CASE course_assessment_option_type_lk WHEN 'FLE' THEN gb_enrollment_get_answer_filename(e.id, c.id) ELSE '' END as filename,                                        
                                       CASE course_assessment_option_type_lk WHEN 'FLE' THEN gb_enrollment_get_answer_filename_instance_id(e.id, c.id) ELSE 0 END as filename_instance_id,
                                       CASE course_assessment_option_type_lk WHEN 'FLE' THEN gb_enrollment_get_answer_filename_is_image_file(e.id, c.id) ELSE '0' END as is_image_file                                       
                                  FROM tcourse_content_item c,  tenrollment_instance_tcourse e, tenrollment_instance_tcourse_content_item i
                                 WHERE c.tcourse_content_id = $6
                                   AND i.tenrollment_instance_id = e.tenrollment_instance_id
                                   AND e.id = $5
                                   AND i.tcourse_content_item_id = c.id
                                ORDER BY c.refcode `;
            return db.manyOrNone(sql, 
                [
                    tcompany_id, tworkspace_id, tuser_id, tperson_id, tenrollment_instance_tcourse_id, tcourse_content_id
                ]);
}
// Se traen las opciones de una Evaluación.
tcourse.getEnrollmentInstanceContentItemOptions = (tcompany_id, tworkspace_id, tuser_id, tperson_id, tenrollment_instance_tcourse_id, tcourse_content_item_id) =>
{
                    const sql = `
                                SELECT o.id as course_content_item_option_id,
                                       o.code, 
                                       o.course_content_item_option,
                                       gb_enrollment_get_answer_is_checked($5, o.tcourse_content_item_id, o.id) is_checked
                                  FROM tcourse_content_item_option o
                                 WHERE o.tcourse_content_item_id = $6                                   
                                 ORDER BY o.refcode
               `;
            return db.manyOrNone(sql, 
                [
                    tcompany_id, tworkspace_id, tuser_id, tperson_id, tenrollment_instance_tcourse_id, tcourse_content_item_id
                ]);
}
// Se guarda la respuesta de una Evaluación.
tcourse.saveAssessmentAnswer = (tcompany_id, tworkspace_id, tuser_id, tperson_id, tenrollment_instance_tcourse_id, tcourse_content_item_id, answer) =>
{
                    const sql = `
                                SELECT gb_enrollment_save_answer($5, $6, $7);
               `;
            return db.manyOrNone(sql, 
                [
                    tcompany_id, tworkspace_id, tuser_id, tperson_id, tenrollment_instance_tcourse_id, tcourse_content_item_id, answer
                ]);
}

module.exports = tcourse
