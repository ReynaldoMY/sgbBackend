const promise = require('bluebird');
const fs = require('fs');
const options = 
	{
		promiseLib: promise,
		query: (e) => {}
	}

const pgp = require('pg-promise')(options);
const types = pgp.pg.types;
types.setTypeParser(1114, function(stringValue)
	{
		return stringValue;
	}
);

const databaseConfig = 
	{
		'host':'gb-prod-rds.cjmw7v0ocsnw.us-east-1.rds.amazonaws.com',
		'port': 5432,
		'database': 'goldenbelt_db',
		'user': 'goldenbelt',
		'password': 'BeltGreen1!',
		ssl: {
			require: true,
			ca: fs.readFileSync('/etc/ssl/certs/rds-us-east-1-bundle.pem', 'utf8'),
			rejectUnauthorized: true
		}		
	}
const db = pgp(databaseConfig);

module.exports = db;

