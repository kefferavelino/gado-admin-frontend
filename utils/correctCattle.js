"use strict";

const fs = require('fs');

const data = JSON.parse(fs.readFileSync("gado-db-edited.json"));

var all = {...data.cattle, ...data.sires}
var births = data.births


Object.keys(data.cattle).map(
  (key, index) => {

    //transform damID to dam Obj
    let damId = data.cattle[key].dam
    if (!damId || damId == null) {
      data.cattle[key].dam = null
    } else {
      let damObj = all[damId]
      if(damObj){
        data.cattle[key].dam = {
          'id': damObj.id,
          'handlingId': damObj.handlingId,
          'name': damObj.name,
          'breed': damObj.breed
        }
      }
    }

    //transformSireId to sire Obj
    let sireId = data.cattle[key].sire
    if (!sireId || sireId == null) {
      data.cattle[key].sire = null
    } else {
      let sireObj = all[sireId]
      if(sireObj){
        data.cattle[key].sire = {
          'id': sireObj.id,
          'handlingId': sireObj.handlingId,
          'name': sireObj.name,
          'breed': sireObj.breed
        }
      }
    }

    //transform birth to obj
    let birthId = data.cattle[key].birthId
    let birthObj = births[birthId]
    data.cattle[key].birth = {
      'id': data.cattle[key].birthId,
      'date': data.cattle[key].birth,
    }
    delete data.cattle[key].birthId

    //remove age
    delete data.cattle[key].age

    //transform in to object entry - remove inId, inType
    let inOld = data.cattle[key].in

    if (!inOld || inOld == null) {
      data.cattle[key].entry = null
    } else {
      data.cattle[key].entry = {
        'id': data.cattle[key].inId,
        'date': inOld,
        'type': data.cattle[key].inType
      }
    }
    delete data.cattle[key].in
    delete data.cattle[key].inId
    delete data.cattle[key].inType

    //transform out to object exit - remove outId, outType
    let outOld = data.cattle[key].out

    if (!outOld || outOld == null) {
      data.cattle[key].exit = null
    } else {
      data.cattle[key].exit = {
        'id': data.cattle[key].outId,
        'date': outOld,
        'type': data.cattle[key].outType
      }
    }
    delete data.cattle[key].out
    delete data.cattle[key].outId
    delete data.cattle[key].outType

    //add empty weigth
    data.cattle[key].weigthHistory = []
  }
)

fs.writeFileSync("gado-db-edited-cattle.json", JSON.stringify(data, null, 4));
