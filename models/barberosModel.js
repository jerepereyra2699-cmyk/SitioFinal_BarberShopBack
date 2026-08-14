const { route } = require('../routes/admin/barberos');
var pool = require('./bd');

async function getBarberos() {
    var query = 'select * from barberos';
    var rows = await pool.query(query);
    return rows;

}

async function insertBarbero(obj) {
    try {
        var query = 'insert into barberos set ?';
        var rows = await pool.query(query, [obj])
        return rows;

    } catch (error) {
        console.log(error);
        throw error;
    } // cierra el catch
}//cierra el insert


async function deleteBarberosById(id) {
    var query = 'delete from barberos where id = ?';
    var rows = await pool.query(query, [id]);
    return rows;

}

async function getBarberosById(id) {
    var query = 'select * from barberos where id = ?';
    var rows = await pool.query(query, [id]);
    return rows[0];

}


async function modificarBarberosByid(obj, id) {
    try {
        var query = 'update barberos set ? where id = ?';
        var rows = await pool.query(query, [obj, id]);
        return rows;
    } catch (error) {
        throw error;
    }

}



module.exports = { getBarberos, insertBarbero, deleteBarberosById, getBarberosById, modificarBarberosByid }