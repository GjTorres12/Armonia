// Reconcilia documentos del grupo sin interpretar una instantánea de caché vacía
// como un borrado remoto. Los IDs conocidos distinguen una copia descargada
// de un canto creado localmente que todavía no se ha compartido.
export function reconcileCloudRecords(local,remote,{knownIds=[],pendingDeletes=[],fromCache=false,shareLocal=false}={}){
 const localById=new Map(local.map(x=>[x.id,x]));
 const remoteById=new Map(remote.map(x=>[x.id,x]));
 const known=new Set(knownIds),deleted=new Set(pendingDeletes),merged=[],toUpload=[];
 for(const id of new Set([...localById.keys(),...remoteById.keys()])){
  if(deleted.has(id))continue;
  const saved=localById.get(id),cloud=remoteById.get(id);
  if(!saved){if(cloud)merged.push(cloud);continue}
  if(!cloud){
   if(known.has(id)&&!fromCache)continue;
   merged.push(saved);if(shareLocal&&!fromCache)toUpload.push(saved);
   continue;
  }
  if((Number(saved.updatedAt)||0)>(Number(cloud.updatedAt)||0)){
   merged.push(saved);toUpload.push(saved);
  }else merged.push(cloud);
 }
 return{
  merged,toUpload,
  knownIds:fromCache?[...new Set([...known,...remoteById.keys()])]:[...remoteById.keys()],
  pendingDeletes:fromCache?[...deleted]:[...deleted].filter(id=>remoteById.has(id)),
  retryDeletes:fromCache?[]:[...deleted].filter(id=>remoteById.has(id))
 };
}
