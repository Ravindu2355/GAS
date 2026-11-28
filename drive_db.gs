function driveCreate(name,content){
  const const f=DriveApp.createFile(name,(typeof content == "string" ? content:JSON.stringify(content)));
  return {
    id:f.getId(),
    name:f.getName(),
    url:f.getUrl()
  };
}

function driveGet(id){
  const f=DriveApp.getFileById(id);
  return {
    id:f.getId(),
    name:f.getName(),
    content:f.getBlob().getDataAsString(),
    mimeType:f.getMimeType(),
    size:f.getSize(),
    url:f.getUrl(),
    created:f.getDateCreated().getTime(),
    updated:f.getLastUpdated().getTime()
  };
}

function driveEdit(id,content){
  const f=DriveApp.getFileById(id);
  f.setContent(typeof content == "string" ? content:JSON.stringify(content));
  return driveGet(id);
}

function driveDelete(id){
  DriveApp.getFileById(id).setTrashed(true);
  return true;
}

function getJsonFileByName(name){
  const fs=DriveApp.getFilesByName(name);
  if(!fs.hasNext())return null;
  const f=fs.next();
  try{
    const d=JSON.parse(f.getBlob().getDataAsString());
    return {...d,fileId:f.getId()};
  }catch(e){
    return {fileId:f.getId(),error:"Invalid JSON"};
  }
}

//SLUG FOR OTHER USESS.....
function base64num(n){
  const c="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_";
  let s="";
  do{s=c[n%64]+s;n=Math.floor(n/64)}while(n);
  return s;
}

function makeSlug(n){
  let s=base64num(Date.now());
  while(s.length<n)s+=base64num(Math.floor(Math.random()*1e9));
  return s.slice(-n);
}

const db={
  create:(name,data)=>driveCreate(
    name+".json",
    JSON.stringify(data)
  ),
  get:id=>JSON.parse(driveGet(id).content),  
  edit:(id,data)=>driveEdit(
    id,
    JSON.stringify(data)
  ),
  delete:id=>driveDelete(id),
  readjson:name=>getJsonFileByName(name)
};
