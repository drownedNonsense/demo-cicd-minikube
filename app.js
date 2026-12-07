const express = require('express');
const app = express();
const port = 3000;
app.get('/', (req, res) => {
    res.send('Note CI/CD avec Minikube fonctionne !');
});
app.get('/health', (req, res) => {
    res.status(200).json({ status: 'OK' });
});
app.listen(port, () => console.log(`Listening on http://localhost:${port}`));
