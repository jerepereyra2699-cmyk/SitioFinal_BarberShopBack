var express = require('express');
var router = express.Router();
var barberosModel = require('./../models/barberosModel');
var cloudinary = require('cloudinary').v2;


router.get('/barberos', async function (req, res, next) {
    let barberos = await barberosModel.getBarberos();

    barberos = barberos.map (barberos => {
        if (barberos.img_id) {
            const imagen = cloudinary.url(barberos.img_id,{
                width: 250,
                height: 100,
                crop: 'fill'
            });

            return {
                ...barberos,
                imagen
            }
        } else {
            return {
                ...barberos,
                imagen: ''
            }
        }
    });

    res.json(barberos);
    
});

module.exports = router;