const { result } = require('../admin/config');
const tposition = require('../models/tposition_model');

module.exports = 
    {
        async getInfo(req, res, next)
        {
            try 
            {
                const tposition_code = req.body.codpuesto;
                const token = req.headers.token;
                console.log(`${tposition_code} ${token}`);

                const tposition_object = await tposition.getInfo(token, tposition_code);

                //console.log(`Información de Position: ${JSON.stringify(tposition_object.result)}`);
                return res.status(201).json(tposition_object.result);

            }
            catch (error)
            {
                console.log(`Error: ${error}`);
                return res.status(501).json({success:false, message: 'Error al obtener los datos'})
            }	
        }    
    }	
