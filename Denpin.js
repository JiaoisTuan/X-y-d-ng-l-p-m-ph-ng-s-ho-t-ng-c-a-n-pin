class Battery {
    constructor(energy) {
        this.energy = energy;
    }

    setEnergy(energy) {
        this.energy = energy;
    }

    getEnergy() {
        return this.energy;
    }

    decreaseEnergy() {
        if (this.energy > 0) {
            this.energy--;
        }
    }
}

class FlashLamp {
    constructor(battery) {
        this.battery = battery;
        this.status = false;
    }

    setBattery(battery) {
        this.battery = battery;
    }

    getBatteryInfo() {
        return this.battery.getEnergy();
    }

    light() {
        if (this.status && this.battery.getEnergy() > 0) {
            console.log("Đèn đang sáng");
            this.battery.decreaseEnergy();
        } else {
            console.log("Đèn không sáng");
        }
    }

    turnOn() {
        this.status = true;
    }

    turnOff() {
        this.status = false;
    }
}


let battery = new Battery(3);
let flashLamp = new FlashLamp(battery);

flashLamp.turnOn();

flashLamp.light();
flashLamp.light();
flashLamp.light();
flashLamp.light();

console.log("Pin còn:", flashLamp.getBatteryInfo());