var reverseWords = function(s) {
   let i=s.length-1;
   let ans="";
   while(i>=0){
   while(i>=0 && s[i]==" "){
    i--;
   }
   if(i<0){
    break;
   }
   let j=i;
   while(j>=0 && s[j]!==" "){
    j--;
   }
   if( ans.length >0){
    ans+=" ";
   }
   ans+=s.slice(j+1,i+1);
   
   i=j;
   }
   
   return ans;
};
