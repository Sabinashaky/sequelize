const express = require('express')
const app = express()
const sequelize = require('./db')
const staff = require('./staffmodel')

app.use(express.json())

sequelize.sync().then(() => console.log("DB synced"));

app.get('/', (req,res) => {
  res.send("hello")
});

app.post('/insert', async (req,res) => {
  try {
    const user = await staff.create(req.body);
    res.status(201).json({
      status: 201,
      msg: "user created",
      data: user
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get('/users', async (req, res) => {
  try {
    const users = await staff.findAll();
    res.json(users);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});
app.put('/update/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const [updated] = await staff.update(req.body, { where: { id } });

    if (updated) {
      const updatedUser = await staff.findOne({ where: { id } });
      res.json({ status: 200, msg: "User updated", data: updatedUser });
    } else {
      res.status(404).json({ msg: "User not found" });
    }
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});
// DELETE
app.delete('/delete/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const deleted = await staff.destroy({ where: { id } });

    if (deleted) {
      res.json({ status: 200, msg: "User deleted successfully" });
    } else {
      res.status(404).json({ msg: "User not found" });
    }
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});



app.listen(8000, () =>{
  console.log("server running")
})
