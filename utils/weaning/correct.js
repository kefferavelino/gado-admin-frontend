const fs = require('fs');
const filename = 'gado-admin-base.json';

//padding funtion to create new indexes
Number.prototype.pad = function() {
  var s = String(this);
  while (s.length < (6 || 2)) {s = "0" + s;}
  return s;
}

//parse json file content
var data = JSON.parse(fs.readFileSync(filename));

//create weaning object
data.weanings = {}
var weaningCount = 0
var weaningId = 'W' + weaningCount.pad()

Object.keys(data.cattle).map((key,index) => {
  if (data.cattle[key].weaning) {
    weaningCount++
    weaningId = 'W' + weaningCount.pad()
    let weaningDate = data.cattle[key].weaning

    data.cattle[key].weaning = {
      id: weaningId,
      date: weaningDate,
    }
    data.weanings[weaningId] = {
      id: weaningId,
      date: weaningDate,
      calf: {
        id: data.cattle[key].id,
        handlingId: data.cattle[key].handlingId,
        breed: data.cattle[key].breed,
        name: data.cattle[key].name,
      },
      dam: data.cattle[key].dam
    }
  }
})


//create a list of all events ordered by newest to oldest
// var allEvents = {}
// Object.assign(allEvents, data.mounts, data.births, data.deaths, data.weanings)
// allEvents = Object.values(allEvents).sort((b,a) => a.date > b.date ? 1 : (b.date > a.date) ? -1 : 0)
//
// allEvents.filter(event =>{
//     //intially false
//     let included = false
//     for(let key in event){
//       //turns true when a child id exists and is equal to provided ID
//       if (event[key] && event[key].id && event[key].id == "F0599-002325") included = true
//     }
//     return included
//   }).forEach(event => console.log(event.id + ' data:' + event.date))

//modify mount ids from I to M
// Object.keys(data.mounts).map((key,index) => {
//   let newKey = key.replace('I', 'M')
//   data.mounts[key].id = data.mounts[key].id.replace("I", "M")
//   data.mounts[newKey] = data.mounts[key]
//   delete data.mounts[key]
// })

//write back
fs.writeFileSync("gado-admin-modified.json", JSON.stringify(data, null, 4));
