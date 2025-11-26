const db = require('../admin/config');

const tposition = {};

tposition.getInfo = (token, tposition_code) => 
{
    const sql = `SELECT gb_tposition_get_formatted_value($1, 'POS', $2) as result`;	

    return db.oneOrNone(sql, 
        [
            token,
            tposition_code
        ]);
}



module.exports = tposition
