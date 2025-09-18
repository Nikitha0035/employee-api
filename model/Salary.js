import { DataTypes } from "sequelize";
import sequelize from "../config/mysql.js";
import Department from "./Department.js";

const Salary = sequelize.define("Salary", {
  employeeMongoId: {
    type: DataTypes.STRING,   
    allowNull: false
  },
  annualSalaryINR: {
    type: DataTypes.FLOAT,
    allowNull: false
  }
});


Department.hasMany(Salary, { foreignKey: "departmentId" });
Salary.belongsTo(Department, { foreignKey: "departmentId" });

export default Salary;
