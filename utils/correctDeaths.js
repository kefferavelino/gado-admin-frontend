"use strict";
var moment = require('moment')

const fs = require('fs');

const data = JSON.parse(fs.readFileSync("gado-db-edited-mounts.json"));

var all = data.cattle
var deaths = data.deaths


Object.keys(data.deaths).map(
  (key, index) => {

    //transform damID to dam Obj
    let deathId = data.deaths[key].animalId
    let animal = all[deathId]
    if (!deathId || deathId == null) {
      data.deaths[key].dead = null
    } else {
      let deathObj = all[deathId]
      if(deathObj){
        data.deaths[key].dead= {
          'id': deathObj.id,
          'handlingId': deathObj.handlingId,
          'name': deathObj.name,
          'breed': deathObj.breed,
        }
        data.deaths[key].age = calculateAge(animal.birth.date, animal.exit.date)
      }
    }
    delete data.deaths[key].animalId

  }
)

fs.writeFileSync("gado-db-edited-deaths.json", JSON.stringify(data, null, 4));

function calculateAge(birth, outDate){
  if (!outDate) {
    return moment().diff(birth, 'years', true)
  } else {
    console.log(moment(outDate))
    return moment(outDate).diff(birth, 'years', true)
  }
}
