"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const database_1 = __importDefault(require("../config/database"));
const router = (0, express_1.Router)();
//GET /health - verificar el estado del servidor y la BD
router.get('/', async (req, res) => {
    try {
        const result = await database_1.default.query('SELECT NOW() as timestamp');
        res.json({
            status: 'ok',
            message: 'TaskFlow API funcionando correctamente',
            database: {
                status: 'connected',
                timestamp: result.rows[0].timestamp,
            },
            environment: process.env.NODE_ENV || 'development',
        });
    }
    catch (error) {
        res.status(500).json({
            status: 'error',
            message: 'Error de conexión a la base de datos',
            database: {
                status: 'disconnected',
            },
        });
    }
});
exports.default = router;
