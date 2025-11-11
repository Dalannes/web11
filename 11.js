class Worker {
    #name;
    #surname;
    #rate;
    #days;

    constructor(name, surname, rate, days) {
        this.#name = name;
        this.#surname = surname;
        this.#rate = rate;
        this.#days = days;
    }

    getName() {
        return this.#name;
    }

    getSurname() {
        return this.#surname;
    }

    getRate() {
        return this.#rate;
    }

    getDays() {
        return this.#days;
    }

    setRate(rate) {
        if (rate > 0) {
            this.#rate = rate;
        } else {
            console.log('Ставка должна быть положительной');
        }
    }

    setDays(days) {
        if (days >= 0) {
            this.#days = days;
        } else {
            console.log('Количество дней не может быть отрицательным');
        }
    }

    getSalary() {
        return this.#rate * this.#days;
    }
}

var worker = new Worker('Иван', 'Иванов', 10, 31);

console.log(worker.getRate()); // 10
console.log(worker.getDays()); // 31
console.log(worker.getSalary()); // 310

// Используем сеттеры
worker.setRate(20); // увеличим ставку
worker.setDays(10); // уменьшим дни
console.log(worker.getSalary()); // 200