import express from 'express';
import cors from 'cors';
import bodyParser from 'body-parser';
import { getContacts, createContact , deleteContact} from './controller/Contact.Controller.js';

const app = express();

app.use(cors());
app.use(bodyParser.json());

app.get('/api/contacts', getContacts);
app.post('/api/contacts', createContact);
app.delete('/api/contacts/:id', deleteContact);

export default app;