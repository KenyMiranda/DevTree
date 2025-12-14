"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const router = (0, express_1.Router)();
//Routing
router.get('/', (req, res) => {
    res.send('Hola Mundo');
});
//Routing
router.get('/blog', (req, res) => {
    res.send('Hola Blog');
});
/** Autenticacion y registro */
router.post('/auth/register', (req, res) => {
    console.log('Desde Register');
});
exports.default = router;
//# sourceMappingURL=router.js.map