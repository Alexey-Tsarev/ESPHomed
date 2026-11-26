# ESPHome

ESPHome firmware configurations for devices used in my home lab with Home Assistant.
Each device has its own directory with the YAML configuration and any companion files
(external converters, notes).

# Devices
| Directory                                                                                | Device                 | Description                                                |
|------------------------------------------------------------------------------------------|------------------------|------------------------------------------------------------|
| [`esp32-c6-zigbee-router_temperature_uptime`](esp32-c6-zigbee-router_temperature_uptime) | ESP32-C6 Zigbee router | Zigbee router that reports the chip temperature and uptime |

## ESP32-C6 Zigbee router
A Zigbee router built on an ESP32-C6. The Zigbee stack comes from
[`luar123/zigbee_esphome`](https://github.com/luar123/zigbee_esphome).

### Firmware essentials
- Board: `esp32-c6-devkitc-1`, ESP-IDF, PlatformIO toolchain, CPU at 80 MHz.
- `router: true` - the device stays awake and relays Zigbee traffic.
- Two template number sliders (`temperature_update_interval`, `uptime_update_interval`)
  control the polling periods at runtime.
