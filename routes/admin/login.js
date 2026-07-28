var express = require('express');
var router = express.Router();
var usuariosModel = require('./../../models/usuariosModel');


/*diseño del formulario*/ 

router.get('/', function(req, res, next) {
    res.render('admin/login',{ //login.hbs
        layout: 'admin/layout'
    });

});

/*destruir la sesiones*/

router.get('/logout', function(req, res, next){
    req.session.destroy(); //destruir las variables de sesion (id y usuario)
    res.render('admin/login', {
        layout: 'admin/layout'

    });
}); //cierro logout



/* Procesar formulario */

router.post('/', async(req, res, next) => {
    try {
        var usuario = req.body.usuario;
        var password = req.body.password;

        var data = await usuariosModel.getUsarioAndPassword(usuario, password);


        if (data != undefined) {
            req.session.id_usuario = data.id; //1
            req.session.nombre = data.usuario;// jeremias
            res.redirect('/admin/novedades');
        } else {
            res.render('admin/login', {
                layout: 'admin/layout',
                error: true
                
            })
        }
    } catch (error) {
        console.log(error);
    }//cierre del catch

}); // cierro el router.post



module.exports = router;