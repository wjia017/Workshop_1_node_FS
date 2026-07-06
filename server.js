const express = require("express");

const professionals = require("./data/professionals");

const app = express();

app.use(express.json());

app.get("/api/professionals", (req, res) => {
  res.status(200).json(professionals);
});

app.get("/api/professionals/:id", (req, res) => {
  const idInNum = parseInt(req.params.id);

  const professional = professionals.find(
    (professional) => professional.id === idInNum,
  );

  if (professional === undefined) {
    return res.status(404).json({ error: "Professional not found" });
  }

  res.status(200).json(professional);
});

app.post("/api/professionals", (req, res) => {
  const name = req.body.name;
  const category = req.body.category;

  if (name === undefined || category === undefined) {
    return res.status(400).json({ message: "Name and category are required" });
  }
  const newProfessional = {
    id: professionals.length + 1,
    name: name,
    category: category,
  };
  professionals.push(newProfessional);
  res.status(201).json(newProfessional);
});

app.delete("/api/professionals/:id", (req, res) => {
  const id = req.params.id;
  const idInNumber = parseInt(id);
  const index = professionals.findIndex((p) => p.id === idInNumber);

  if (index === -1) {
    return res.status(404).json({ message: "Professional not found" });
  }



  professionals.splice(index, 1);
  res.status(200).json({ message: "Professional deleted successfully" });
});

app.put("/api/professionals/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const professional = professionals.find((p) => p.id === id);

  if (professional === undefined) {
    return res.status(404).json({
      message: "Professional not found",
    });
  }
  const name = req.body.name;
  const category = req.body.category;

  if (name !== undefined) {
    professional.name = name;
  }

  if (category !== undefined) {
    professional.category = category;
  }

  res.status(200).json(professional);
});

const port = 3000;
app.listen(port, () => {
  console.log(`Server live on port ${port}`);
});
