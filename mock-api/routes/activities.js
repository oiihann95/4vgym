const express = require('express');
const router = express.Router();

let activities = require('../mock-data/activities.json');

router.get('/', (req, res) => {
    res.json(activities);
});

router.post('/', (req, res) => {

    const activity = req.body;

    activity.id = activities.length + 1;

    activities.push(activity);

    res.json(activity);
});

router.put('/:activityId', (req, res) => {

    const id = parseInt(req.params.activityId);

    const activity = activities.find(a => a.id === id);

    if (!activity) {
        return res.status(404).json({
            description: 'Activity not found'
        });
    }

    Object.assign(activity, req.body);

    res.json(activity);
});

router.delete('/:activityId', (req, res) => {

    const id = parseInt(req.params.activityId);

    activities = activities.filter(a => a.id !== id);

    res.status(204).send();
});

module.exports = router;