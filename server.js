const express = require('express');
const app = express();
const port = process.env.PORT || 8080;
app.get('/', (req, res) => res.send('Ciao da Docker!'));
app.listen(port, () => console.log(`App in ascolto su porta ${port}`));