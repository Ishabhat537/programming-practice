var subarraySum = function(nums, k) {
    let map=new Map();
    let prefixSum=0,count=0;
    map.set(0,1);
    for(let num of nums){
        prefixSum+=num;
        let target=prefixSum-k;
        if(map.has(target)){
            count+=map.get(target);
        }
        map.set(prefixSum,(map.get(prefixSum)|| 0)+1);

    }
    return count;
    
    
};
