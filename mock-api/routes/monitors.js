const express = require('express');
const router = express.Router();

let monitors = require('../mock-data/monitors.json');

router.get('/', (req, res) => {
    res.json(monitors);
});

router.post('/', (req, res) => {

    const monitor = req.body;

    if (!monitor.name) {
        return res.status(400).json({
            code: 1,
            description: 'Name is mandatory'
        });
    }

    monitor.id = monitors.length + 1;

    monitors.push(monitor);

    res.json(monitor);
});

router.put('/:monitorId', (req, res) => {

    const id = parseInt(req.params.monitorId);

    const monitor = monitors.find(m => m.id === id);

    if (!monitor) {
        return res.status(404).json({
            description: 'Monitor not found'
        });
    }

    Object.assign(monitor, req.body);

    res.json(monitor);
});

router.delete('/:monitorId', (req, res) => {

    const id = parseInt(req.params.monitorId);

    monitors = monitors.filter(m => m.id !== id);

    res.status(204).send();
});

module.exports = router;