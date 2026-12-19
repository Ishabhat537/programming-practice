var moveZeroes = function(nums) {
    let i=-1;
    for(let j=0;j<nums.length;j++){
        if(nums[j]==0){
            i=j;
            break;
        }
    }
    if(i==-1){
        return;
    }

    for(let j=i+1;j<nums.length;j++){
        if(nums[j]!=0){
            let temp=nums[i];
            nums[i]=nums[j];
            nums[j]=temp;
            i++;

        }
       
    }
   

    
};
