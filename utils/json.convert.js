"use strict";

const fs = require('fs');

const init = JSON.parse(fs.readFileSync("../gado-db.json"));
var result = {
    cattle:{},
    births:{},
    mounts:{},
    deaths:{},
    sires:{},
}

Object.keys(result).map(
  key => init[key].map(
    record =>  {
      let id = record.id
      // delete record['id']
      return result[key][id] = record
    }
  )
)

fs.writeFileSync("gado-db-edited.json", JSON.stringify(result, null, 4));
