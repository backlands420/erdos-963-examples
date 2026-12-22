require('os').setPriority(19);
const R=(n,...x)=>[...Array(n).keys()].map(i=>i+1).concat(x);
const S={a:R(39,41,42,43,44,46,47),b:R(40,44,45,46,49,51),c:R(38,40,41,42,45,47,48,51),d:R(40,42,47,48,51,53),e:R(40,45,46,48,49,51),f:R(37,39,40,42,43,45,46,48,51),
i43:R(43),i44:R(44),big:R(77,79,80,81,82,83,91,93,101),i83:R(83),i84:R(84),i12:R(12),i13:R(13),i23:R(23),i24:R(24)};
// literal definition: distinct subset sums
function lit(B){const s=new Set();for(let m=0;m<1<<B.length;m++){let t=0;B.forEach((b,i)=>{if(m>>i&1)t+=b});s.add(t)}return s.size===1<<B.length}
// brute: every k-combination, subset sums listed & stamped
function brute(A,k){const n=A.length,st=new Int32Array(2000),sums=new Int32Array(1<<k),c=[];let id=0,cnt=0,tot=0;
 const idx=new Int32Array(k);for(let i=0;i<k;i++)idx[i]=i;
 for(;;){tot++;id++;let ok=true,len=1;sums[0]=0;st[0]=id;
  for(let i=k-1;i>=0&&ok;i--){const x=A[idx[i]];for(let j=0;j<len;j++){const t=sums[j]+x;if(st[t]===id){ok=false;break}st[t]=id;sums[len+j]=t}len*=2}
  if(ok)cnt++;
  let i=k-1;while(i>=0&&idx[i]===n-k+i)i--;if(i<0)break;idx[i]++;for(let j=i+1;j<k;j++)idx[j]=idx[j-1]+1}
 return [cnt,tot]}
// DFS: descending elements, D=signed-sum set (coeffs -1,0,1); x may be added iff x not in D
function dfs(A,k){A=[...A].sort((p,q)=>q-p);const M=A[0],O=M*k+5,W=2*O+1,cnt=Array(k+1).fill(0),wit=Array(k+1).fill(null),cur=[];
 const Ds=[];for(let i=0;i<=k;i++)Ds.push(new Uint8Array(W));Ds[0][O]=1;
 const L=[];for(let i=0;i<=k;i++)L.push(new Int32Array(A.length));A.forEach((x,i)=>L[0][i]=x);
 const E=new Int32Array(A.length);
 function last(D,C,n){ // cur has k-3 elements
  for(let i=0;i<n;i++){const x=C[i];cnt[k-2]++;if(!wit[k-2])wit[k-2]=[...cur,x];let m=0;
   for(let j=i+1;j<n;j++){const y=C[j];if(!(D[O+y-x]|D[O+y+x]))E[m++]=y}
   cnt[k-1]+=m;if(m&&!wit[k-1])wit[k-1]=[...cur,x,E[0]];
   for(let p=0;p<m;p++){const y=E[p];for(let q=p+1;q<m;q++){const z=E[q],u=O+z-y,v=O+z+y;
     if(!(D[u]|D[v]|D[u-x]|D[u+x]|D[v-x]|D[v+x])){cnt[k]++;if(!wit[k])wit[k]=[...cur,x,y,z]}}}}}
 function rec(s,n,sum){const D=Ds[s],C=L[s];if(s===k-3)return last(D,C,n);
  for(let i=0;i<n;i++){const x=C[i];cnt[s+1]++;cur.push(x);if(!wit[s+1])wit[s+1]=[...cur];
   const N=Ds[s+1],T=L[s+1];N.fill(0);for(let t=O-sum;t<=O+sum;t++)if(D[t]){N[t]=1;N[t-x]=1;N[t+x]=1}
   let m=0;for(let j=i+1;j<n;j++)if(!N[O+C[j]])T[m++]=C[j];
   rec(s+1,m,sum+x);cur.pop();if(s===0&&k===8)process.stderr.write(x+' ')}}
 rec(0,A.length,0);return {cnt,wit}}
for(const arg of process.argv.slice(2)){const [m,s,k]=arg.split(':'),t=Date.now(),A=S[s];
 if(new Set(A).size!==A.length)throw 1;
 if(m==='B')console.log(arg,'n='+A.length,'brute [diss,total]',brute(A,+k),(Date.now()-t)/1e3+'s');
 else{const r=dfs(A,+k);console.log(arg,'n='+A.length,'counts1..k',r.cnt.slice(1).join(','),'wit k-1',''+r.wit[k-1],r.wit[k-1]&&lit(r.wit[k-1]),'wit k',''+r.wit[k],r.wit[k]&&lit(r.wit[k]),(Date.now()-t)/1e3+'s')}}
