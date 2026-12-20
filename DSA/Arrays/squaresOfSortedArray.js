var sortedSquares = function(nums) {
    let start=0,end=nums.length-1;
    let ans=new Array(nums.length);
    let index=ans.length-1;
    while(start<=end){
        let start_el=nums[start];
        let end_el=nums[end];
        if(start_el*start_el>end_el*end_el){
            ans[index]=start_el*start_el;
            index--;
            start++;

        }else{
            ans[index]=end_el*end_el;
            index--;
            end--;
        }
    }
    return ans;
    
};
