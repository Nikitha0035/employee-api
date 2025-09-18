import Company from "../model/Company.js";

export const createCompany = async (req, res) => {
  try {
    const { name, location } = req.body;

    if (!name) {
      return res.status(400).json({ success: false, message: "Company name is required" });
    }

    const company = await Company.create({ name, location });
    res.json({ success: true, message: "Company created", data: company });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
