var intersect = function(nums1, nums2) {
    let map=new Map();
    let result=[];

    for(let num of nums1){
        map.set(num,(map.get(num) || 0)+1);
    }
    for(let nums of nums2){
        if(map.has(nums)&& map.get(nums)>0){
            result.push(nums);
            map.set(nums,map.get(nums)-1);
        }
    }
    return result;
   

};
