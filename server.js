const express = require('express');
const multer = require('multer');
const upload = multer();   // almacenamiento en memoria por defecto

const app = express();
const http = require('http');
const server = http.createServer(app);
const logger = require('morgan');
const cors = require('cors');

// Se definen las instancias de las Rutas de Acceso a la BD.
const tgroup_chat = require('./routes/tgroup_chat_routes');
const tgroup = require('./routes/tgroup_routes');
const tuser = require('./routes/tuser_routes');
const tsession_mobile = require('./routes/tsession_mobile_routes');
const tentity = require('./routes/tentity_routes');
const tcourse = require('./routes/tcourse_routes');
const tposition = require('./routes/tposition_routes');

const scim = require('./routes/scim_routes');

const port = process.env.PORT || 3000;

app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended:true }));
app.use(cors());

app.disable('x-powered-by');
app.set('port', port);
app.use(upload.none());

app.use(express.json({ type: ['application/json', 'application/scim+json'] }));


// Se llaman a las instancias. 
tgroup_chat(app);
tgroup(app);
tuser(app);
tsession_mobile(app);
tentity(app);
tcourse(app);
tposition(app);
scim(app);

server.listen(3000, '127.0.0.1' || 'localhost',
        function() 
        {
                console.log('Aplicacion de NodeJS ' + process.pid + ' iniciada...');
	});

app.get('/', (req, res) =>
        {
                res.send('Test MC - Ruta Raíz Backend');
        });

// ERROR HANDLER.
app.use((err, req, res, next) =>
        {
                console.log(err);
                res.status(err.status || 500).send(err.stack);
        });


module.exports =
        {
                app: app,
                server: server
        }

 
