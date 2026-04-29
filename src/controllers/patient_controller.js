const database = require('../config/database')
const Paciente = require('../models/paciente')

class PacienteController{
    static async index(req, res){
        const pacientes = await Paciente.findAll({ where: { status: 'Em espera', },
    order: [['prioridade', 'ASC']] })
        res.json(pacientes)
        ;
    }
    
    static async show(req, res){
        const {id} = req.params;
        let paciente = await Paciente.findByPk(id);
        let x = 0
        
        
        
        
        res.send(JSON.stringify(paciente))
    }
    
    static async create(req, res){
        const {nome, cpf, telefone, nascimento, prioridade, status} = req.body;
        let paciente = await Paciente.create({
            nome: nome,
            cpf: cpf,
            telefone: telefone,
            nascimento: nascimento,
            prioridade: prioridade,
            status: status
        });
        paciente.save();
        res.send(JSON.stringify(paciente));
        
    }
    
    static async update(req, res){ 
        const {id} = req.params;
        const {nome, cpf, telefone, nascimento, status} = req.body;
        let paciente = await Paciente.findByPk(id);
        console.log(paciente)
        
        if(nome !== undefined) paciente.nome = nome;
        if(cpf !== undefined) paciente.cpf = cpf;
        if(telefone !== undefined) paciente.telefone = telefone;
        if(nascimento !== undefined) paciente.nascimento = nascimento;
        if(prioridade !== prioridade) paciente.prioridade = prioridade;
        if(status !== status) paciente.status = status;

        
        await paciente.save();
        
        
        res.send(JSON.stringify({success: true}))
        
        
        
    }
    
    static async delete(req, res){
        const { id } = req.params;
        let paciente = await Paciente.findByPk(id);
        paciente.destroy();
        
        res.send(JSON.stringify({ success : true }));
    }

    static async iniciarAtendimento(req, res){ 
        const {id} = req.params;
        const {status} = req.body;


        let paciente = await Paciente.findByPk(id);

        if(!paciente){
            return res.status(404).json({ error: 'Paciente não encontrado' });
        }    
      

        paciente.status = 'Em andamento';

        await paciente.save();
    
        res.json({ success: true, paciente });
        
    }

    static async concluirAtendimento(req, res){ 
        const {id} = req.params;
        const {status} = req.body;


        let paciente = await Paciente.findByPk(id);

        if(!paciente){
            return res.status(404).json({ error: 'Paciente não encontrado' });
        }    
        if(paciente.status != 'Em andamento'){
            res.send(JSON.stringify({ success : false }));
        }
      

        paciente.status = 'Cumprido';

        await paciente.save();
    
        res.json({ success: true, paciente });
        
    }

    
}



module.exports = PacienteController;