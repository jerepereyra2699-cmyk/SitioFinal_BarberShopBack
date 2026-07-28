var express = require('express');
var router = express.Router();

//para listar las novedades 
router.get('/', async function (req, res, next) {
    res.render('admin/novedades', {
        layout: 'admin/layout',
        usuario: req.session.nombre
    });
    
}); //cierra lo inicial

module.exports = router; 