const wistone = require('winston');
require('winston-daily-rotate-file');

const path = require('path');


const logger = wistone.createLogger({
    level: process.env.LOG_LEVEL || 'info',
    format: wistone.format.combine(
        wistone.format.timestamp({
            format: 'YYYY-MM-DD HH:mm:ss',
        }),
        wistone.format.errors({ stack: true }),
        wistone.format.json()
    ),
    transports: [
        //Error logs
        new wistone.transports.File({
            filename: path.join(__dirname, '../'),
            level: 'error',
        }),

        //All application logs`
        new wistone.transports.DailyRotateFile({
            filename: path.join(__dirname, '../logs/application-%DATE%.log'),
            datePattern: 'YYYY-MM-DD',
            zippedArchive: true,
            maxSize: '20m',
            maxFiles: '14d'
        }),
        //Console output for development environment
        new wistone.transports.Console({
            format: wistone.format.combine(
                wistone.format.colorize(),  
                wistone.format.simple()
            )
        })
    ]
});

module.exports = logger;