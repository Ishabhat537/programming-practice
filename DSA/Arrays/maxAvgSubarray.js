//sliding window approach
var findMaxAverage = function(nums, k) {
    let sum=0;
    for(let i=0;i<k;i++){
        sum+=nums[i];
    }
    let max=sum;

    let start=0;
    let end=k;
    while(end<nums.length){
        sum-=nums[start];
        start++;

        sum+=nums[end];
        end++;

        max=Math.max(max,sum);
    }
    return max/k;
    
};
