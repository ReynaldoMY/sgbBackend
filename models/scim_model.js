const db = require('../admin/config');

const scim = {};

scim.Users = (token, tuser_id, filtro_json) =>
{
        
        const sql = `SELECT gb_scim_hub('LIST-USERS', $1, $2, $3) as result`;
        console.log(sql);                 

        return db.manyOrNone(sql, 
			[
				token,
            tuser_id, filtro_json
			]);
}

scim.createUser = (token, data) =>
{
        
        const sql = `SELECT gb_scim_hub('CREATE-USER', $1, 0, $2) as result`;
        console.log(sql);                 

        return db.manyOrNone(sql, 
			[
				token,
            data
			]);
}

scim.deleteUser = (token, tuser_id) =>
{
        
        const sql = `SELECT gb_scim_hub('DELETE-USER', $1, $2) as result`;
        console.log(sql);                 

        return db.manyOrNone(sql, 
			[
				token,
            tuser_id
			]);
}

scim.Groups = (token, tgroup_id, filtro_json) =>
{
        
        const sql = `SELECT gb_scim_hub('LIST-GROUPS', $1, $2, $3) as result`;
        console.log(sql);                 

        return db.manyOrNone(sql, 
			[
				token,
            tgroup_id, filtro_json
			]);
}

scim.createGroup = (token, data) =>
{
        
        const sql = `SELECT gb_scim_hub('CREATE-GROUP', $1, 0, $2) as result`;
        console.log(sql);                 

        return db.manyOrNone(sql, 
			[
				token,
            data
			]);
}

scim.deleteGroup = (token, tgroup_id) =>
{
        
        const sql = `SELECT gb_scim_hub('DELETE-GROUP', $1, $2) as result`;
        console.log(sql);                 

        return db.manyOrNone(sql, 
			[
				token,
            tgroup_id
			]);
}

scim.updateGroup = (token, tgroup_id, data) =>
{
        
        const sql = `SELECT gb_scim_hub('UPDATE-GROUP', $1, $2, $3) as result`;
        console.log(sql);                 

        return db.manyOrNone(sql, 
			[
				token,
            tgroup_id, data
			]);
}

scim.config = () =>
{
        
        const sql = `SELECT gb_scim_hub('CONFIG', '') as result`;
        console.log(sql);                 

        return db.manyOrNone(sql, 
			[
			]);
}

module.exports = scim