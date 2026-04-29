const connection = require('../config/database');
const {DataTypes} = require ('sequelize');

const Paciente = connection.define("Paciente",{
    id:{
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    nome:{
        type: DataTypes.STRING,
        allowNull: false
    },
    cpf:{
        type: DataTypes.STRING,
        allowNull: false,
        defaultValue: 0
    },
    telefone:{
        type: DataTypes.STRING,
        allowNull: false,
    },
    nascimento:{
        type: DataTypes.DATE,
        allowNull: false,
    },
    prioridade: {
         type: DataTypes.INTEGER,
         defaultValue: '5',
         allowNull: false
    },
    status: {
        type: DataTypes.STRING,
        defaultValue: 'Em espera',
   },

},
    {
        tableName: "pacientes",
        timestamps: true
    }
);


module.exports = Paciente;