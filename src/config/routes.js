const PacienteController = require('../controllers/paciente_controller') 
const HistoricoController = require('../controllers/historico_controller') 
 
 function route(app){
     app.get('/pacientes', (req, res)=>{ PacienteController.index(req, res)});
     app.get('/paciente/:id', (req, res)=>{
        PacienteController.show(req, res);
     });
    app.post('/paciente', (req, res)=>{
        PacienteController.create(req,res);
    });
    app.put('/paciente/:id', (req, res) => {
        PacienteController.update(req, res)
    });
    app.delete('/paciente/:id', (req, res) => {
        PacienteController.delete(req, res)
    });



    app.get('/historicos', (req, res)=>{ 
        console.log(req.params)
        HistoricoController.index(req, res)});


    app.patch('/paciente/:id/iniciar', PacienteController.iniciarAtendimento)

    app.patch('/paciente/:id/concluir', PacienteController.concluirAtendimento)




 }
 module.exports = route