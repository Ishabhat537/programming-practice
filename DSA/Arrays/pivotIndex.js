var pivotIndex = function(nums) {
    let leftSum=0,rightSum=0,totalSum=0;
    for(let i=0;i<nums.length;i++){
         totalSum+=nums[i];
    }

    for(let i=0;i<nums.length;i++){
        rightSum=totalSum-leftSum-nums[i];
        if(leftSum==rightSum){
            return i;
        }
        leftSum+=nums[i];
        
            }

            return -1;
    
};
