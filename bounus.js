function createCounter(i) {
    let current = i
    let obj = {
        increment: function () {
            return ++i
        },
        decrement: function () {
            return --i
        },
        reset: function () {
            i = current
            return i
        }
    }
    return obj
}

let counter = createCounter(5)
console.log(counter.increment())
console.log(counter.reset())
console.log(counter.decrement())