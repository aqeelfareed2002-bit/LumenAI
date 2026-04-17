const Contactus = require('../models/Contact');


//create contact
exports.createContact = async (req, res) => {
    try {
        const { userName, email, userMessage } = req.body;

        if (!userName || !email || !userMessage) {
            return res.status(400).json({ message: "Please provide all required fields" });
        }

        const newMessage = new Contactus({ userName, email, userMessage });
        await newMessage.save();

        res.status(201).json({ message: "Message sent successfully", contact: newMessage });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server error" });
    }
};


//get all contacts
exports.getAllContacts = async (req, res) => {
    try {
        const contacts = await Contactus.find().sort({ createdAt: -1 });
        res.json(contacts);
    } catch (err) {
        res.status(500).json({ message: "Server error" });
    }
};

//delete contact
exports.deleteContact = async (req, res) => {
  try {
    const contact = await Contactus.findById(req.params.id);
    if (!contact) return res.status(404).json({ message: "Message not found" });

    await Contactus.findByIdAndDelete(req.params.id);
    res.json({ message: "Message deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

