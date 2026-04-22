export class SystemEvent {
    constructor(type, description, time) {
        if (!type || !description) {
            throw new Error("A típus és a leírás megadása kötelező!");
        }
        
        if (new Date(time) > new Date()) {
            throw new Error("Az időpont nem lehet a jövőben!");
        }

        this.type = type;
        this.description = description;
        this.time = new Date(time);
    }

    toString() {
        const formattedDate = this.time.toLocaleString('hu-HU').replace(/\s/g, ' ');
        return `${formattedDate} - ${this.description}`;
    }
}