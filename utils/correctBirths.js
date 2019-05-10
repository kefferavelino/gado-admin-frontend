"use strict";

const fs = require('fs');

const data = JSON.parse(fs.readFileSync("gado-db-edited-cattle.json"));

var all = {...data.cattle, ...data.sires}
var births = data.births


Object.keys(data.births).map(
  (key, index) => {

    //transform damID to dam Obj
    let damId = data.births[key].damId
    if (!damId || damId == null) {
      data.births[key].dam = null
    } else {
      let damObj = all[damId]
      if(damObj){
        data.births[key].dam = {
          'id': damObj.id,
          'handlingId': damObj.handlingId,
          'name': damObj.name,
          'breed': damObj.breed
        }
      }
    }

    delete data.births[key].damId


    //transformSireId to sire Obj
    let sireId = data.births[key].sireId
    if (!sireId || sireId == null) {
      data.births[key].sire = null
    } else {
      let sireObj = all[sireId]
      if(sireObj){
        data.births[key].sire = {
          'id': sireObj.id,
          'handlingId': sireObj.handlingId,
          'name': sireObj.name,
          'breed': sireObj.breed
        }
      }
    }
    delete data.births[key].sireId

    //transform birthId to sire calf
    let birthId = data.births[key].bornId
    if (!birthId || birthId == null) {
      data.births[key].calf = null
    } else {
      let calfObj = all[birthId]
      if(calfObj){
        data.births[key].calf = {
          'id': calfObj.id,
          'handlingId': calfObj.handlingId,
          'name': calfObj.name,
          'breed': calfObj.breed
        }
      }
    }

    delete data.births[key].bornId

  }
)

fs.writeFileSync("gado-db-edited-births.json", JSON.stringify(data, null, 4));
