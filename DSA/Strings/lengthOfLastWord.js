/**
 * @param {string} s
 * @return {number}
 */
var lengthOfLastWord = function(s) {
    for(let i=s.length-1;i>=0;i--){
        while(i>0 && s[i]==""){
            i--;
        }
    
        let j=i;
        while(j>0 && s[j]!==""){
            j--;

        }
        let ans=s.splice(j+1,i);
        

         

    }
    return ans;
    
   
    
};
