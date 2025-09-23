export {analyzeArray};

function analyzeArray(array) {
    let average = 0;
    let min = Infinity;
    let max = -Infinity;
    for(let num of array) {
        average += num;
        if(min > num) {
            min = num;
        }
        if(max < num) {
            max = num;
        }
    }
    average /= array.length;
    return {average, min, max, len: array.length};
}