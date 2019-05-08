"use strict";

const fs = require('fs');

const data = JSON.parse(fs.readFileSync("gado-db-edited-bkp.json"));

var all = {...data.cattle, ...data.sires}
 // console.log(all)

Object.keys(data.cattle).map(
  (key, index) => {
    let damId = data.cattle[key].dam
    if (!damId || damId == null) {
      data.cattle[key].dam = {}
    } else {
      let damObj = all[damId]
      if(damObj){
        data.cattle[key].dam = {
          'id': damObj.id,
          'name': damObj.name,
          'breed': damObj.breed
        }
      }
    }
    let sireId = data.cattle[key].sire
    if (!sireId || sireId == null) {
      data.cattle[key].sire = {}
    } else {
      let sireObj = all[sireId]
      if(sireObj){
        data.cattle[key].sire = {
          'id': sireObj.id,
          'name': sireObj.name,
          'breed': sireObj.breed
        }
      }
    }
  }
)

fs.writeFileSync("gado-db-edited.json", JSON.stringify(data, null, 4));
