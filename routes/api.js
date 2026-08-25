var express = require('express');
var router = express.Router();
var barberosModel = require('./../models/barberosModel');
var cloudinary = require('cloudinary').v2;
var nodemailer = require('nodemailer');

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

router.post('/contacto', async (req, res) => {
    const mail = {
        to: 'jerepereyra2699@gmail.com',
        subject: 'Contacto web',
        html: `${req.body.nombre} se contactó a través de la web y quiere más información a este correo: ${req.body.email} <br> Además, hizo el siguiente comentario: ${req.body.comentario} <br> Su teléfono es: ${req.body.telefono} <br> Su DNI es: ${req.body.dni}`

    }

    const transport = nodemailer.createTransport ({
        host: process.env.SMIP_HOST,
        port: process.env.SMIP_PORT,
        auth: {
            user: process.env.SMIP_USER,
            pass: process.env.SMIP_PASS 
        }

    }) // Cierra el transport

await transport.sendMail(mail)

res.status(201).json({
    error: false,
    message: 'Mensaje enviado con exito' 
});





}); //cierra post/api




module.exports = router;