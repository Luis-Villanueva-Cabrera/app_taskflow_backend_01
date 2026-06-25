"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const dotenv_1 = __importDefault(require("dotenv"));
const health_1 = __importDefault(require("./routes/health"));
dotenv_1.default.config();
const app = (0, express_1.default)();
const port = process.env.PORT || 3000;
// Middleware globales
app.use((0, cors_1.default)());
app.use(express_1.default.json());
app.use(express_1.default.urlencoded({ extended: true }));
// Routes
app.use('/api/health', health_1.default);
//Ruta raiz informativa
app.get('/', (req, res) => {
    res.json({
        message: '🚀 TaskFlow API — Clase 1',
        version: '1.0.0',
        docs: '/api/health',
    });
});
//Manejo de errores encontrados
app.use((err, req, res, next) => {
    res.status(404).json({ error: 'Ruta no encontrada' });
});
// Iniciar el servidor
app.listen(port, () => {
    console.log(`🚀 Servidor TaskFlow corriendo en http://localhost:${port}`);
    console.log(`🔍 Health check: http://localhost:${port}/api/health`);
});
exports.default = app;
