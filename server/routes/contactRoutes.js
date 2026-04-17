const express=require('express');
const router=express.Router();

const {createContact,getAllContacts,deleteContact }=require('../controllers/contactusController');
router.post('/createContact',createContact);
router.get('/all',getAllContacts);
router.delete('/:id',deleteContact);


module.exports=router;