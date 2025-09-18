import Employee from "../model/Employee.js";
import Department from "../model/Department.js";
import Salary from "../model/Salary.js";

export const addEmployees = async (req, res) => {
  try {
    const employees = req.body;

    if (!Array.isArray(employees)) {
      return res.status(400).json({ success: false, message: "Request body must be an array" });
    }

    const results = [];

    for (const emp of employees) {
      const { firstName, lastName, email, company, departmentName, annualSalaryINR } = emp;
      const mongoEmp = await Employee.create({ firstName, lastName, email, company });

      let department = await Department.findOne({ where: { name: departmentName } });
      if (!department) {
        department = await Department.create({ name: departmentName });
      }

      await Salary.create({
        employeeMongoId: mongoEmp._id.toString(),
        annualSalaryINR,
        departmentId: department.id
      });

      results.push({
        mongoId: mongoEmp._id,
        firstName,
        lastName,
        email,
        company,
        department: department.name,
        annualSalaryINR
      });
    }

    res.json({ success: true, message: "Employees added successfully", data: results });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};


export const getEmployees = async (req, res) => {
  try {
    const salaries = await Salary.findAll({
      include: [{ model: Department, attributes: ["name"] }]
    });

    const filtered = salaries.filter(
      s =>
        s.annualSalaryINR > 1000000 &&
        (s.Department.name === "Software")
    );

    const employeeIds = filtered.map(s => s.employeeMongoId);
    const mongoEmployees = await Employee.find({ _id: { $in: employeeIds } });

    const results = filtered.map(s => {
      const emp = mongoEmployees.find(e => e._id.toString() === s.employeeMongoId);
      return {
        department: s.Department.name,
        annualSalaryINR: s.annualSalaryINR
      };
    });

    res.json({ success: true, message: "Filtered employees fetched", data: results });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

export const updateSalaries = async (req, res) => {
  try {
    const { departmentName, incrementPercent } = req.body;

    if (!departmentName || !incrementPercent) {
      return res.status(400).json({ success: false, message: "departmentName and incrementPercent are required" });
    }

    const department = await Department.findOne({ where: { name: departmentName } });
    if (!department) {
      return res.status(404).json({ success: false, message: "Department not found" });
    }

    const salaries = await Salary.findAll({ where: { departmentId: department.id } });

    for (const s of salaries) {
      const newSalary = s.annualSalaryINR + (s.annualSalaryINR * incrementPercent) / 100;
      s.annualSalaryINR = newSalary;
      await s.save();
    }

    res.json({ success: true, message: `Salaries updated for ${departmentName} department` });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};


export const deleteEmployees = async (req, res) => {
  try {
    const salaries = await Salary.findAll();

    const tenLakh = salaries.filter(s => s.annualSalaryINR === 1000000);
    const toDelete = salaries.filter(s => s.annualSalaryINR !== 1000000);

    for (const s of toDelete) {
      await Employee.findByIdAndDelete(s.employeeMongoId);
      await s.destroy();
    }

    if (tenLakh.length > 0) {
      return res.json({
        success: true,
        message: `Deleted ${toDelete.length} employees. Note: ${tenLakh.length} employees with 10L salary were not deleted.`,
      });
    }

    res.json({
      success: true,
      message: `Deleted ${toDelete.length} employees. No 10L employees found.`,
    });

  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};


export const AllEmployees = async (req, res) => {
  try {
    const salaries = await Salary.findAll({
      include: [{ model: Department, attributes: ["name"] }]
    });

    const employeeIds = salaries.map(s => s.employeeMongoId);
    const mongoEmployees = await Employee.find({ _id: { $in: employeeIds } });

    const results = salaries.map(s => {
      const emp = mongoEmployees.find(e => e._id.toString() === s.employeeMongoId);
      return {
        id: emp?._id,
        firstName: emp?.firstName,
        lastName: emp?.lastName,
        email: emp?.email,
        company: emp?.company,
        department: s.Department.name,
        annualSalaryINR: s.annualSalaryINR
      };
    });

    res.json({ success: true, message: "All employees fetched", data: results });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

