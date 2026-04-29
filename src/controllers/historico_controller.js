const database = require('../config/database')
const Paciente = require('../models/paciente')
const { Op } = require('sequelize')

class HistoricoController{
    static async index(req, res){
        const { Op } = require('sequelize')
        let { data } = req.query
        console.log(req.query)
        console.log("dapsodsapofaeokfaopskfojgoakopadgmoapaaaaaaaafkasopaskaosaaaaaa")


        data = new Date(data)
        data.setHours(0, 0, 0, 0)
        const pacientes = await Paciente.findAll({
            where: {
                status: {
                    [Op.in]: ['Cumprido', 'Em andamento']
                },
                createdAt: {
                    [Op.gt]: data
                }

            }
        })
        res.json(pacientes)
        ;
    }

}


module.exports = HistoricoController;