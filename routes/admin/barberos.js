var express = require('express');
var router = express.Router();
var barberosModel = require ('../../models/barberosModel');



//para listar los barberos
router.get('/', async function (req, res, next) {

    var barberos = await barberosModel.getBarberos();
    res.render('admin/barberos', {
        layout: 'admin/layout',
        usuario: req.session.nombre,
        barberos
    });
    
}); //cierra lo inicial

router.get('/agregar', (req,res, next) => {
    res.render('admin/agregar', { //agregar.hbs
        layout: 'admin/layout'

    }) //cierra render
});// cierra get

router.post('/agregar', async (req,res,next) => {
    try {
        if (req.body.nombre != "" && req.body.especialidad != "" && req.body.experiencia != "" && req.body.descripcion != "" && req.body.imagen != "") {
            await barberosModel.insertBarbero (req.body);
            res.redirect('/admin/barberos')
        } else {
            res.render('admin/agregar', {
                layout: 'admin/layout',
                error: true,
                message: 'Todos los campos son requeridos'
            })
        }
    } catch (error) {
        console.log(error)
        res.render('admin/agregar', {
            layout: 'admin/layout',
            error: true,
            message: 'No se cargo el barbero'
        })

    }
})


router.get('/eliminar/:id', async (req, res, next) => {
    var id = req.params.id;
    await barberosModel.deleteBarberosById(id);
    res.redirect('/admin/barberos');

})

// para listar UN SOLO BARBERO  BY ID - modificar


router.get('/modificar/:id', async (req, res, next ) =>{
    var id = req.params.id;
    console.log(req.params.id);
    var barberos = await barberosModel.getBarberosById(id);

    res.render('admin/modificar', {
        layout: 'admin/layout',
        barberos
    })
})


router.post('/modificar', async (req, res, next ) => {
    try {
        var obj = {
            nombre: req.body.nombre,
            especialidad: req.body.especialidad,
            experiencia: req.body.experiencia,
            descripcion: req.body.descripcion
        }
        console.log(obj)

        await barberosModel.modificarBarberosByid(obj, req.body.id);
        res.redirect('/admin/barberos');

    } catch (error) {
        console.log(error)
        res.render('admin/modificar', {
            layout: 'admin/layout',
            error: true,
            message: 'No se modifico el barbero'
        })

    }
})





module.exports = router; 