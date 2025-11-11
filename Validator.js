class Validator {
    isEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    isDomain(domain) {
        const domainRegex = /^[a-zA-Z0-9][a-zA-Z0-9-]{1,61}[a-zA-Z0-9]\.[a-zA-Z]{2,}$/;
        return domainRegex.test(domain);
    }

    isDate(date) {
        // Проверка формата DD.MM.YYYY
        const dateRegex = /^\d{2}\.\d{2}\.\d{4}$/;
        if (!dateRegex.test(date)) return false;
        
        const parts = date.split('.');
        const day = parseInt(parts[0], 10);
        const month = parseInt(parts[1], 10);
        const year = parseInt(parts[2], 10);
        
        // Простая проверка валидности даты
        if (month < 1 || month > 12) return false;
        if (day < 1 || day > 31) return false;
        if (year < 1000 || year > 9999) return false;
        
        return true;
    }

    isPhone(phone) {
        const phoneRegex = /^\+\d{3}\s\(\d{2}\)\s\d{3}-\d{2}-\d{2}$/;
        return phoneRegex.test(phone);
    }
}

var validator = new Validator();

console.log(validator.isEmail('phphtml@mail.ru')); // true
console.log(validator.isEmail('invalid-email')); // false

console.log(validator.isDomain('phphtml.net')); // true
console.log(validator.isDomain('invalid-domain')); // false

console.log(validator.isDate('12.05.2020')); // true
console.log(validator.isDate('32.13.2020')); // false

console.log(validator.isPhone('+375 (29) 817-68-92')); // true
console.log(validator.isPhone('invalid-phone')); // false