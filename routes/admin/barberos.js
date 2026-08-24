var express = require('express');
var router = express.Router();
var barberosModel = require ('../../models/barberosModel');

var util = require('util');
var cloudinary = require('cloudinary').v2;
var uploader = util.promisify(cloudinary.uploader.upload);

const destroy = util.promisify(cloudinary.uploader.destroy);


//para listar los barberos
router.get('/', async function (req, res, next) {

    var barberos = await barberosModel.getBarberos();

    barberos = barberos.map(barbero => {
        if (barbero.img_id) {
            const imagen = cloudinary.image(barbero.img_id,{
                width: 100,
                height: 100,
                crop: 'fill'
            });
            return {
                ...barbero,
                imagen
            }
        } else {
            return {
                ...barbero,
                imagen: ''
            }
        }
    });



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

        var img_id = '';

        if (req.files && Object.keys(req.files).length > 0) {
            imagen = req.files.imagen;
            img_id = (await uploader(imagen.tempFilePath)).public_id;
        }

        if (req.body.nombre != "" && req.body.especialidad != "" && req.body.experiencia != "" && req.body.descripcion != "" /*&& req.body.imagen != ""*/) {

           await barberosModel.insertBarbero({
            ...req.body,
            img_id
           });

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

    let barbero = await barberosModel.getBarberosById(id);
    if (barbero.img_id) {
        await (destroy(barbero.img_id));
    }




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


/* Para modificar la novedad*/

router.post('/modificar', async (req, res, next ) => {
    try {


        let img_id = req.body.img_original;
        let borrar_img_vieja = false;
        if (req.body.img_delete === "1") {
            img_id = null;
            borrar_img_vieja = true;
        } else {
            if (req.files && Object.keys(req.files).length > 0) {
                imagen = req.files.imagen;
                img_id = (await uploader(imagen.tempFilePath)).public_id;
                borrar_img_vieja =  true;

            }
        }

        if (borrar_img_vieja && req.body.img_original) {
            await (destroy(req.body.img_original));
        }

        var obj = {
            nombre: req.body.nombre,
            especialidad: req.body.especialidad,
            experiencia: req.body.experiencia,
            descripcion: req.body.descripcion,
            img_id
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