class MyString {
    reverse(str) {
        return str.split('').reverse().join('');
    }

    ucFirst(str) {
        if (str.length === 0) return str;
        return str[0].toUpperCase() + str.slice(1);
    }

    ucWords(str) {
        return str.split(' ').map(word => {
            if (word.length === 0) return word;
            return word[0].toUpperCase() + word.slice(1);
        }).join(' ');
    }
}

var str = new MyString();

console.log(str.reverse('abcde')); // 'edcba'
console.log(str.ucFirst('abcde')); // 'Abcde'
console.log(str.ucWords('abcde abcde abcde')); // 'Abcde Abcde Abcde'