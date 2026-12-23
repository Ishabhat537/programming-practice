//using HashMap
var majorityElement = function(nums) {
    let map=new Map();
    for(let num of nums){
        map.set(num,(map.get(num)|| 0)+1);
    }
    for(let num of map.keys()){
        if(map.get(num)>(nums.length)/2){
            return num;
        }
    }
    
    
};
