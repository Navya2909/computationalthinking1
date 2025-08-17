function countoccurances(str,char){
    count = 0;
    for (let i =0;i<str.length;i++){
        if(str[i]===char){
            count++;
        }
    }
    return count;
}
console.log(countoccurances("javascipt","a"))



function countAllCharacters(str) {
    const counts = {};
    for (let char of str) {
        counts[char] = (counts[char] || 0) + 1;
    }
    return counts;
}

console.log(countAllCharacters("javascript"));



function isname(str){
    let count =[]
    for(let char of str){
        if (count[char]){
            count[char]++;
        }else{
            count [char]=1;
        }

    }
    return count;
}
console.log(isname("nacvya"))
