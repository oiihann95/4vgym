const express = require('express');
const fs = require('node:fs');
const path = require('node:path');
const router = express.Router();

let activities = require('../mock-data/activities.json');
const activitiesPath = path.join(__dirname, '../mock-data/activities.json');
const activityTypes = require('../mock-data/activity-types.json');
const monitors = require('../mock-data/monitors.json');

function persistActivities(nextActivities) {
    try {
        fs.writeFileSync(activitiesPath, `${JSON.stringify(nextActivities, null, 4)}\n`, 'utf8');
        return true;
    } catch (error) {
        console.error('No se pudieron guardar las actividades.', error);
        return false;
    }
}

router.get('/', (req, res) => {
    res.json(activities);
});

router.post('/', (req, res) => {
    const body = req.body || {};
    const activityTypeId = Number(body.activity_type_id);
    const activityType = activityTypes.find(type => type.id === activityTypeId);
    const monitorIds = Array.isArray(body.monitors_id)
        ? body.monitors_id.map(Number)
        : [];
    const dateStart = new Date(body.date_start);
    const dateEnd = new Date(body.date_end);

    if (!activityType || monitorIds.length !== activityType.numberMonitors) {
        return res.status(400).json({
            description: 'Activity type and its required monitors are mandatory'
        });
    }

    if (
        monitorIds.some(id => !Number.isInteger(id) || !monitors.some(monitor => monitor.id === id)) ||
        new Set(monitorIds).size !== monitorIds.length
    ) {
        return res.status(400).json({
            description: 'Monitor IDs must be valid and unique'
        });
    }

    if (
        Number.isNaN(dateStart.getTime()) ||
        Number.isNaN(dateEnd.getTime()) ||
        dateEnd <= dateStart
    ) {
        return res.status(400).json({
            description: 'A valid activity start and end time are required'
        });
    }

    const activity = {
        id: Math.max(0, ...activities.map(existingActivity => Number(existingActivity.id) || 0)) + 1,
        activity_type_id: activityTypeId,
        monitors_id: monitorIds,
        date_start: body.date_start,
        date_end: body.date_end
    };
    const nextActivities = [...activities, activity];

    if (!persistActivities(nextActivities)) {
        return res.status(500).json({
            description: 'Activity could not be saved'
        });
    }

    activities = nextActivities;
    return res.status(201).json(activity);
});

router.put('/:activityId', (req, res) => {
    const id = parseInt(req.params.activityId);
    const activityIndex = activities.findIndex(activity => activity.id === id);

    if (activityIndex === -1) {
        return res.status(404).json({
            description: 'Activity not found'
        });
    }

    const updatedActivity = { ...activities[activityIndex], ...req.body, id };
    const nextActivities = activities.map((activity, index) =>
        index === activityIndex ? updatedActivity : activity
    );

    if (!persistActivities(nextActivities)) {
        return res.status(500).json({
            description: 'Activity could not be updated'
        });
    }

    activities = nextActivities;
    return res.json(updatedActivity);
});

router.delete('/:activityId', (req, res) => {

    const id = parseInt(req.params.activityId);

    const nextActivities = activities.filter(activity => activity.id !== id);

    if (!persistActivities(nextActivities)) {
        return res.status(500).json({
            description: 'Activity could not be deleted'
        });
    }

    activities = nextActivities;
    res.status(204).send();
});

module.exports = router;