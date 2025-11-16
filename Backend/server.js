require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const Check = require('./models/check');

const app = express();
const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI;

app.use(cors({
    origin:"http://localhost:5173"
})); 
app.use(express.json()); 

mongoose.connect(MONGO_URI)
    .then(() => console.log('MongoDB connected successfully.'))
    .catch(err => console.error('MongoDB connection error:', err));

app.post('/api/checks', async (req, res) => {
    try {
        const { check } = req.body;
        if (!check || check.trim() === "") {
            return res.status(400).json({ message: 'Check name is required.' });
        }
        
        const newCheck = new Check({ check });
        await newCheck.save();
        res.status(201).json(newCheck); 
    } catch (error) {
        console.error("Create error:", error);
        res.status(500).json({ message: 'Error creating checklist item.' });
    }
});

app.get('/api/checks', async (req, res) => {
    try {
        const checks = await Check.find().sort({ createdAt: 1 });
        res.status(200).json(checks); 
    } catch (error) {
        console.error("Read error:", error);
        res.status(500).json({ message: 'Error retrieving checklist items.' });
    }
});

app.put('/api/checks/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const updates = req.body;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({ message: 'Invalid ID format.' });
        }

        const updatedCheck = await Check.findByIdAndUpdate(
            id, 
            { $set: updates }, 
            { new: true, runValidators: true } 
        );

        if (!updatedCheck) {
            return res.status(404).json({ message: 'Checklist item not found.' });
        }

        res.status(200).json(updatedCheck);
    } catch (error) {
        console.error("Update error:", error);
        res.status(500).json({ message: 'Error updating checklist item.' });
    }
});

app.delete('/api/checks/:id', async (req, res) => {
    try {
        const { id } = req.params;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({ message: 'Invalid ID format.' });
        }

        const deletedCheck = await Check.findByIdAndDelete(id);

        if (!deletedCheck) {
            return res.status(404).json({ message: 'Checklist item not found.' });
        }

        res.status(204).send(); 
    } catch (error) {
        console.error("Delete error:", error);
        res.status(500).json({ message: 'Error deleting checklist item.' });
    }
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});