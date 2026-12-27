var isAnagram = function(s, t) {
    if(s.length!=t.length){
        return false;
    }

    let freq=new Array(26).fill(0);
    for(let i=0;i<s.length;i++){
        freq[s.charCodeAt(i)-97]++;
        freq[t.charCodeAt(i)-97]--;
    }
    for(let k=0;k<freq.length;k++){
        if(freq[k]!=0){
            return false;

        }
    }
    return true;
};
