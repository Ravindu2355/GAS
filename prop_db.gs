const P=PropertiesService.getScriptProperties();

function setprop(k,v){
  P.setProperty(k,String(typeof v==="string"?v:JSON.stringify(v)));
}

function getprop(k,d=null){
  const v=P.getProperty(k);
  if(v===null)return d;
  try{return JSON.parse(v)}catch(e){return v}
}

function deleteprop(k){
  P.deleteProperty(k);
}

function hasprop(k){
  return P.getProperty(k)!==null;
}
