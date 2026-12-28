var longestCommonPrefix = function(strs) {
    strs.sort();
    
   let arr1=strs[0];
   let arr2=strs[strs.length-1];
   let i=0;
 while(i<arr1.length && i<arr2.length){
    if(arr1[i]!==arr2[i]){
        break;
    }else{
       i++;
    }
   }
   return arr1.slice(0,i);
    
};
