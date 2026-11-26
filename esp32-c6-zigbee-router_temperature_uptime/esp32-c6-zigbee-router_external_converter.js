import * as m from 'zigbee-herdsman-converters/lib/modernExtend';

const intervalExpose = {
    "access": "ALL",
    "unit": "s",
    "valueMin": 1, // Keep in sync with update_interval_min
    "valueMax": 86400, // Keep in sync with update_interval_max
    "entityCategory": "config",
};

export default {
    zigbeeModel: ['esp32-c6-zigbee-router'],
    model: 'esp32-c6-zigbee-router',
    vendor: 'ESPHome',
    description: 'ESP32-C6 Zigbee router',
    meta: {
        overrideHaDiscoveryPayload: (payload) => {
            if (payload.name === 'Uptime') {
                payload.state_class = 'total_increasing';
                payload.device_class = 'duration';
            }
        },
    },
    extend: [
        m.temperature(),
        m.numeric({
            "name": "uptime",
            "cluster": "genAnalogInput",
            "attribute": {"ID": 0x4000, "type": 0x23},
            "reporting": {"min": "MIN", "max": "MAX", "change": 0},
            "access": "STATE_GET",
            "unit": "s",
            "homeassistant": {"name": "Uptime"}
        }),
        m.numeric({
            ...intervalExpose,
            "name": "temperature_update_interval",
            "cluster": "genAnalogValue",
            "attribute": "presentValue",
            "homeassistant": {"name": "Temperature update interval"}
        }),
        m.numeric({
            ...intervalExpose,
            "name": "uptime_update_interval",
            "cluster": "genAnalogOutput",
            "attribute": "presentValue",
            "homeassistant": {"name": "Uptime update interval"}
        })
    ],
};
