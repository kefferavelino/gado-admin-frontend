"use strict";

const fs = require('fs');

const data = JSON.parse(fs.readFileSync("gado-db-edited-births.json"));

var all = {...data.cattle, ...data.sires}
var mounts = data.mounts


Object.keys(data.mounts).map(
  (key, index) => {

    //transform damID to dam Obj
    let damId = data.mounts[key].damId
    if (!damId || damId == null) {
      data.mounts[key].dam = null
    } else {
      let damObj = all[damId]
      if(damObj){
        data.mounts[key].dam = {
          'id': damObj.id,
          'handlingId': damObj.handlingId,
          'name': damObj.name,
          'breed': damObj.breed
        }
      }
    }

    delete data.mounts[key].damId


    //transformSireId to sire Obj
    let sireId = data.mounts[key].sireId
    if (!sireId || sireId == null) {
      data.mounts[key].sire = null
    } else {
      let sireObj = all[sireId]
      if(sireObj){
        data.mounts[key].sire = {
          'id': sireObj.id,
          'handlingId': sireObj.handlingId,
          'name': sireObj.name,
          'breed': sireObj.breed
        }
      }
    }
    delete data.mounts[key].sireId

  }
)

fs.writeFileSync("gado-db-edited-mounts.json", JSON.stringify(data, null, 4));
