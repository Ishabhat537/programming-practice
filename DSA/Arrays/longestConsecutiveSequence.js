var longestConsecutive = function(nums) {
    let set=new Set(nums);
    let current=0;
    let count=0;
    let maxLen=0;
    for(let num of set){
        if(!set.has(num-1)){
            current=num;
            count=1;

            while(set.has(current+1)){
                current++;
                count++;
            }
             maxLen=Math.max(maxLen,count);
        }
       
    }

    return maxLen;
    
};
